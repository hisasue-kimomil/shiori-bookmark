<?php
declare(strict_types=1);

require __DIR__ . '/config.php';
require __DIR__ . '/../functions.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendJson(400, ['error' => '登録はPOSTで受け付けます。']);
    return;
}

$feeling = $_POST['feeling'] ?? null;
$colors = $_POST['colors'] ?? null;
$hitokoto = $_POST['hitokoto'] ?? '';
$region = $_POST['region'] ?? null;
$sky = $_POST['sky'] ?? null;

if (!in_array($feeling, FEELING_KEYS, true)) {
    sendJson(400, ['error' => 'きもちをえらんでください。']);
    return;
}
if (!is_array($colors) || count($colors) < 1 || count($colors) > 3 || array_values($colors) !== $colors) {
    sendJson(400, ['error' => '色は1〜3色です。']);
    return;
}
foreach ($colors as $color) {
    if (!in_array($color, COLOR_KEYS, true)) {
        sendJson(400, ['error' => '色は一覧からえらんでください。']);
        return;
    }
}
if (count(array_unique($colors)) !== count($colors)) {
    sendJson(400, ['error' => '同じ色は1回だけえらべます。']);
    return;
}
if (!in_array($region, REGION_IDS, true)) {
    sendJson(400, ['error' => '都道府県をえらんでください。']);
    return;
}
if ($sky !== null && !in_array($sky, SKY_KEYS, true)) {
    sendJson(400, ['error' => '空の値が正しくありません。']);
    return;
}
if (!is_string($hitokoto) || !mb_check_encoding($hitokoto, 'UTF-8')
    || mb_strlen(str_replace(["\r", "\n"], '', $hitokoto), 'UTF-8') > 40) {
    sendJson(400, ['error' => 'ひとことは40字までです。']);
    return;
}

// 改行を含む文を、列の上限で切り詰めて保存しない。
if (mb_strlen($hitokoto, 'UTF-8') > 120) {
    sendJson(500, ['error' => '保存できませんでした。']);
    return;
}

try {
    $db = db_connect();
    $now = new DateTimeImmutable('now', new DateTimeZone('Asia/Tokyo'));
    $statement = $db->prepare(
        'INSERT INTO shiori (created_at, feeling, colors, hitokoto, region, sky)
         VALUES (:created_at, :feeling, :colors, :hitokoto, :region, :sky)'
    );
    $statement->bindValue(':created_at', $now->format('Y-m-d H:i:s.v'), PDO::PARAM_STR);
    $statement->bindValue(':feeling', $feeling, PDO::PARAM_STR);
    $statement->bindValue(':colors', implode('|', $colors), PDO::PARAM_STR);
    $statement->bindValue(':hitokoto', $hitokoto, PDO::PARAM_STR);
    $statement->bindValue(':region', $region, PDO::PARAM_STR);
    $statement->bindValue(':sky', $sky, $sky === null ? PDO::PARAM_NULL : PDO::PARAM_STR);
    $statement->execute();
    sendJson(200, ['key' => 's' . $db->lastInsertId()]);
} catch (Throwable) {
    sendJson(500, ['error' => '保存できませんでした。']);
}
