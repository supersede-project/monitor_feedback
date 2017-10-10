(function() {
	"use strict";

	angular.module('cockpit')
	.factory( 'ElementService',function(ElementEndpoint, cpUUID) {
						var ElementService = {};

						// info parameter is element from ElementService.list
						ElementService.initElement = function(info){
							// TODO:MAYBE INIT DEFAULT CONFIG HERE
							// Init element basic properties
							var data = angular.extend({}, info);
							data.config = [];
							data.unid = cpUUID.generate();
							data.title = "New " + info.label;
							delete data.label;
							return initConfigFromDefaults(data);
						}

            ElementService.list = ElementEndpoint.data;

						return ElementService;

						function initConfigFromDefaults(element){
							element.configDef.forEach(function(def){
								element.config.push({
									"unid" : cpUUID.generate(),
									"name" : def.name,
									"value" : def.defaultValue,
									"configRef" : def.unid
								});
							});
							return element;
						}
					});
})();
