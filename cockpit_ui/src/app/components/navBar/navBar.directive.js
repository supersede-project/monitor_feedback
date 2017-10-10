(function() {

	"use strict";

	angular.module('cockpit')
			.directive('cpNavBar',[ '$state', function($state) {

			    function NavBarController() {
			      var vm = this;

						vm.isActive = $state.is;
						vm.stateIncludes = $state.includes;
						return this;
  			  }

			    var directive = {
			      restrict: 'E',
			      templateUrl: 'app/components/navBar/navBar.html',
			      scope: {
			      },
			      controller: NavBarController,
			      controllerAs: 'vm',
			      bindToController: true
			    };

			    return directive;
			}]);
})();
