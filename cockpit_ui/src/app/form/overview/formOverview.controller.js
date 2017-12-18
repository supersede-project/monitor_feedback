(function() {
  'use strict';
  angular
    .module('cockpit')
    .controller('FormOverviewController', ['FormDesignEndpoint', 'FormDesignVersioningEndpoint', 'cpUUID', '$state','$scope', 'App', FormOverviewController]);

  /** @ngInject */
  function FormOverviewController(FormDesignEndpoint, FormDesignVersioning, cpUUID, $state, $scope, App) {
    var vm = this;

    vm.selectedVersioning = null;
    vm.selectedVersion = null;

    FormDesignVersioning.get({}, function(docs){
      $scope.$apply(function(){
        vm.formsVersioning = docs.filter(function(e){return e.appid === $state.params.appid;});
      });
    });

    // VERSIONs
    vm.createVersion = function(){
      vm.selectedVersion = {
        unid: cpUUID.generate(),
        versioningId: vm.selectedVersioning.unid,
        appid: $state.params.appid,
        name: vm.selectedVersioning.name + " new Version",
        elements : [],
        general : {
          "submit-text": "Success",
          "font": "Helvetica",
          "color" : "#9C5353",
          "font-size" : 12,
          "title" : "New Form"
        }
      }
      FormDesignEndpoint.save(vm.selectedVersion);
      vm.versioningForms.push(vm.selectedVersion);
    };

    vm.copyVersion = function(){
      if ( vm.selectedVersion == null) return;
      console.log(vm.selectedVersion);
      let copy = copyVersion(vm.selectedVersion);
      FormDesignEndpoint.save(copy);
      vm.versioningForms.push(copy); 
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
      $state.go('app.formEditor', {formid: vm.selectedVersion.unid});
    };

    vm.saveVersion = function(){
      FormDesignEndpoint.save(vm.selectedVersion);
    };

    vm.removeVersion = function(){
      FormDesignEndpoint.remove(vm.selectedVersion.unid);
      vm.versioningForms.splice(vm.versioningForms.findIndex(function(e){return e.unid === vm.selectedVersion.unid}),1);
      vm.selectedVersion = null;
    };

    vm.exitVersion = function(){
      vm.selectedVersion = null;
    };

    // VERSIONING
    vm.createVersioning = function(){
      vm.selectedVersioning = {
        name: "New Form",
        unid: cpUUID.generate(),
        appid: $state.params.appid,
      };
      FormDesignVersioning.save(vm.selectedVersioning);
      vm.formsVersioning.push(vm.selectedVersioning)
    };

    vm.copyVersioning = function(){
      let copy = angular.extend({}, vm.selectedVersioning);
      let oldId = copy.unid;
      delete copy._id;
      delete copy._rev;
      delete copy.$$hashKey;
      copy.unid = cpUUID.generate();
      copy.name = copy.name + " Copy";
      vm.versioningForms.forEach( function(des){
          let copyV = copyVersion(des);
          copyV.versioningId = copy.unid;
          FormDesignEndpoint.save(copyV);
        });
      FormDesignVersioning.save(copy);
      vm.formsVersioning.push(copy);
      vm.selectedVersioning = copy;
    }

    vm.versioningForms = [];

    vm.selectVersioning = function(versioning){
      vm.selectedVersioning = versioning;
      initVersioningForms();
    }

    vm.saveVersioning = function(){
      FormDesignVersioning.save(vm.selectedVersioning);
    };

    vm.removeVersioning = function(){
      FormDesignVersioning.remove(vm.selectedVersioning.unid);
      vm.formsVersioning.splice(vm.formsVersioning.findIndex(function(e){return e.unid === vm.selectedVersioning.unid}),1);
      vm.selectedVersioning = null;
    };

    vm.exitVersioning = function(){
      vm.selectedVersioning = null;
      vm.exitVersion();
    };

    return vm;

    function initVersioningForms(){
      FormDesignEndpoint.get({versioningId: vm.selectedVersioning.unid}, function(docs){
        $scope.$apply(function(){vm.versioningForms = docs});
      });
    };
  }
})();
