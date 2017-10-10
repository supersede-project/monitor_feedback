(function() {
	"use strict";

	angular.module('cockpit').factory(
			'ControlDefinitionEndpoint',
			[ function() {
        //load element config-model from server with $http

        var ControlDefinitionEndpoint = {
          data: [
									{
										"type" : "button",
										"label" : "Button",
										"text": "Feedback!",
										"location" :"right-lower",
										"config": {
											"text" : "Feedback!",
											"locations": [{"label": "Left Upper Corner", "value": "left-upper"},
																		{"label": "Left Lower Corner", "value": "left-lower"},
																		{"label": "Right Upper Corner", "value": "right-upper"},
																		{"label": "Right Lower Corner", "value": "right-lower"}
																	]
															}
									},{
										"type" : "heroButton",
										"label" : "Hero Button",
										"text" : "Feedback!",
										"heroText" : "We need you!",
										"afterSubmit" : "We thank you!",
										"location" :"right-lower",
										"config": {
											"text" : "Feedback!",
											"heroText" : "We need you!",
											"afterSubmit" : "We thank you!",
											"locations": [{"label": "Left Upper Corner", "value": "left-upper"},
																		{"label": "Left Lower Corner", "value": "left-lower"},
																		{"label": "Right Upper Corner", "value": "right-upper"},
																		{"label": "Right Lower Corner", "value": "right-lower"}]
										}
									},{
										"type" : "highlight",
										"label" : "Highlighted Elements",
										"config": {
											"color" : "#FFFF99"
										}
									}]
								};

				return ControlDefinitionEndpoint;
			}]);
})();
