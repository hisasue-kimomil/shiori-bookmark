CREATE TABLE IF NOT EXISTS shiori (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT 'しおりの識別番号',
    created_at DATETIME(3) NOT NULL COMMENT 'しおりを預けた日時（日本時間）',
    feeling VARCHAR(32) NOT NULL COMMENT '気持ちのキー',
    colors VARCHAR(32) NOT NULL COMMENT '選んだ順に縦線で区切った色のキー',
    hitokoto VARCHAR(120) NOT NULL DEFAULT '' COMMENT 'ひとこと',
    region VARCHAR(32) NOT NULL COMMENT '都道府県の識別子',
    sky VARCHAR(16) NULL COMMENT '空の状態のキー',
    PRIMARY KEY (id),
    INDEX idx_shiori_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
