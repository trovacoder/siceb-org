var JQuerySlider2_json = 
	{
          "align": "left",
          "auto": "",
          "hideOnMouseOut": true,
          "vertical": false,
          "ease": "easeInOut",
          "continuous": true,
          "loop": true,
          "sliderEffect": "fade",
          "speed": "1000",
          "fadeDuration": "1000",
          "pause": "4000",
          "stopAtInteraction": false,
          "resumeDuration": "3000",
          "innernavbaritem.spacing": "0px",
          "innernumbers.spacing": "0px",
          "innerbutton.back.opacity": 1,
          "innerbutton.back.hideOnMouseOut": "",
          "innerbutton.back.mouseOutEffect": "fadeIn",
          "innerbutton.back.mouseOutEffectDuration": "200",
          "innerbutton.back.mouseOutEffectEasing": "swing",
          "innerbutton.back.halign": "left",
          "innerbutton.back.valign": "middle",
          "innerbutton.back.left": "-5px",
          "innerbutton.back.top": "0px",
          "innerbutton.next.opacity": 1,
          "innerbutton.next.hideOnMouseOut": "",
          "innerbutton.next.mouseOutEffect": "fadeIn",
          "innerbutton.next.mouseOutEffectDuration": "200",
          "innerbutton.next.mouseOutEffectEasing": "swing",
          "innerbutton.next.halign": "right",
          "innerbutton.next.valign": "middle",
          "innerbutton.next.left": "-5px",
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
          "innernavbar.halign": "left",
          "innernavbar.valign": "top",
          "innernavbar.left": "0px",
          "innernavbar.top": "0px",
          "innernavbaritem.orientation": "horizontal",
          "innerbullets.valign": "bottom",
          "innerbullets.halign": "center",
          "innerbullets.left": "-10px",
          "innerbullets.hideOnMouseOut": false,
          "innerbullets.mouseOutEffect": "slideFromBottom",
          "innerbullets.mouseOutEffectEasing": "linear",
          "innerbullets.mouseOutEffectDuration": "500",
          "innerbulletsitem.orientation": "horizontal",
          "innernumbers.valign": "middle",
          "innernumbers.halign": "left",
          "innernumbers.left": "40px",
          "innernumbers.hideOnMouseOut": false,
          "innernumbers.mouseOutEffect": "fadeIn",
          "innernumbers.mouseOutEffectEasing": "linear",
          "innernumbers.mouseOutEffectDuration": "1000",
          "innernumbersitem.orientation": "horizontal",
          "content_paragraph.opacity": "1",
          "content_subheader.opacity": "1",
          "content_header.opacity": "1",
          "innerslider.left": "5px",
          "innerbulletsitem.spacing": "0px",
          "innerbullets.top": "50px",
          "gifPath": "../includes/JQuerySlider/x.gif",
          "width": "950px",
          "height": "357px",
          "innerslider.top": "0px",
          "backgroundType": "normal",
          "innerbutton.next.backgroundType": "normal",
          "innerbutton.hover.backgroundType": "normal",
          "innerbutton.back.backgroundType": "normal"
};
	
var JQuerySlider2_slider = null;	

xtd_jQuery(document).ready(function(){
	var $ = xtd_jQuery;
	var jQuery = xtd_jQuery;
	
	$("#JQuerySlider2Container").hide();
	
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
		$("#JQuerySlider2Container").show();
		
		// create the slider
		JQuerySlider2_slider = $("#JQuerySlider2").jQuerySlider();
	}
});