<?php
require_once __DIR__ . '/env.php';
$enlace = mysqli_connect(
    getenv('DB_HOST') ?: 'localhost',
    getenv('DB_USER') ?: 'root',
    getenv('DB_PASSWORD') ?: '',
    getenv('DB_NAME') ?: 'siceb',
    3306,
    getenv('DB_SOCKET') ?: null
);

/* verificar la conexión */
if (mysqli_connect_errno()) {
    printf("Conexión fallida: %s\n", mysqli_connect_error());
    exit();
} else {
    return $enlace;
}
?>

