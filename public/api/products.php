<?php
declare(strict_types=1);

ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    header('Allow: GET');
    echo json_encode(['error' => 'Використовуйте метод GET.'], JSON_UNESCAPED_UNICODE);
    exit;
}

try {
    // Файл бази зберігається поза публічною папкою сайту.
    $file = dirname(__DIR__, 2) . '/database/catalog.sqlite';
    if (!is_file($file)) {
        throw new RuntimeException('Не знайдено catalog.sqlite.');
    }
    $db = new PDO('sqlite:' . $file);
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $query = $db->query(
        'SELECT id, name, price, image, category, platform, year, description
         FROM products
         ORDER BY sort_order'
    );
    $products = $query->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($products, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR);
} catch (Throwable $error) {
    error_log($error->getMessage());
    http_response_code(500);
    echo json_encode(['error' => 'Не вдалося отримати каталог товарів.'], JSON_UNESCAPED_UNICODE);
}
