(function() {
  'use strict';

  angular
    .module('cockpit')
    .config(routerConfig);

  /** @ngInject */
  function routerConfig($stateProvider) {
    $stateProvider
      .state('app', {
        url: '/app/:appid',
        abstract: true,
        template:"<ui-view/>",
        resolve: {
          App: function($stateParams, ApplicationEndpoint, $q){
            if ( $stateParams.appid ){
              var defer = $q.defer();
              ApplicationEndpoint.get({unid: $stateParams.appid}, function(doc){
                defer.resolve(doc);
              });
              return defer.promise;
            } else {
              // should never be called -> but to be sure...
              return {};
          }
        }
      }
      })
      .state('applist', {
        url: '/apps/list',
        templateUrl: 'app/apps/appList/appList.html',
        controller: 'AppListController',
        controllerAs: 'appList'
      })
      .state('app.home',{
        url: '/home',
        templateUrl: 'app/apps/appHome/appHome.html',
        controller: 'AppHomeController',
        controllerAs: 'appHome'
      });

  }

})();
