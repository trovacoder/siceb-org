<?php require_once('Scripts/Cnx/siceborg.php'); ?>
<?php
mysqli_select_db($siceb, $database_siceb);
$query_municipios = "SELECT entfed, municipio, num FROM a1 WHERE a1.cve_entf=1 ORDER BY municipio ASC";
$municipios = mysqli_query($siceb, $query_municipios) or die(mysqli_error($siceb));
$row_municipios = mysqli_fetch_assoc($municipios);
$totalRows_municipios = mysqli_num_rows($municipios);
?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml"><!-- InstanceBegin template="/Templates/inner.dwt" codeOutsideHTMLIsLocked="false" -->
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<!-- InstanceBeginEditable name="doctitle" -->
<meta name="keywords" content="país, México, Estados Unidos Mexicanos, estado, entidad federativa, Aguascalientes, lista de municipios, Asientos, Calvillo, Cosío, Jesús María, Pabellón de Arteaga, Rincón de Romos, San José de Gracia, Tepezalá, El Llano, San Francisco de los Romo">
<meta name="description" content="Selección de municipios del Estado de Aguascalientes para el Sistema de Indicadores de Contexto de la Educación Básica (SICEB-2012)">
<meta name="Content-Language" content="spanish">
<link href="css/estiloblue.css" rel="stylesheet" type="text/css" />
<title>Municipios de Aguascalientes-SICEB-2012</title>
<!-- InstanceEndEditable -->
<link href="includes/CSSLayouts/CSSLayouts.css" rel="stylesheet" type="text/css" />
<script type="text/javascript" src="includes/CSSLayouts/debug_plus.js"></script>
<link href="includes/CSSLayouts/innerPageLayout.css" rel="stylesheet" type="text/css" />
<link href="includes/CSSLayouts/innerPageLayout_user.css" rel="stylesheet" type="text/css" />
<link href="css/template.css" rel="stylesheet" type="text/css" />
<!-- InstanceBeginEditable name="head" -->
<style type="text/css">
#logo {
	text-align:right;	
	padding-top: 0px;
	padding-left: 0px;
}
</style>
<script type="text/javascript">
function MM_preloadImages() { //v3.0
  var d=document; if(d.images){ if(!d.MM_p) d.MM_p=new Array();
    var i,j=d.MM_p.length,a=MM_preloadImages.arguments; for(i=0; i<a.length; i++)
    if (a[i].indexOf("#")!=0){ d.MM_p[j]=new Image; d.MM_p[j++].src=a[i];}}
}
</script>
<style type="text/css">
#apDiv1 {
	position:absolute;
	width:171px;
	height:256px;
	z-index:1;
	left: 276px;
	top: 141px;
}
</style>
<!-- InstanceEndEditable -->
<link href="includes/CSSLayouts/footer_layout.css" rel="stylesheet" type="text/css" />
<link href="includes/CSSLayouts/footer_layout_user.css" rel="stylesheet" type="text/css" />
<link rel="stylesheet" href="css/responsive-overrides.css?v=20260818" />
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH" crossorigin="anonymous">
<link rel="stylesheet" href="css/bootstrap-overrides.css?v=20260818">
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz" crossorigin="anonymous"></script>
<script src="js/site-nav.js?v=20260818" defer></script>
</head> 

