(function() {
	"use strict";

	angular.module('cockpit').factory(
			'ControlDefinitionEndpoint',
			[ function() {
        //load element config-model from server with $http

        var ControlDefinitionEndpoint = {
          data: [
			{
				"type" : "gamified-affordance-change-button-text",
				"label" : "Hero Button",
				"configDef": [{
					"name" : "buttonId",
					"label": "Button ID",
					"type" : "input",
					"defaultValue" : "",
					"unid" : "buttonId-Un1id1"
				},{
					"name" : "initButtonText",
					"label": "Initial Button Text",
					"type" : "input",
					"defaultValue" : "",
					"unid" : "initButtonText-Un1id1"
				},{
					"name" : "triggeredText",
					"label": "Triggered Text",
					"type" : "input",
					"defaultValue" : "",
					"unid" : "triggeredText-Un1id1"
				}]
			},{
				"type" : "gamified-affordance-paper-plane-feedy",
				"label" : "Paperplane",
				"configDef": [{
					"name" : "targetElementId",
					"label": "Target Element ID",
					"type" : "input",
					"defaultValue" : "",
					"unid" : "targetElementId-Un1id1"
				},{
					"name" : "imageUrl",
					"label": "Image URL",
					"type" : "input",
					"defaultValue" : "",
					"unid" : "imageUrl-Un1id1"
				}]
			},{
				"type" : "gamified-affordance-reward-notification",
				"label" : "Reward Notification",
				"configDef": [{
					"name" : "title",
					"label": "Title",
					"type" : "input",
					"defaultValue" : "",
					"unid" : "text1231-Un1id1"
				},{
					"name" : "backgroundColor",
					"label": "Background Color",
					"type" : "color",
					"defaultValue" : "#5cb85c",
					"unid" : "backgroundColor123-Un1id1"
				}]
			},{
				"type" : "gamified-affordance-balloons",
				"label" : "Balloons",
				"configDef": [{
					"name" : "baloonTemplate",
					"label": "Template",
					"type" : "radio",
					"options" : [{
						"name" : "default",
						"label": "Standard",
						"type" : "option",
						"defaultValue" : true,
						"unid" : "default-Un1id1"
					}],
					"defaultValue" : "default",
					"unid" : "baloonTemplate-Un1id1"
				},{
					"name" : "element",
					"label": "Element CSS Selector",
					"type" : "input",
					"defaultValue" : "",
					"unid" : "element-Un1id1"
				},{
					"name" : "overlayColor",
					"label": "Highlight Farbe",
					"type" : "color",
					"defaultValue" : "#FFFF99",
					"unid" : "overlayColor-Un1id1"
				},{
					"name" : "autoshow",
					"label": "Automatisch öffnen",
					"type" : "checkbox",
					"defaultValue" : false,
					"unid" : "autoshow-Un1id1"
				},{
					"name" : "position",
					"label": "Feedback Dialog Position",
					"type" : "radio",
					"options" : [{
						"name" : "left",
						"label": "Links",
						"type" : "option",
						"defaultValue" : true,
						"unid" : "left-Un1id1"
					},{
						"name" : "right",
						"label": "Rechts",
						"type" : "option",
						"defaultValue" : false,
						"unid" : "right-Un1id1"
					},{
						"name" : "bottom",
						"label": "unten",
						"type" : "option",
						"defaultValue" : false,
						"unid" : "bottom-Un1id1"
					},{
						"name" : "top",
						"label": "Oben",
						"type" : "option",
						"defaultValue" : false,
						"unid" : "top-Un1id1"
					}],
					"defaultValue" : "top",
					"unid" : "position-Un1id1"
				}]
			}]
		};

				return ControlDefinitionEndpoint;
			}]);
})();
