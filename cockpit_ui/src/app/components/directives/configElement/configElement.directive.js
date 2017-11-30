(function() {

	"use strict";

	angular.module('cockpit')
			.directive('cpConfigElement',[ function() {

			    function ConfigElementController() {
						var vm = this;

						// MAP TYPE ACTIONS
						vm.addEntry = function(){
							if ( vm.newLabel == null || vm.newLabel == "" || vm.newValue == null || vm.newValue == "") return;
							vm.binding.value.push({
								"label" : vm.newLabel,
								"value" : vm.newValue
							});
							vm.newLabel = null;
							vm.newValue = null;
						};

						vm.removeEntry = function(idx){
							vm.binding.value.splice(idx,1);
						}; 

						vm.addListEntry = function(){
							vm.binding = vm.binding || {};
							vm.binding.value = vm.binding.value || vm.data.defaultValue;
							if ( vm.data.type === 'list'){
								vm.binding.value.push(vm.newLabel);
								vm.newLabel = null;
							} else if ( vm.data.type === 'objectList'){
								vm.binding.value.push({});
							} 
						}

						vm.getTypeConfig = function(){
							if (vm.data.type === 'list') {
								return [{
									"name" : "text",
									"label": "Text",
									"type" : "input",
									"defaultValue" : "",
									"unid" : "text-Un1id1"
								}];
							} else if ( vm.data.type === 'objectList'){
								return vm.data.configDef;
							} else {
								return [];
							}
						};

						vm.colorPickerOptions = {
							required : true,
							swatchOnly: false,
							format: 'hex',
							swatchPos: 'right'
						};

						return vm;
  			  };

			    var directive = {
			      restrict: 'E',
			      templateUrl: 'app/components/directives/configElement/configElement.html',
			      scope: {
							data : '=',
							binding: '='
			      },
			      controller: [ConfigElementController],
			      controllerAs: 'vm',
			      bindToController: true
			    };

			    return directive;
			}]);
})();
