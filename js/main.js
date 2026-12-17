// 画面の動きを受け持つファイル
// 表は tables.js、外の API は api.js、保存は store.js だけが受け持つ。

import { REGIONS, GROUPS, FEELING_SETS, ALL_FEELINGS, COLORS, COLOR_FAMILIES, SKIES } from "./tables.js";
import { getSky } from "./api.js";
import { addEntry, watchEntries } from "./store.js";

const REGION_KEY = "kyou-no-sora-region";
const WAIT_MS = 1600;   // 預けてから、しおりがマス目に入るまでの間（課題4の「…」と同じ考え方）
const THANKS_MS = 2600; // toitoi が受け取った顔でいる長さ

let region = null;      // 選んだ都道府県
let sky = null;         // 今の空
let feeling = null;     // 選んだ気持ち
let selectedColors = []; // 選んだ順に並ぶ色の key
let openColorFamily = null;
let page = 0;           // 気持ちの何組目を出しているか（0 が最初の8つ）
let saving = false;
let shownMonth = tokyoDate().slice(0, 7);
let selectedDay = null;
let monthEntries = [];
let readVersion = 0;
const colorByKey = new Map(COLORS.map((color) => [color.key, color]));
const changes = typeof BroadcastChannel === "function" ? new BroadcastChannel("shiori-php") : null;

// ---------- ① 都道府県 ----------
// 地方ごとの見出しの下に、都道府県のボタンを並べる（空は県庁所在地のものを使う）
function showRegionView() {
  $("#forestView").prop("hidden", true);
  $("#regionView").prop("hidden", false);
  const box = $("#regions").empty();
  GROUPS.forEach((g) => {
    box.append($("<p class='group'>").text(g));
    const grid = $("<div class='prefs'>");
    REGIONS.filter((r) => r.group === g).forEach((r) => {
      const b = $("<button type='button'>").text(r.name).attr("title", r.town + "の空");
      if (region && region.id === r.id) b.addClass("on");
      b.on("click", () => {
        localStorage.setItem(REGION_KEY, r.id);
        region = r;
        showForestView();
      });
      grid.append(b);
    });
    box.append(grid);
  });
}

// ---------- ② 森と空 ----------
async function showForestView() {
  const selectedRegion = region;
  $("#regionView").prop("hidden", true);
  $("#forestView").prop("hidden", false);
  $("#skyDate").text(todayText(tokyoDate()));
  $("#skyLine").text(region.name + "の空を見ています…");

  sky = null;
  const result = await getSky(selectedRegion);
  if (region !== selectedRegion) return;
  sky = result;
  paintSky(sky);
}

function paintSky(s) {
  $("#sky")
    .css("background", `linear-gradient(180deg, ${s.colors[0]} 0%, ${s.colors[1]} 100%)`)
    .toggleClass("night", !s.isDay && !s.glow);
  if (s.ok) {
    const t = s.temp == null ? "" : `　${s.temp}℃`;
    const g = s.glow ? `（${s.glow}）` : "";
    $("#skyLine").text(`${region.name}の空・${s.name}${g}${t}`);
  } else {
    $("#skyLine").text(`${region.name}の空は、いま見えませんでした`);
  }
}

// ---------- ③ 気持ちの円 ----------
// 円には8つずつ出す。［ほかのきもち］で次の組に、［もとにもどる］で最初の8つに替える（全5組・40）
function drawWheel() {
  const R = 106;   // 円の半径
  $("#wheel .feel").remove();
  const list = FEELING_SETS[page];
  list.forEach((f, i) => {
    const a = (i * 45 - 90) * Math.PI / 180;
    const b = $("<button type='button' class='feel'>")
      .css({
        left: 140 + R * Math.cos(a) + "px",
        top: 140 + R * Math.sin(a) + "px",
      })
      .text(f.word)
      .attr({ "data-key": f.key, "aria-pressed": String(feeling?.key === f.key) });
    if (feeling && feeling.key === f.key) b.addClass("on");
    b.on("click", () => chooseFeeling(f, b));
    $("#wheel").append(b);
  });
  $("#backFeelings").prop("hidden", page === 0);
  $("#pageNo").text(`${page + 1} / ${FEELING_SETS.length}`);
}

function nextFeelings() {
  page = (page + 1) % FEELING_SETS.length;   // 最後の組の次は最初に戻る
  drawWheel();
}

