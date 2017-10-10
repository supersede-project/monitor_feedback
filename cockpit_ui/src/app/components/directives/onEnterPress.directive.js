(function() {

	"use strict";

	angular.module('cockpit')
		.directive('cpOnEnterPress', ['$parse', function($parse) {
	        return {
	            restrict: 'A',
	            link: function(scope, element, attrs) {
	                element.bind('keydown keypress', function(event) {
	                    if (event.which === 13) {

	                        scope.$apply(function(){
	                        	scope.$eval(attrs.onEnterPress);
	                          });
	                    }
	                });
	                scope.$on('$destroy', function() {
	                    element.unbind('keydown keypress')
	                })
	            }
	        };
	    }]);
})();
