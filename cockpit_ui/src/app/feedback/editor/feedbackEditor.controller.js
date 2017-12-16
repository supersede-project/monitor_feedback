(function() {
  'use strict';
  angular
    .module('cockpit')
    .controller('FeedbackEditorController',[ 'FeedbackDesignEndpoint', 'FormDesignVersioningEndpoint', 'FormDesignEndpoint', '$state', '$scope', FeedbackEditorController]);

  /** @ngInject */
  function FeedbackEditorController(FeedbackDesignEndpoint, FormDesignVersioningEndpoint, FormDesignEndpoint, $state, $scope) {
    var vm = this;

    FormDesignVersioningEndpoint.get({}, function(list){
        $scope.$apply(function(){
          vm.formVersionings = list.filter(function(e){return e.appid === $state.params.appid;});
        });
    });

    if ( $state.params.feedbackid){
      FeedbackDesignEndpoint.get({unid: $state.params.feedbackid}, function(doc){
        $scope.$apply(function(){
          vm.design = doc;
          vm.design.formVersioningId = vm.design.formVersioningId || null;
          vm.onFormVersioningSelectionChange();
        });
      });
    } else {
      vm.design = {
        name :"bluber",
        unid:"bl4ber"
      } 
    };

    vm.formSelectionList = [];

    vm.onFormVersioningSelectionChange = function(){
      if ( vm.design.formVersioningId == null || vm.design.formVersioningId === "") return;

      FormDesignEndpoint.get({versioningId: vm.design.formVersioningId}, function(docs){
        $scope.$apply(function(){
          vm.formSelectionList = docs.filter(function(e){return e.appid === $state.params.appid;});
        });
      });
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

    vm.preview = function(){
      vm.save();
      $state.go('preview', {feedbackId: vm.design.unid});
    };

    return vm;
  }
})();
