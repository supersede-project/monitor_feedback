(function() {
  'use strict';

  angular
    .module('cockpit')
    .config(routerConfig);

  /** @ngInject */
  function routerConfig($stateProvider, $urlRouterProvider) {
    $stateProvider
      .state('home', {
        url: '/',
        templateUrl: 'app/home/home.html',
        controller: 'HomeController',
        controllerAs: 'home'
      })
      .state('login', {
        url: '/login',
        templateUrl: 'app/login/login.html',
        controller: 'LoginController',
        controllerAs: 'login'
      })
      .state('preview', {
        url: '/preview/:feedbackId',
        templateUrl: 'app/preview/preview.html',
        controller: 'PreviewController',
        controllerAs: 'preview'
      });

    $urlRouterProvider.otherwise('/login');
  }

})();
