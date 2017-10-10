(function() {
	"use strict";

	angular.module('cockpit')
	.factory( 'AuthService',['PouchConfig', function(PouchConfig) {

						//TODO: create some sort of login page to fill this in
						var user = {
							name : 'admin',
							password: 'admin'
						};

						var authDb = new PouchDB(PouchConfig.remoteAddress + 'auth', PouchConfig.opts.pouch);

						var AuthService = {};

						AuthService.getUser = function(){
							return user;
						};

						AuthService.setUser = function(newUser){
							user = newUser;
						}

						AuthService.isValidUser = function(){
							return user != null && user.name != null && user.password != null;
						};

						AuthService.login = function(_cbSucc, _cbErr){
							//TODO: remove this after dev
							_cbSucc(user);
							return;
							
							var ajaxOpts = {
								ajax : {
									headers : {
										Authorization: 'Basic ' + window.btoa(user.name + ":" + user.password)
									}
								}
							};
							PouchConfig.opts.ajax = ajaxOpts;
							authDb.login(user.name, user.password,ajaxOpts, function(err,resp){
								if ( err){
									_cbErr(err);
								} else {
									_cbSucc(user);
								}
							})/*.then(function(response){
								if ( !response || !response.ok){
									_cbErr(response);
								} else {
									_cbSucc(user);
								}
							}).catch(function(err){
								_cbErr(err);
							});*/
						};

						AuthService.logout = function(){
							authDb.logout(function(err,resp){
								if(err){
									console.log(err);
								} else {
									console.log(resp);
								}
							});
						}

						AuthService.isLoggedIn = function(_cbSucc, _cbErr){
							_cbSucc(user);
						}


						return AuthService;
					}]);
})();
