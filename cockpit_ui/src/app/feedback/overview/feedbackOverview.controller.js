(function() {
  'use strict';

// example form thingy:
// http://ec2-54-175-37-30.compute-1.amazonaws.com/examples/orchestrator_gui/src/index.html

  angular
    .module('cockpit')
    .controller('FeedbackOverviewController',['FeedbackDesignEndpoint', 'FeedbackDesignVersioningEndpoint', 'cpUUID', '$state', '$scope', 'App', FeedbackOverviewController]);

  /** @ngInject */
  function FeedbackOverviewController(FeedbackDesignEndpoint, FeedbackDesignVersioning, cpUUID, $state, $scope, App) {
    var vm = this;

    vm.selectedVersioning = null;
    vm.selectedVersion = null;

    FeedbackDesignVersioning.get({}, function(all){
        $scope.$apply(function(){
          vm.feedbackVersionings = all.filter(function(e){return e.appid === $state.params.appid;});
        });
    });

    vm.createVersion = function(){
      vm.selectedVersion = {
        unid: cpUUID.generate(),
        appid: $state.params.appid,
        versioningId: vm.selectedVersioning.unid,
        name: vm.selectedVersioning.name + " new Version",
        triggers: [],
        control : {}
      };
      FeedbackDesignEndpoint.save(vm.selectedVersion);
      vm.feedbackDesigns.push(vm.selectedVersion);
    };

    vm.copyVersion = function(){
      if ( vm.selectedVersion == null) return;
      console.log(vm.selectedVersion);
      let copy = copyVersion(vm.selectedVersion);
      FeedbackDesignEndpoint.save(copy);
      vm.feedbackDesigns.push(copy); 
      vm.selectedVersion = copy;
    };

    function copyVersion(version){
      let copy = angular.extend({}, version);
      delete copy.$$hashKey;
      delete copy._id;
      delete copy._rev;
      copy.name = copy.name + " Copy";
      copy.unid = cpUUID.generate()
      return copy;
    }

    vm.editVersion = function(){
      $state.go('app.feedbackEditor', {feedbackid: vm.selectedVersion.unid});
    };

    vm.saveVersion = function(){
      FeedbackDesignEndpoint.save(vm.selectedVersion);
    };

    vm.removeVersion = function(){
      FeedbackDesignEndpoint.remove(vm.selectedVersion.unid);
      vm.feedbackDesigns.splice(vm.feedbackDesigns.indexOf(vm.selectedVersion), 1);
      vm.selectedVersion = null;
    };

    vm.exitVersion = function(){
      vm.selectedVersion = null;
    };


    vm.createVersioning = function(){
      vm.selectedVersioning = {
        name: "New Feedback Dialogue",
        unid: cpUUID.generate(),
        appid: $state.params.appid
      };
      vm.saveVersioning();
      vm.feedbackVersionings.push(vm.selectedVersioning)
    };

    vm.copyVersioning = function(){
      let copy = angular.extend({}, vm.selectedVersioning);
      let oldId = copy.unid;
      delete copy._id;
      delete copy._rev;
      delete copy.$$hashKey;
      copy.unid = cpUUID.generate();
      copy.name = copy.name + " Copy";
      vm.feedbackDesigns.forEach( function(des){
          let copyV = copyVersion(des);
          copyV.versioningId = copy.unid;
          FeedbackDesignEndpoint.save(copyV);
        });
        FeedbackDesignVersioning.save(copy);
      vm.feedbackVersionings.push(copy);
      vm.selectedVersioning = copy;
    }

    vm.feedbackDesigns = [];

    vm.selectVersioning = function(versioning){
      vm.selectedVersioning = versioning;
      fetchDesigns();
    };

    function fetchDesigns(){
      return FeedbackDesignEndpoint.get({versioningId: vm.selectedVersioning.unid}, function(docs){
          $scope.$apply(function(){vm.feedbackDesigns = docs});
        });
    };

    vm.saveVersioning = function(){
      FeedbackDesignVersioning.save(vm.selectedVersioning);
    };

    vm.removeVersioning = function(){
      FeedbackDesignVersioning.remove(vm.selectedVersioning);
      vm.feedbackVersionings.splice(vm.feedbackVersionings.indexOf(vm.selectedVersioning), 1);
      vm.selectedVersioning = null;
    };

    vm.exitVersioning = function(){
      vm.selectedVersioning = null;
      vm.exitVersion();
    };

    return vm;
  }
})();
