(function() {
  'use strict';

// example form thingy:
// http://ec2-54-175-37-30.compute-1.amazonaws.com/examples/orchestrator_gui/src/index.html

  angular
    .module('cockpit')
    .controller('FormEditorController',['ElementEndpoint', 'FormDesignEndpoint', '$state', '$scope', 'FormDesign', 'App', FormEditorController]);

  /** @ngInject */
  function FormEditorController( ElementEndpoint, FormDesignEndpoint, $state, $scope, FormDesign, App) {
    var vm = this;

    vm.preview = false;
    vm.design = FormDesign;

    vm.general = vm.design.general;

    vm.elementModels = ElementEndpoint.data;

    vm.colorPickerOptions = {
      required : true,
      swatchOnly: false,
      format: 'hex',
      swatchPos: 'right'
    };

    vm.getAvailableFonts = function(){
      return ["Helvetica","Comic Sans MS","Times New Roman"];
    };

    vm.save = function(){
      FormDesignEndpoint.save(vm.design);
    };

    vm.remove = function(){
      FormDesignEndpoint.remove(vm.design);
      $state.go("formList");
    };

    vm.exit = function(){
      $state.go("formList");
    };

    return vm;
  }
})();
