(function() {
  'use strict';
  angular
    .module('cockpit')
    .controller('FeedbackEditorController',[ 'FeedbackDesignEndpoint', '$state', '$scope', FeedbackEditorController]);

  /** @ngInject */
  function FeedbackEditorController(FeedbackDesignEndpoint, $state, $scope) {
    var vm = this;

    if ( $state.params.feedbackid){
      FeedbackDesignEndpoint.get({unid: $state.params.feedbackid}, function(doc){
        $scope.$apply(function(){vm.design = doc;});
      });
    } else {
      vm.design = {
        name :"bluber",
        unid:"bl4ber"
      }
    };

    vm.remove = function(){
      FeedbackDesignEndpoint.remove(vm.design);
      $state.go("feedbackList");
    };

    vm.save = function(){
      console.log(vm.design);
      FeedbackDesignEndpoint.save(vm.design);
    };

    vm.exit = function(){
      $state.go("feedbackList");
    };
    return vm;
  }
})();