<body class="innerPageLayout_body_design">
<div class="innerPageLayout">
  <!-- (CSSLayouts Begin)  #innerPageLayout #build_version=1.1.284;pack=;category=;layout=;layoutType=page;scheme=;cssSource=file;assets=;halign=center;minwidth=1280px;maxwidth=2000px;width=100%;bc=;bl=-->
  <div class='cssLO innerPageLayout_wrapper_layout'>
    <div class='wrapper cssLI innerPageLayout_wrapper_design'>
      <div class='cssLO innerPageLayout_header_layout'>
        <div class='header cssLI innerPageLayout_header_design'>
          <div class='cssLO innerPageLayout_logo_xtdalignwrapper_layout'>
            <div class='logo_xtdalignwrapper cssLI innerPageLayout_logo_xtdalignwrapper_design'>
              <div class='cssLO innerPageLayout_logo_layout'>
                <div class='logo cssLI innerPageLayout_logo_design'>
                  <!-- logo Content Starts Here -->
                  &nbsp;
                  <!-- logo Content Ends Here -->
                </div>
              </div>
              <div class='cssLO innerPageLayout_search_layout'>
                <div class='search cssLI innerPageLayout_search_design'>
                  <!-- search Content Starts Here -->
                  Sistema de Indicadores sobre el Contexto de la Educación Básica
                  <!-- search Content Ends Here -->
                </div>
              </div>
              <div class='cssLClearC'></div>
            </div>
          </div>
          <div class='cssLClearR'></div>
        </div>
      </div>
      <div class='cssLO innerPageLayout_top_navigation_layout'>
        <div class='top_navigation cssLI innerPageLayout_top_navigation_design'>
          <div class='cssLO innerPageLayout_header_xtdalignwrapper_layout'>
            <div class='header_xtdalignwrapper cssLI innerPageLayout_header_xtdalignwrapper_design'>
              <div class='cssLO innerPageLayout_navigation_centered_layout'>
                <div class='navigation_centered cssLI innerPageLayout_navigation_centered_design'>
                  <div class='cssLO innerPageLayout_header_centered_xtdalignwrapper_layout'>
                    <div class='header_centered_xtdalignwrapper cssLI innerPageLayout_header_centered_xtdalignwrapper_design'>
                      <div class='cssLO innerPageLayout_row_1_layout'>
                        <div class='row_1 cssLI innerPageLayout_row_1_design'>
                          <!-- row_1 Content Starts Here -->
                          <!-- Flexi CSS Layouts positioning box -->
                          <div style="position: absolute; width: 960px">
                            <!-- Flexi CSS Layouts positioning box -->
                            <div style="position: absolute; width: 960px">
                              <!-- Flexi CSS Layouts positioning box -->
                              <div style="position: absolute; width: 718px">
                                <!-- Flexi CSS Layouts positioning box -->
                                <div style="position: absolute; width: 960px">
                                  <!-- Flexi CSS Layouts positioning box --><div style="position: absolute; width: 600px"><!-- Flexi CSS Layouts positioning box --><div style="position: absolute; width: 600px"><!-- Flexi CSS Layouts positioning box --><div style="position: absolute; width: 600px"><!-- Flexi CSS Layouts positioning box --><div style="position: absolute; width: 960px"><!-- Flexi CSS Layouts positioning box --><div style="position: absolute; width: 960px"><!-- Flexi CSS Layouts positioning box --><div style="position: absolute; width: 171px"><!-- Flexi CSS Layouts positioning box --><div style="position: absolute; width: 171px"><div id="CSSMenu1_container" class="FM_CSS_CSSMenu1_container">
<ul id="CSSMenu1" class="FM_CSS_CSSMenu1">
	<!-- version=1.0.239;name=CSSMenu1;baseskin=blank;colorscheme=default;type=dropdown; -->
	<li>
	<a href="index.html" target="_self"><font class="leaf">Inicio</font></a>
	</li>
	<li>
	<a href="estados.html" target="_self"><font class="leaf">Estados</font></a>
	</li>
	<li>
	<a href="sd/indicadores.html" target="_self"><font class="leaf">Indicadores</font></a>
	</li>
	<li>
	<a href="mapas.html" target="_self"><font class="leaf">Mapas</font></a>
	</li>
	<li>
	<a href="acercade.html" target="_self"><font class="leaf">Acerca&nbsp;de</font></a>
	</li>
</ul>

