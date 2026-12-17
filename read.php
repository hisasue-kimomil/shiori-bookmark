<?php
declare(strict_types=1);

require __DIR__ . '/functions.php';
require __DIR__ . '/api/config.php';
require __DIR__ . '/api/names.php';

header('Content-Type: text/html; charset=UTF-8');
header('Cache-Control: no-store');

$readError = false;
try {
    // ① データベースにつなぐ。
    $db = db_connect();
    // ② SELECT を準備して実行する。
    $statement = $db->prepare(
        'SELECT created_at, feeling, colors, hitokoto, region FROM shiori ORDER BY created_at DESC, id DESC'
    );
    $statement->execute();
    $rows = $statement->fetchAll();
} catch (Throwable) {
    http_response_code(500);
    $readError = true;
}

$tokyo = new DateTimeZone('Asia/Tokyo');
$unknown = '（不明）';
?>
<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?= h('しおり帳｜きもちのしおり（G\'s 課題7）') ?></title>
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <main class="read-page">
    <h1><?= h('しおり帳') ?></h1>
    <?php if ($readError): ?>
      <p><?= h('しおりを読み出せませんでした。') ?></p>
    <?php elseif ($rows === []): ?>
      <p><?= h('まだしおりはありません。') ?></p>
    <?php else: ?>
      <ul class="read-list">
        <?php
        // ③ 結果から1行ずつ取り出して並べる。
        foreach ($rows as $row):
            $date = new DateTimeImmutable($row['created_at'], $tokyo);
            $colors = explode('|', $row['colors']);
            $colorNames = array_map(static fn(string $color): string => COLOR_NAMES[$color] ?? $unknown, $colors);
        ?>
          <li class="read-entry">
            <div class="shiori" aria-hidden="true">
              <?php foreach ($colors as $color): ?>
                <?php if (in_array($color, COLOR_KEYS, true)): ?>
                  <span class="stripe" style="background-color: #<?= h($color) ?>"></span>
                <?php endif; ?>
              <?php endforeach; ?>
              <span class="hole"></span>
            </div>
            <div class="read-details">
              <time datetime="<?= h($date->format('Y-m-d\TH:i:s.vP')) ?>"><?= h($date->format('Y年n月j日 H:i')) ?></time>
              <p class="read-feeling"><?= h(FEELING_NAMES[$row['feeling']] ?? $unknown) ?></p>
              <p><?= h(implode('・', $colorNames)) ?></p>
              <p><?= h(REGION_NAMES[$row['region']] ?? $unknown) ?></p>
              <?php if ($row['hitokoto'] !== ''): ?>
                <p class="read-note"><?= h($row['hitokoto']) ?></p>
              <?php endif; ?>
            </div>
          </li>
        <?php endforeach; ?>
      </ul>
    <?php endif; ?>
    <p><a href="index.html"><?= h('← しおりを預ける（index.html）') ?></a></p>
  </main>
</body>
</html>
