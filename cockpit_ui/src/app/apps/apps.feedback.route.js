(function() {
  'use strict';

  angular
    .module('cockpit')
    .config(routerConfig);

  /** @ngInject */
  function routerConfig($stateProvider) {
    $stateProvider
      .state('app.feedbackList', {
        url: '/feedback/list',
        templateUrl: 'app/feedback/overview/feedbackOverview.html',
        controller: 'FeedbackOverviewController',
        controllerAs: 'overview'
      })
      .state('app.feedbackEditor', {
        url: '/feedback/editor/:feedbackid',
        templateUrl: 'app/feedback/editor/feedbackEditor.html',
        controller: 'FeedbackEditorController',
        controllerAs: 'feedback'
      });

  }

})();
