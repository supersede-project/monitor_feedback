(function() {

	"use strict";

	angular.module('cockpit')
			.directive('cpTriggerEditor',[ function() {

			    function TriggerEditorController(UUID, TriggerDefinitionEndpoint) {
						var vm = this;

						vm.definitions = TriggerDefinitionEndpoint.data;
 
						vm.addTrigger = function(){
							vm.data.push({
								"type" : "",
								"config" : {}
							}); 
						};

						vm.getTypeConfig = function(type){
							var cd = vm.definitions.filter( function(tr){return tr.type === type})[0];
							return cd == null ? [] : cd.configDef;
						};

						return vm;
  			  };

			    var directive = {
			      restrict: 'E',
			      templateUrl: 'app/components/triggerEditor/triggerEditor.html',
			      scope: {
							data: '='
			      },
			      controller: ['cpUUID', 'TriggerDefinitionEndpoint', TriggerEditorController],
			      controllerAs: 'vm',
			      bindToController: true
			    };

			    return directive;
			}]);
})();
