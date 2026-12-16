<?php
declare(strict_types=1);

// Виконується з термінала лише для створення нової бази.
if (PHP_SAPI !== 'cli') {
    exit;
}

$file = __DIR__ . '/catalog.sqlite';
if (is_file($file)) {
    echo "База вже існує. Дані залишено без змін.\n";
    exit(0);
}

try {
    $sql = file_get_contents(__DIR__ . '/seed.sql');
    if ($sql === false) {
        throw new RuntimeException('Не вдалося прочитати seed.sql.');
    }
    $db = new PDO('sqlite:' . $file);
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $db->beginTransaction();
    $db->exec($sql);
    $count = $db->query('SELECT COUNT(*) FROM products')->fetchColumn();
    $db->commit();
    echo "Створено каталог. Кількість товарів — $count.\n";
} catch (Throwable $error) {
    if (isset($db) && $db->inTransaction()) {
        $db->rollBack();
    }
    fwrite(STDERR, $error->getMessage() . PHP_EOL);
    exit(1);
}
