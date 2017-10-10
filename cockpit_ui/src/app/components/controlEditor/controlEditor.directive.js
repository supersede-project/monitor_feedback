(function() {

	"use strict";

	angular.module('cockpit')
			.directive('cpControlEditor',[ function() {

			    function ControlEditorController(UUID, ControlDefinitionEndpoint) {
						var vm = this;

						vm.definitions = ControlDefinitionEndpoint.data;
						vm.currType = null;
						vm.changeType = function(type){
							vm.currType = type;
							angular.extend(vm.binding, type);
							delete vm.binding.config;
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
			      templateUrl: 'app/components/controlEditor/controlEditor.html',
			      scope: {
							binding: '='
			      },
			      controller: ['cpUUID', 'ControlDefinitionEndpoint', ControlEditorController],
			      controllerAs: 'vm',
			      bindToController: true
			    };

			    return directive;
			}]);
})();
