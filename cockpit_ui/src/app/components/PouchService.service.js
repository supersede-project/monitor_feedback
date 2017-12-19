(function() {
	"use strict";

	angular.module('cockpit')
	.factory( 'PouchService',[ 'PouchConfig', 'AuthService', function(PouchConfig, AuthService) {

						var PouchService = {};

						var dbs = {};
						var remotes = {};

						

						PouchService.db = function(name){
							if ( !dbs[name]){
								dbs[name] = new PouchDB(name);

								if (PouchConfig.remoteAddress != null && PouchConfig.remoteAddress != ""){

										AuthService.login(function (user){
											remotes[name] = new PouchDB(PouchConfig.remoteAddress +  name, PouchConfig.opts.pouch);
				
											remotes[name].login(user.name, user.password, PouchConfig.opts.ajax).then(function(){
												dbs[name].sync(remotes[name], {
													live: true,
													retry: true 
												}).on('change', function (change) {
													console.log("yo, something changed!");
												}).on('paused', function (info) {
													console.log(" replication was paused, usually because of a lost connection");
												}).on('active', function (info) {
													console.log(" replication was resumed");
												}).on('error', function (err) {
													console.log("totally unhandled error (shouldn't happen)");
												});
											}).catch(function(err){
												console.log(err);
											})
										}, function(err){
											//discard local DB if user is not authorized
											dbs[name] = null;
										})


								}
							}
							return dbs[name];
						};

						PouchService.unwrapDocs = function(allDocResult){
		          if ( allDocResult != null){
		            return allDocResult.rows.map(function(row){return row.doc;});
		          }
		        };


						return PouchService;
					}]);
})();
