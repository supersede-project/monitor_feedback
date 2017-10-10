(function() {
	"use strict";

	angular.module('cockpit').factory(
			'cpUUID',
			[ function() {

				var S4 = function() {
					return (((1 + Math.random()) * 0x10000) | 0).toString(16) .substring(1);
				};

				var cpUUID = {};

				cpUUID.generate = function() {
					return (S4() + S4() + "-" + S4() + S4());
				};

				return cpUUID;
			} ]);

})();
