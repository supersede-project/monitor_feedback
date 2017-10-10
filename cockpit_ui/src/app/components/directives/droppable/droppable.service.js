(function() {
	"use strict";

	angular.module('cockpit')
	.factory( 'DropService',function() {
            // oberservers will be called with the drop event and optional data as parameter
            var observers = [];
						var DropService = {};

            DropService.subscribe = function(observer){
              observers.push(observer);
            };

            // info is not persisted, just distributed
            DropService.dropped = function(eventInfo, data, id){
              observers.forEach( function(ob){ ob(eventInfo, data, id) });
            };

						return DropService;
					});
})();
