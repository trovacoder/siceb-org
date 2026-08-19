<?php

function conectarBase ($host, $user, $password, $database) {
	if (!$enlace = mysqli_connect ($host, $user, $password, $database)) {
	return false;
}
else {
	//echo "Se conectó";
	return $enlace;
     }
}

function consultar ($conexion, $consulta){

	if (!$datos = mysqli_query($conexion, $consulta) or mysqli_num_rows($datos) >1) {
		return false;
} else {
		return $datos;
      }

} 

?>
