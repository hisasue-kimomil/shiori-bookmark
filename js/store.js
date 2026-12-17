// しおりの登録と読み出しは、同じサーバーの PHP に任せる。

export async function addEntry(entry) {
  const { key } = await $.ajax({
    url: "api/write.php",
    method: "POST",
    dataType: "json",
    data: entry,
  });
  return key;
}

// 今あるしおりを、新しい順に1枚ずつ渡す。月を省くとすべて読み出す。
export async function watchEntries(cb, month) {
  const items = await $.ajax({
    url: "api/read.php",
    method: "GET",
    dataType: "json",
    data: month ? { month } : undefined,
  });
  items.forEach(({ key, entry }) => cb(key, entry));
}
