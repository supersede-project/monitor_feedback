(function() {

	"use strict";

	angular
			.module('cockpit')
				.directive('cpDroppable', ['DropService', function(DropService) {
				  return {
				    restrict: 'A',
				    link: function(scope,element,attrs){
				      element.droppable({
				        activeClass: "droppableActive",
				        hoverClass: "droppableHover",
				        accept: attrs.dropAccept,
				        drop:function(ev,ui) {
				        	try{
										event.stopPropagation();
					        	event.preventDefault();
										DropService.dropped(ev, angular.fromJson(angular.element(ui.draggable).attr('cp-draggable-data')), attrs.cpDroppableId);
									} catch(e){
										console.log("ERROR");
										console.log(e);
									}
				        }
				      });
				    }
				  };
				}]);
})();
