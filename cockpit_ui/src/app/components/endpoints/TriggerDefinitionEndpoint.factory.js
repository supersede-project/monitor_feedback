(function() {
	"use strict";

	angular.module('cockpit').factory(
			'TriggerDefinitionEndpoint',
			[ function() {
        //load element config-model from server with $http

        var TriggerDefinitionEndpoint = {
          data: [
									{
										"type" : "repeatVisitor",
										"label" : "Repeated Visits",
										"configDef": [{
											"name" : "visitsNeeded",
											"label": "Amount of visits",
											"type" : "inputNum",
											"defaultValue" : 5,
											"unid" : "visitsNeeded-Un1id1"
										}]
									},{
										"type" : "pageOpen",
										"label" : "On Page Open",
										"configDef": [{
											"name" : "repeatVisitors",
											"label": "Trigger for repeat visitors",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "repeatVisitors-Un1id1"
										}]
									},{
										"type" : "manual",
										"label" : "Manual (Page Developer)",
										"configDef": []
									}]
								};

				return TriggerDefinitionEndpoint;
			}]);
})();
