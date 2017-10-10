(function() {
  'use strict';

// example form thingy:
// http://ec2-54-175-37-30.compute-1.amazonaws.com/examples/orchestrator_gui/src/index.html

  angular
    .module('cockpit')
    .controller('LoginController',['AuthService', '$state',  LoginController]);

  /** @ngInject */
  function LoginController(AuthService, $state) {
    var vm = this;

    vm.user = {
      name : '',
      password: ''
    };

    vm.doLogin = function(){
      AuthService.setUser(vm.user);
      if ( AuthService.isValidUser()){
        AuthService.login(function(usr){
          console.log(usr);
          $state.go('home');
        }, function(err){
          console.log(err);
        });
      }
    };

    vm.doLogout = function(){
      AuthService.logout();
    };

    return vm;
  }
})();
