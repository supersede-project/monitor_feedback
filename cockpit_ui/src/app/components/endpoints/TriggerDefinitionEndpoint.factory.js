(function() {
	"use strict";

	angular.module('cockpit').factory(
			'TriggerDefinitionEndpoint',
			[ function() {
        //load element config-model from server with $http

        var TriggerDefinitionEndpoint = {
          data: [
									{
										"type" : "gamified-trigger-page-visit",
										"label" : "On Page Visit",
										"configDef": [{
											"name" : "numberOfPageVisits ",
											"label": "Amount of visits",
											"type" : "inputNum",
											"defaultValue" : 5,
											"unid" : "visitsNeeded-Un1id1"
										}]
									},{
										"type" : "gamified-trigger-event",
										"label" : "On Page Visit",
										"configDef": [{
											"name" : "elementId",
											"label": "Element ID",
											"type" : "input",
											"defaultValue" : "",
											"unid" : "elementId-Un1id1"
										},{
											"name" : "event",
											"label": "Event",
											"type" : "input",
											"defaultValue" : "",
											"unid" : "event -Un1id1"
										}]
									},{
										"type" : "gamified-trigger-mouseover",
										"label" : "On Page Visit",
										"configDef": [{
											"name" : "elementId",
											"label": "Element ID",
											"type" : "input",
											"defaultValue" : "",
											"unid" : "elementId-Un1id5"
										}]
									}]
								};

				return TriggerDefinitionEndpoint;
			}]);
})();
