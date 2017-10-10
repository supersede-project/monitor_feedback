(function() {
  'use strict';
angular
    .module('cockpit')
    .controller('AppHomeController',[ 'App', 'ApplicationEndpoint', AppHomeController]);

  /** @ngInject */
  function AppHomeController(App, ApplicationEndpoint) {
    var vm = this;

    vm.app = App;

    vm.save = function(){
      ApplicationEndpoint.save(vm.app);
    };

    return vm;
  }
})();
