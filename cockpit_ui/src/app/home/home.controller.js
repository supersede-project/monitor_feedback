(function() {
  'use strict';

// example form thingy:
// http://ec2-54-175-37-30.compute-1.amazonaws.com/examples/orchestrator_gui/src/index.html

  angular
    .module('cockpit')
    .controller('HomeController',[HomeController]);

  /** @ngInject */
  function HomeController() {
    var vm = this;

    return vm;
  }
})();
