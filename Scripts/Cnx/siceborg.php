<?php
require_once __DIR__ . '/env.php';

// El código de este proyecto usa el patrón clásico `mysqli_query(...) or die(...)`,
// que asume que un error de consulta devuelve false en vez de lanzar una excepción.
mysqli_report(MYSQLI_REPORT_OFF);

$hostname_siceb = getenv('DB_HOST') ?: 'localhost';
$database_siceb = getenv('DB_NAME') ?: 'siceb';
$username_siceb = getenv('DB_USER') ?: 'root';
$password_siceb = getenv('DB_PASSWORD') ?: '';
$socket_siceb = getenv('DB_SOCKET') ?: null;
$siceb = mysqli_connect($hostname_siceb, $username_siceb, $password_siceb, '', 3306, $socket_siceb) or trigger_error(mysqli_connect_error(), E_USER_ERROR);

if (!function_exists('mysqli_result_compat')) {
  function mysqli_result_compat($result, $row, $field) {
    if (!mysqli_data_seek($result, (int) $row)) {
      return null;
    }
    $r = mysqli_fetch_assoc($result);
    return $r[$field] ?? null;
  }
}
?>