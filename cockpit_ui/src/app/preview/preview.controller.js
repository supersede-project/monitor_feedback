(function() {
  'use strict';
  angular
    .module('cockpit')
    .controller('PreviewController',['$state','FeedbackDesignEndpoint', 'cpDefinitionMapper', 'FormDesignEndpoint', PreviewController]);

    window.cpPreview = {};
    window.cpPreview.current = function(id){
      return window.cpPreview.currentDef;
    };
    
    window.cpPreview.currentDef = {};
    
    window.cpPreview.all = function(){
      console.log("list tem all; i got nothing!"); 
    };
  /** @ngInject */
  function PreviewController($state, FeedbackDesignEndpoint, cpDefinitionMapper, FormDesignEndpoint) {
    var vm = this;

    function initPreview(){
      $(function() {
        $('#feedbackEntryPoint').feedbackPlugin({
          'distPath': 'dist/',
          'applicationId': 7,
          'apiEndpointOrchestrator': './',
          'apiEndpointRepository': './',
          'userId': '99999999',
          'lang': 'de',
          'fallbackLang': 'en',
          'dialogCSSClass': 'my-custom-dialog-class',
          'colorPickerCSSClass': 'my-color-picker',
          'defaultStrokeWidth': 4
        });
      });
    }

    var fid = $state.params.feedbackId;

    if ( !fid || fid === ""){
      $state.go('home');
    };

    FeedbackDesignEndpoint.get({unid: fid}, function(fb){
      try{
        FormDesignEndpoint.get({unid:fb.form}, function(form){
          fb.form = form;
          window.cpPreview.currentDef = cpDefinitionMapper.map(fb);
            console.log(window.cpPreview.currentDef);
            console.log("---------------------------------------------")
            
            initPreview();
          });
        } catch ( e){
          console.log(e);
        }
    }, function(err){
      console.log("no doc");
      $state.go('home');
    });

    return vm;
  }
})();

