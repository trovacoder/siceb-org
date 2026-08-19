<?php
require_once __DIR__ . '/env.php';
$mysqli = new mysqli(
    getenv('DB_HOST') ?: 'localhost',
    getenv('DB_USER') ?: 'root',
    getenv('DB_PASSWORD') ?: '',
    getenv('DB_NAME') ?: 'siceb',
    3306,
    getenv('DB_SOCKET') ?: null
);
return $mysqli;
?>