</div></div></div></div></div></div></div></div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <!-- row_1 Content Ends Here -->
                        </div>
                      </div>
                      <div class='cssLClearR'></div>
                    </div>
                  </div>
                  <div class='cssLClearR'></div>
                </div>
              </div>
              <div class='cssLClearC'></div>
            </div>
          </div>
          <div class='cssLClearR'></div>
        </div>
      </div>
      <div class='cssLO innerPageLayout_middle_layout'>
        <div class='middle cssLI innerPageLayout_middle_design'>
          <div class='cssLO innerPageLayout_middle_xtdalignwrapper_layout'>
            <div class='middle_xtdalignwrapper cssLI innerPageLayout_middle_xtdalignwrapper_design'>
              <div class='cssLO innerPageLayout_row_2_layout'>
                <div class='row_2 cssLI innerPageLayout_row_2_design'>
                  <div class='cssLO innerPageLayout_row_2_xtdalignwrapper_layout'>
                    <div class='row_2_xtdalignwrapper cssLI innerPageLayout_row_2_xtdalignwrapper_design'>
                      <div class='cssLO innerPageLayout_column_4_layout'>
                        <div class='column_4 cssLI innerPageLayout_column_4_design'>
                          <!-- column_4 Content Starts Here -->
                          &nbsp; <!-- InstanceBeginEditable name="regioncentral" --><!-- InstanceEndEditable -->
                          <!-- column_4 Content Ends Here -->
                        </div>
                      </div>
                      <div class='cssLO innerPageLayout_column_3_layout'>
                        <div class='column_3 cssLI innerPageLayout_column_3_design'>
                          <!-- column_3 Content Starts Here -->
                          <!-- InstanceBeginEditable name="content region2" -->
                          <div id="contenido">
                            <table width="500" border="0" align="center">
                              <tr>
                                <td colspan="3" align="left"><span class="estados"><strong>SELECCIONE LA ENTIDAD FEDERATIVA DE LOS ESTADOS UNIDOS MEXICANOS</strong>:</span></td>
                              </tr>
                              <tr>
                                <td colspan="3" align="left"><span class="estados">
                                  <select name="menu1" onchange="window.open(this.value,'_self','')" class="estilo_combo">
                                    <option value="../estados.html" selected="selected">Seleccione la Entidad Federativa</option>
                                    <option value="../eum">ESTADOS UNIDOS MEXICANOS</option>
                                    <option value="../ags">AGUASCALIENTES</option>
                                    <option value="../bc">BAJA CALIFORNIA</option>
                                    <option value="../bcs">BAJA CALIFORNIA SUR</option>
                                    <option value="../cmp">CAMPECHE</option>
                                    <option value="../coah">COAHUILA DE ZARAGOA</option>
                                    <option value="../col">COLIMA</option>
                                    <option value="../chis">CHIAPAS</option>
                                    <option value="../chih">CHIHUAHUA</option>
                                    <option value="../df">DISTRITO FEDERAL</option>
                                    <option value="../dur">DURANGO</option>
                                    <option value="../gto">GUANAJUATO</option>
                                    <option value="../gro">GUERRERO</option>
                                    <option value="../hgo">HIDALGO</option>
                                    <option value="../jal">JALISCO</option>
                                    <option value="../mex">MÉXICO</option>
                                    <option value="../mich">MICHOACÁN DE OCAMPO</option>
                                    <option value="../mor">MORELOS</option>
                                    <option value="../nay">NAYARIT</option>
                                    <option value="../nl">NUEVO LEÓN</option>
                                    <option value="../oax">OAXACA</option>
                                    <option value="../pue">PUEBLA</option>
                                    <option value="../qro">QUERÉTARO DE ARTEAGA</option>
                                    <option value="../qroo">QUINTANA ROO</option>
                                    <option value="../slp">SAN LUIS POTOSÍ</option>
                                    <option value="../sin">SINALOA</option>
                                    <option value="../son">SONORA</option>
                                    <option value="../tab">TABASCO</option>
                                    <option value="../tamps">TAMAULIPAS</option>
                                    <option value="../tlax">TLAXCALA</option>
                                    <option value="../ver">VERACRUZ</option>
                                    <option value="../yuc">YUCATÁN</option>
                                    <option value="../zac">ZACATECAS</option>
                                  </select>
                                </span></td>
                              </tr>
                              <tr>
                                <td width="269" align="center">&nbsp;</td>
                                <td width="219" align="left" valign="top"><strong>Aguascalientes:</strong>
                                 <form name="muns">
  <select name="menu2" onchange="window.open(this.value,'_self','')" class="estilo_combo">
  <option value="ags" <?php if (!(strcmp("ags.php", $_GET['num']))) {echo "selected=\"selected\"";} ?>>Seleccione un municipio de Aguascalientes...</option><?php
do {  
?>
  <option value="sd/indicadores?num=<?php echo $row_municipios['num']?>&mun=<?php echo utf8_encode($row_municipios['municipio'])?>&entfed=<?php echo utf8_encode($row_municipios['entfed'])?>"<?php if (!(strcmp($row_municipios['num'], $_GET['num']))) {echo "selected=\"selected\"";} ?>><?php echo utf8_encode($row_municipios['municipio'])?></option>
  <?php
} while ($row_municipios = mysqli_fetch_assoc($municipios));
  $rows = mysqli_num_rows($municipios);
  if($rows > 0) {
      mysqli_data_seek($municipios, 0);
	  $row_municipios = mysqli_fetch_assoc($municipios);
  }
