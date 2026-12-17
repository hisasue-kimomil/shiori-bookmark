<?php
declare(strict_types=1);

require __DIR__ . '/config.php';
require __DIR__ . '/../functions.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    sendJson(400, ['error' => '読み出しはGETで受け付けます。']);
    return;
}

$month = $_GET['month'] ?? null;
if ($month !== null && (!is_string($month) || !preg_match('/\A(?!0000)[0-9]{4}-(0[1-9]|1[0-2])\z/', $month))) {
    sendJson(400, ['error' => '月はYYYY-MMで指定してください。']);
    return;
}

try {
    $db = db_connect();
    $tokyo = new DateTimeZone('Asia/Tokyo');
    $select = 'SELECT id, created_at, feeling, colors, hitokoto, region, sky FROM shiori';
    $order = ' ORDER BY created_at DESC, id DESC';

    if ($month === null) {
        $statement = $db->prepare($select . $order);
    } elseif ($month === '9999-12') {
        // DATETIME で表せる最後の月なので、翌月の始まりは指定しない。
        $statement = $db->prepare($select . ' WHERE created_at >= :start' . $order);
        $statement->bindValue(':start', $month . '-01 00:00:00', PDO::PARAM_STR);
    } else {
        $start = new DateTimeImmutable($month . '-01', $tokyo);
        $end = $start->modify('first day of next month');
        $statement = $db->prepare($select . ' WHERE created_at >= :start AND created_at < :end' . $order);
        $statement->bindValue(':start', $start->format('Y-m-d H:i:s'), PDO::PARAM_STR);
        $statement->bindValue(':end', $end->format('Y-m-d H:i:s'), PDO::PARAM_STR);
    }
    $statement->execute();

    $items = [];
    while ($row = $statement->fetch()) {
        $at = new DateTimeImmutable($row['created_at'], $tokyo);
        $items[] = [
            'key' => 's' . $row['id'],
            'entry' => [
                'at' => $at->format('Y-m-d\TH:i:s.vP'),
                'feeling' => $row['feeling'],
                'colors' => explode('|', $row['colors']),
                'hitokoto' => $row['hitokoto'],
                'region' => $row['region'],
                'sky' => $row['sky'],
            ],
        ];
    }
    sendJson(200, $items);
} catch (Throwable) {
    sendJson(500, ['error' => 'しおりを読み出せませんでした。']);
}
