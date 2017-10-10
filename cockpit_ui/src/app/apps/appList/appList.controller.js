(function() {
  'use strict';
  angular
    .module('cockpit')
    .controller('AppListController',['ApplicationEndpoint', 'cpUUID', '$scope', appListController]);

  /** @ngInject */
  function appListController(ApplicationEndpoint, cpUUID, $scope) {
    var vm = this;

    ApplicationEndpoint.get({}, function(docs){
      $scope.$apply(function(){vm.apps = docs;});
    });

    vm.selectedApp = null;

    vm.createApp = function(){
      vm.selectedApp = {
        unid: cpUUID.generate(),
        name : "new App"
      };
      ApplicationEndpoint.save(vm.selectedApp);
      vm.apps.push(vm.selectedApp);
    };

    return vm;
  }
})();