?></select>
</form></td>
                                <td width="219" align="left" valign="top">&nbsp;</td>
                              </tr>
                            </table>
                            <p class="logo">&nbsp;</p>
                            <div id="apDiv1"><span class="logo"><img src="imgs/GIFTransp_logoColorLarge_cut.gif" width="171" height="256" alt="logo_siceb" /></span></div>
                          </div>
                          <p>&nbsp;</p>
                          <!-- InstanceEndEditable -->
                          <!-- column_3 Content Ends Here -->
                          </div>
                      </div>
                      <div class='cssLClearC'></div>
                    </div>
                  </div>
                  <div class='cssLClearR'></div>
                </div>
              </div>
              <div class='cssLClearR'></div>
            </div>
          </div>
          <div class='cssLClearR'></div>
        </div>
      </div>
      <div class='cssLO innerPageLayout_footer_layout'>
        <div class='footer cssLI innerPageLayout_footer_design'>
          <div class='cssLO innerPageLayout_footer_xtdalignwrapper_layout'>
            <div class='footer_xtdalignwrapper cssLI innerPageLayout_footer_xtdalignwrapper_design'>
              <div class='cssLO innerPageLayout_footer_centered_layout'>
                <div class='footer_centered cssLI innerPageLayout_footer_centered_design'>
                  <div class='cssLO innerPageLayout_footer_centered_xtdalignwrapper_layout'>
                    <div class='footer_centered_xtdalignwrapper cssLI innerPageLayout_footer_centered_xtdalignwrapper_design'>
                      <div class='cssLO innerPageLayout_column_5_layout'>
                        <div class='column_5 cssLI innerPageLayout_column_5_design'>
                          <!-- column_5 Content Starts Here -->
                          &nbsp; <span class="column_3 cssLI innerPageLayout_column_3_design"><!-- InstanceBeginEditable name="content region3" --><!-- InstanceEndEditable --></span>
                          <!-- column_5 Content Ends Here -->
                          </div>
                      </div>
                      <div class='cssLO innerPageLayout_column_6_layout'>
                        <div class='column_6 cssLI innerPageLayout_column_6_design'>
                          <!-- column_6 Content Starts Here -->
                          &nbsp; <span class="column_3 cssLI innerPageLayout_column_3_design"><!-- InstanceBeginEditable name="content region4" --><!-- InstanceEndEditable --></span>
                          <!-- column_6 Content Ends Here -->
                          </div>
                      </div>
                      <div class='cssLO innerPageLayout_column_7_layout'>
                        <div class='column_7 cssLI innerPageLayout_column_7_design'>
                          <!-- column_7 Content Starts Here -->
                          &nbsp; <span class="column_3 cssLI innerPageLayout_column_3_design"><!-- InstanceBeginEditable name="content region5" --><!-- InstanceEndEditable --></span>
                          <!-- column_7 Content Ends Here -->
                          </div>
                      </div>
                      <div class='cssLO innerPageLayout_column_8_layout'>
                        <div class='column_8 cssLI innerPageLayout_column_8_design'>
                          <!-- column_8 Content Starts Here -->
                          &nbsp; <span class="column_3 cssLI innerPageLayout_column_3_design"><!-- InstanceBeginEditable name="content region6" --><!-- InstanceEndEditable --></span>
                          <!-- column_8 Content Ends Here -->
                          </div>
                      </div>
                      <div class='cssLClearC'></div>
                    </div>
                  </div>
                  <div class='cssLClearR'></div>
                </div>
              </div>
              <div class='cssLClearC'></div>
            </div>
          </div>
          <div class='cssLClearR'></div>
        </div>
      </div>
      <div class='cssLO innerPageLayout_copyright_layout'>
        <div class='copyright cssLI innerPageLayout_copyright_design'>
          <!-- copyright Content Starts Here -->
          &copy;&nbsp;2026&nbsp;<i>SICEB</i>&nbsp;Algunos derechos reservados.
          <!-- copyright Content Ends Here -->
        </div>
      </div>
      <div class='cssLClearR'></div>
    </div>
  </div>
  <div class="cssLClearL"></div>
  <!-- #innerPageLayout (CSSLayouts End) -->
</div>
</body>
<!-- InstanceEnd --></html>
<?php
mysqli_free_result($municipios);
mysqli_close($siceb);
?>
