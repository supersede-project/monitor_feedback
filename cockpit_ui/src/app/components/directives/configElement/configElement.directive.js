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

						// icon
						// iconChooser ACTIONS


						// iconSizeChooser ACTIONS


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
