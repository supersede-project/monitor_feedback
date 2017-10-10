(function() {
  'use strict';

  angular
    .module('cockpit')
    .config(routerConfig);

  /** @ngInject */
  function routerConfig($stateProvider) {
    $stateProvider
      .state('app.formList', {
        url: '/form/list',
        templateUrl: 'app/form/overview/formOverview.html',
        controller: 'FormOverviewController',
        controllerAs: 'overview'
      })
      .state('app.formEditor', {
        url: '/form/editor/:formid',
        templateUrl: 'app/form/editor/formEditor.html',
        controller: 'FormEditorController',
        controllerAs: 'form',
        resolve: {
          FormDesign: function($stateParams, FormDesignEndpoint, $q){
            if ( $stateParams.formid ){
              var defer = $q.defer();
              FormDesignEndpoint.get({unid: $stateParams.formid}, function(doc){
                defer.resolve(doc);
              });
              return defer.promise;
            } else {
              // should never be called -> but to be sure...
              return {
                elements: [],
                general: {
                  "submit-text": "Success",
                  "font": "Helvetica",
                  "color" : "#9C5353",
                  "font-size" : 12,
    							"title" : "New Form"
                }
              };
          }

        }
      }
    });
  }

})();
