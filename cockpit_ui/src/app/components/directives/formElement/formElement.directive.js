(function() {

	"use strict";

	angular.module('cockpit')
			.directive('cpFormElement',[ function() {

			    function FormElementController() {
						var vm = this;

						var confMap = {};

						vm.data.config.forEach(function(elem){
							confMap[elem.name] = elem;
						})

						vm.getConf = function(name){
							return confMap[name].value;
						};

						vm.confMap = confMap;

						return vm;
  			  };

			    var directive = {
			      restrict: 'E',
			      templateUrl: 'app/components/directives/formElement/formElement.html',
			      scope: {
							data : '='
			      },
			      controller: [FormElementController],
			      controllerAs: 'vm',
			      bindToController: true,
						transclude: true
			    };

			    return directive;
			}]);
})();
