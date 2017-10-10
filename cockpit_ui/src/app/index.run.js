(function() {
  'use strict';

  angular
    .module('cockpit')
    .run(runBlock);

  /** @ngInject */
  function runBlock($log) {

    $log.debug('runBlock end');
  }

})();
