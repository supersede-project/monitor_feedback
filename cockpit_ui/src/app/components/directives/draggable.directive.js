(function() {

	"use strict";

	angular
			.module('cockpit')
			.directive('cpDraggable',function() {
				  return {
				    restrict:'A',
				    link: function(scope, element, attrs) {
				      element.draggable({
				        revert:false,
				        appendTo: "body",
				        helper: "clone",
				        start: function(e, ui){
				        	angular.element(ui.helper).addClass('cp-draggable-helper')
				        }
				      });
				    }
				  };
				});
})();
