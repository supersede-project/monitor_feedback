(function() {
	"use strict";

	angular.module('cockpit')
	.factory( 'PouchConfig',function() {

						var PouchConfig = {};

						PouchConfig.remoteAddress = "http://192.168.230.136:5984/";

						PouchConfig.opts = {};
						PouchConfig.opts.pouch = {
							skipSetup : true
						};
						// Authorization token will be set by AuthService
						// we just declare it empty here so it is present
						PouchConfig.opts.ajax = {
							ajax : {
								headers : {
									Authorization: ''
								}
							}
						};
						return PouchConfig;
					});
})();