function backFeelings() {
  page = 0;
  drawWheel();
}

function chooseFeeling(f, btn) {
  feeling = f;
  $(".feel").removeClass("on").attr("aria-pressed", "false");
  btn.addClass("on").attr("aria-pressed", "true");
  $("#centerWord").text(f.word);
  paintToitoi();
  updateDeposit();
}

// ---------- ④ 色としおりの見本 ----------
function colorLabelInk(hex) {
  const channels = [1, 3, 5].map((start) => {
    const value = parseInt(hex.slice(start, start + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  const luminance = 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
  return luminance > 0.179 ? "#000" : "#fff";
}

function colorWheelButton(hex, index, total) {
  const angle = (index / total - 0.25) * 2 * Math.PI;
  return $("<button type='button'>").css({
    "--wheel-x": Math.cos(angle),
    "--wheel-y": Math.sin(angle),
    backgroundColor: hex,
    color: colorLabelInk(hex),
  });
}

function drawColorFamilies() {
  const families = $("#colorFamilies");
  COLOR_FAMILIES.forEach(({ key, name }, index) => {
    const representative = COLORS.find((color) => color.family === key);
    const button = colorWheelButton(representative.hex, index, COLOR_FAMILIES.length)
      .attr({ "data-family": key, "aria-controls": "palette", "aria-expanded": "false" });
    button.append($("<span>").text(name), $("<span class='family-marks' aria-hidden='true'>"));
    button.on("click", () => showColorFamily(openColorFamily === key ? null : key));
    families.append(button);
  });
  updatePalette();
}

function showColorFamily(family) {
  openColorFamily = family;
  $("#familyCenter").text(COLOR_FAMILIES.find(({ key }) => key === family)?.name ?? "色の系統");
  $("#colorFamilies button").each((_, element) => {
    const button = $(element);
    button.attr("aria-expanded", String(button.attr("data-family") === family));
  });
  const palette = $("#palette").prop("hidden", family === null);
  palette.children("button").remove();
  const colors = COLORS.filter((color) => color.family === family);
  colors.forEach((color, index) => {
    const button = colorWheelButton(color.hex, index, colors.length).attr("data-color", color.key);
    button.append($("<span>").text(color.name), $("<span class='color-check' aria-hidden='true'>").text("✓"));
    button.on("click", () => {
      if (selectedColors.includes(color.key)) {
        selectedColors = selectedColors.filter((key) => key !== color.key);
      } else if (selectedColors.length < 3) {
        selectedColors.push(color.key);
      }
      updatePalette();
    });
    palette.append(button);
  });
  updatePalette();
}

function updatePalette() {
  COLOR_FAMILIES.forEach(({ key, name }) => {
    const count = selectedColors.filter((colorKey) => colorByKey.get(colorKey).family === key).length;
    const button = $(`#colorFamilies [data-family="${key}"]`);
    button.find(".family-marks").text("●".repeat(count));
    button.attr("aria-label", count ? `${name}、${count}色選択中` : null);
  });
  $("#palette button").each((_, element) => {
    const button = $(element);
    const selected = selectedColors.includes(button.attr("data-color"));
    button.attr("aria-pressed", String(selected)).prop("disabled", !selected && selectedColors.length === 3);
  });
  const names = colorNames(selectedColors);
  $("#paletteCenter").text(names || "1〜3色えらべます");
  paintShiori($("#previewShiori"), selectedColors);
  $("#previewLine").text(names);
  updateDeposit();
}

function colorNames(keys) {
  return keys.map((key) => colorByKey.get(key)?.name ?? "").filter(Boolean).join("・");
}

function paintShiori(el, keys, dateLabel) {
  el.empty();
  const colors = keys.map((key) => colorByKey.get(key)).filter(Boolean);
  const dateStripe = Math.floor(colors.length / 2);
  colors.forEach(({ hex }, i) => {
    const stripe = $("<span class='stripe'>").css("background", hex);
    if (dateLabel && i === dateStripe) {
      stripe.append($("<span class='shiori-date'>").text(dateLabel).css("color", colorLabelInk(hex)));
    }
    el.append(stripe);
  });
  if (dateLabel && colors.length === 0) {
    el.append($("<span class='stripe'>").append($("<span class='shiori-date'>").text(dateLabel)));
  }
  el.append($("<i class='hole'>"));
  return el;
}

// ---------- ⑤ 預ける ----------
function updateDeposit() {
  const note = $("#hitokoto");
  const tooLong = [...note.val().replace(/[\r\n]/g, "")].length > 40;
  note.attr("aria-invalid", String(tooLong));
  $("#noteLimit").toggleClass("error", tooLong);
  $("#deposit").prop("disabled", saving || !feeling || selectedColors.length === 0 || tooLong);
}

async function deposit() {
  if ($("#deposit").prop("disabled")) return;
  const entry = {
    feeling: feeling.key,
    colors: selectedColors.slice(),
    hitokoto: $("#hitokoto").val(),
    region: region.id,
  };
  if (sky) entry.sky = sky.key;
  saving = true;
  updateDeposit();

  try {
    await new Promise((resolve) => setTimeout(resolve, WAIT_MS));
    const key = await addEntry(entry);
    $("#saveError").prop("hidden", true);
    thanks();
    $("#hitokoto").val("");
    feeling = null;
    selectedColors = [];
    $(".feel").removeClass("on").attr("aria-pressed", "false");
    $("#centerWord").text("えらんでください");
    showColorFamily(null);
    changes?.postMessage(null);
    selectedDay = tokyoDate();
    const currentMonth = selectedDay.slice(0, 7);
    if (shownMonth !== currentMonth) monthEntries = [];
    shownMonth = currentMonth;
    drawCalendar();
    drawDay();
    loadEntries(key);
  } catch (e) {
    $("#saveError").text("保存できませんでした。もう一度［預ける］を押してください。").prop("hidden", false);
  } finally {
    saving = false;
    updateDeposit();
  }
}

// ---------- ⑥ カレンダー ----------
async function loadEntries(newKey) {
  // 月を切り替えた後に、以前の読み出しが届いても使わない。
  const version = ++readVersion;
  const entries = [];
  try {
    await watchEntries((key, entry) => entries.push({ key, entry }), shownMonth);
  } catch (e) {
    if (version === readVersion) $("#readError").prop("hidden", false);
    return;
  }
  if (version !== readVersion) return;
  $("#readError").prop("hidden", true);
  monthEntries = entries;
  drawCalendar();
  drawDay(newKey);
}

function shiftMonth(amount) {
  const date = new Date(`${shownMonth}-01T00:00:00Z`);
  date.setUTCMonth(date.getUTCMonth() + amount);
  shownMonth = date.toISOString().slice(0, 7);
  selectedDay = null;
  monthEntries = [];
  drawCalendar();
  drawDay();
  loadEntries();
}

function drawCalendar() {
  const grid = $("#calendar");
  const focusedDay = grid.find(":focus").attr("data-day");
  grid.empty();
  const first = new Date(`${shownMonth}-01T00:00:00Z`);
  const last = new Date(first);
  last.setUTCMonth(first.getUTCMonth() + 1, 0);
  $("#monthLabel").text(`${first.getUTCFullYear()}年${first.getUTCMonth() + 1}月`);
  $("#previousMonth").prop("disabled", shownMonth === "0001-01");
  $("#nextMonth").prop("disabled", shownMonth === "9999-12");
  for (const weekday of "日月火水木金土") {
    grid.append($("<span class='weekday'>").text(weekday));
  }
  for (let i = 0; i < first.getUTCDay(); i++) {
    grid.append($("<span aria-hidden='true'>"));
  }

  const byDay = new Map();
  monthEntries.slice().reverse().forEach(({ entry }) => {
    const day = entry.at.slice(0, 10);
    if (!byDay.has(day)) byDay.set(day, []);
    byDay.get(day).push(entry);
  });
  for (let day = 1; day <= last.getUTCDate(); day++) {
    const dayKey = `${shownMonth}-${String(day).padStart(2, "0")}`;
    const button = $("<button type='button' class='calendar-day'>").attr({
      "aria-label": todayText(dayKey),
      "aria-pressed": String(selectedDay === dayKey),
      "data-day": dayKey,
    });
    const entries = byDay.get(dayKey);
    if (entries) {
      const marks = $("<span class='calendar-marks' aria-hidden='true'>");
      const step = Math.min(22, 100 / (entries.length - 1));
      entries.forEach((entry, i) => {
        const dateLabel = i === entries.length - 1 ? String(day) : undefined;
        const mark = paintShiori($("<span class='shiori'>"), entry.colors, dateLabel);
        marks.append(mark.css("left", `${step * i}%`));
      });
      button.append(marks);
    } else {
      button.append($("<span>").text(day));
    }
    button.on("click", () => {
      selectedDay = dayKey;
      grid.find(".calendar-day").attr("aria-pressed", "false");
      button.attr("aria-pressed", "true");
      drawDay();
    });
    grid.append(button);
    if (dayKey === focusedDay) button.trigger("focus");
  }
}

function drawDay(newKey) {
  $("#dayLabel").text(selectedDay ? todayText(selectedDay) : "").prop("hidden", selectedDay === null);
  const entries = monthEntries.filter(({ entry }) => entry.at.slice(0, 10) === selectedDay);
  const shelf = $("#dayShelf").empty();
  entries.forEach(({ key, entry }) => shelf.append(makeCard(entry).toggleClass("arrive", key === newKey)));
}

function makeCard(e) {
  const f = ALL_FEELINGS.find((item) => item.key === e.feeling);
  const date = todayText(e.at.slice(0, 10));
  const flipLabel = `${date}のしおりを裏返す`;
  const card = $("<button type='button' class='card' aria-pressed='false'>").attr("aria-label", flipLabel);
  const inner = $("<span class='inner'>");

  const front = $("<span class='front'>");
  front.append(paintShiori($("<span class='shiori'>"), e.colors, date));

  // 裏に入れる文字はすべて .text() を使う。
  const back = $("<span class='back' aria-hidden='true'>");
  const dateText = `${e.at.slice(0, 4)}年${date} ${e.at.slice(11, 16)}`;
  back.append($("<span class='b-date'>").text(dateText));
  const regionName = REGIONS.find((item) => item.id === e.region)?.name;
  const skyName = SKIES.find((item) => item.key === e.sky)?.name;
  const skyText = skyName ? `${regionName}の空・${skyName}` : `${regionName}の空`;
  back.append($("<span>").text(skyText));
  back.append($("<span class='b-word'>").text(f?.word ?? e.feeling));
  back.append($("<span>").text(colorNames(e.colors)));
  if (e.hitokoto) back.append($("<span class='b-note'>").text(e.hitokoto));

  inner.append(front, back);
  card.append(inner);
  card.on("click", () => {
    const flipped = card.toggleClass("flip").hasClass("flip");
    card.attr("aria-pressed", String(flipped));
    card.attr("aria-label", flipped ? null : flipLabel);
    front.attr("aria-hidden", String(flipped));
    back.attr("aria-hidden", String(!flipped));
  });
  return card;
}

// ---------- toitoi（森のキャラクター） ----------
let thanksTimer = null;

function paintToitoi() {
  const motion = thanksTimer !== null ? "arigato" : feeling?.motion ?? "nod";
  const source = $("#toitoiMotion");
  const image = `img/toitoi_${motion}.webp`;
  if (source.attr("srcset") !== image) source.attr("srcset", image);
}

// しおりを受け取った動きは、表示時間が終わるまで優先する。
function thanks() {
  $("#toitoi").addClass("hop");
  clearTimeout(thanksTimer);
  thanksTimer = setTimeout(() => {
    thanksTimer = null;
    $("#toitoi").removeClass("hop");
    paintToitoi();
  }, THANKS_MS);
  paintToitoi();
}

// ---------- 小さな関数 ----------
function tokyoDate() {
  return new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

function todayText(dateKey) {
  const date = new Date(`${dateKey}T00:00:00Z`);
  const weekday = "日月火水木金土"[date.getUTCDay()];
  return `${date.getUTCMonth() + 1}月${date.getUTCDate()}日（${weekday}）`;
}

// ---------- はじめ ----------
$(function () {
  drawWheel();
  drawColorFamilies();
  $("#changeRegion").on("click", showRegionView);
  $("#moreFeelings").on("click", nextFeelings);
  $("#backFeelings").on("click", backFeelings);
  $("#hitokoto").on("input", updateDeposit);
  $("#deposit").on("click", deposit);
  $("#previousMonth").on("click", () => shiftMonth(-1));
  $("#nextMonth").on("click", () => shiftMonth(1));
  changes?.addEventListener("message", () => loadEntries());
  drawCalendar();
  loadEntries();

  const saved = REGIONS.find((r) => r.id === localStorage.getItem(REGION_KEY));
  if (saved) {
    region = saved;
    showForestView();
  } else {
    showRegionView();
  }
});
