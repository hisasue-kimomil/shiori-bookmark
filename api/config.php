<?php
declare(strict_types=1);

// 画面側の js/tables.js と同じ key と id を使う。
const FEELING_KEYS = [
    'joy', 'trust', 'fear', 'surprise', 'sadness', 'disgust', 'anger', 'anticipation',
    'serenity', 'acceptance', 'apprehension', 'distraction', 'pensiveness', 'boredom', 'annoyance', 'interest',
    'ecstasy', 'admiration', 'timid', 'amazement', 'grief', 'loathing', 'frustration', 'excitement',
    'fun', 'warmth', 'tension', 'wonder', 'loneliness', 'tired', 'dissatisfied', 'lookforward',
    'love', 'refreshed', 'hurried', 'realization', 'nostalgia', 'shame', 'jealousy', 'pride',
];

const COLOR_KEYS = [
    'f8b500', '68be8d', '007b43', 'a0d8ef', '165e83', '7058a3', 'b7282e', 'f08300',
    'fcd575', 'a8c97f', '7ebea5', 'c1e4e9', '38a1db', 'bbbcde', 'f5b1aa', 'f7b977',
    'fabf14', 'aacf53', '00552e', '89c3eb', '223a70', '745399', 'd7003a', 'ed6d3d',
    'f5e56b', 'c3d825', '316745', 'bce2e8', '2792c3', 'a59aca', 'b94047', 'ee7800',
    'fbca4d', '98d98e', '47885e', 'a2d7dd', '00a3af', 'cca6bf', 'e9546b', 'f8b862',
];

const REGION_IDS = [
    'hokkaido', 'aomori', 'iwate', 'miyagi', 'akita', 'yamagata', 'fukushima',
    'ibaraki', 'tochigi', 'gunma', 'saitama', 'chiba', 'tokyo', 'kanagawa',
    'niigata', 'toyama', 'ishikawa', 'fukui', 'yamanashi', 'nagano', 'gifu',
    'shizuoka', 'aichi', 'mie', 'shiga', 'kyoto', 'osaka', 'hyogo',
    'nara', 'wakayama', 'tottori', 'shimane', 'okayama', 'hiroshima', 'yamaguchi',
    'tokushima', 'kagawa', 'ehime', 'kochi', 'fukuoka', 'saga', 'nagasaki',
    'kumamoto', 'oita', 'miyazaki', 'kagoshima', 'okinawa',
];

const SKY_KEYS = [
    'clear', 'cloudy', 'fog', 'rain', 'snow', 'thunder', 'unknown',
];

function sendJson(int $status, array $body): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=UTF-8');
    header('Cache-Control: no-store');
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
}
