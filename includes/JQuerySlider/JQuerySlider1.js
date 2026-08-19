var JQuerySlider1_json = 
	{
          "auto": true,
          "hideOnMouseOut": true,
          "vertical": false,
          "ease": "easeOut",
          "continuous": true,
          "loop": true,
          "sliderEffect": "slide",
          "speed": "500",
          "fadeDuration": "500",
          "pause": "4000",
          "stopAtInteraction": false,
          "resumeDuration": "3000",
          "innernavbaritem.spacing": "10px",
          "innernumbers.spacing": "0px",
          "innerbutton.back.opacity": 1,
          "innerbutton.back.hideOnMouseOut": "",
          "innerbutton.back.mouseOutEffect": "fadeIn",
          "innerbutton.back.mouseOutEffectDuration": "200",
          "innerbutton.back.mouseOutEffectEasing": "swing",
          "innerbutton.back.halign": "left",
          "innerbutton.back.valign": "middle",
          "innerbutton.back.left": "-20px",
          "innerbutton.back.top": "0px",
          "innerbutton.next.opacity": 1,
          "innerbutton.next.hideOnMouseOut": "",
          "innerbutton.next.mouseOutEffect": "fadeIn",
          "innerbutton.next.mouseOutEffectDuration": "200",
          "innerbutton.next.mouseOutEffectEasing": "swing",
          "innerbutton.next.halign": "right",
          "innerbutton.next.valign": "middle",
          "innerbutton.next.left": "-20px",
          "innerbutton.next.top": "0px",
          "innerplaypause.opacity": 1,
          "innerplaypause.hideOnMouseOut": false,
          "innerplaypause.mouseOutEffect": "fadeIn",
          "innerplaypause.mouseOutEffectDuration": "1000",
          "innerplaypause.mouseOutEffectEasing": "linear",
          "innerplaypause.halign": "left",
          "innerplaypause.valign": "top",
          "innerplaypause.left": "0px",
          "innerplaypause.top": "0px",
          "innernavbar.hideOnMouseOut": false,
          "innernavbar.mouseOutEffect": "fadeIn",
          "innernavbar.mouseOutEffectDuration": "1000",
          "innernavbar.mouseOutEffectEasing": "linear",
          "innernavbar.halign": "center",
          "innernavbar.valign": "bottom",
          "innernavbar.left": "0px",
          "innernavbar.top": "-50px",
          "innernavbaritem.orientation": "horizontal",
          "innerbullets.valign": "bottom",
          "innerbullets.halign": "center",
          "innerbullets.left": "-10px",
          "innerbullets.hideOnMouseOut": false,
          "innerbullets.mouseOutEffect": "slideFromBottom",
          "innerbullets.mouseOutEffectEasing": "linear",
          "innerbullets.mouseOutEffectDuration": "500",
          "innerbulletsitem.orientation": "horizontal",
          "innernumbers.valign": "bottom",
          "innernumbers.halign": "right",
          "innernumbers.left": "20px",
          "innernumbers.hideOnMouseOut": false,
          "innernumbers.mouseOutEffect": "fadeIn",
          "innernumbers.mouseOutEffectEasing": "linear",
          "innernumbers.mouseOutEffectDuration": "1000",
          "innernumbersitem.orientation": "horizontal",
          "innerbullets.top": "50px",
          "innerslider.top": "0px",
          "gifPath": "includes/JQuerySlider/x.gif",
          "innernumbers.top": "25px",
          "backgroundType": "predefined",
          "innerbulletsitem.spacing": "0px",
          "width": "720px",
          "height": "250px",
          "innerslider.left": "0px"
};
	
var JQuerySlider1_slider = null;	

xtd_jQuery(document).ready(function(){
	var $ = xtd_jQuery;
	var jQuery = xtd_jQuery;
	
	$("#JQuerySlider1Container").hide();
	
	// fix bug on webkit//
	if (jQuery.browser.webkit && document.readyState != "complete") {
		setTimeout( createJQuerySlider, 100 );
	} else {
		createJQuerySlider()
	}
		
	function createJQuerySlider() {

		if (document.readyState && document.readyState != "complete") {
			setTimeout( createJQuerySlider, 100 );
			return;
		}

		//show element first as height/width of auto elements is 0 if container is hidden//
		$("#JQuerySlider1Container").show();
		
		// create the slider
		JQuerySlider1_slider = $("#JQuerySlider1").jQuerySlider();
	}
});