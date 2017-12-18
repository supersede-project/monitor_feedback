(function() {
	"use strict";

	angular.module('cockpit').factory(
			'RewardDefinitionEndpoint',
			[ function() {
        //load element config-model from server with $http

        var RewardDefinitionEndpoint = {
          data: [
			{
				"type" : "gamified-reward-image",
				"label" : "Reward Image",
				"configDef": [{
					"name" : "imageUrl",
					"label": "Reward image source (URL)",
					"type" : "input",
					"defaultValue" : "",
					"unid" : "imageUrl -Un1id1"
				}]
			},{
				"type" : "gamified-reward-change-button-text",
				"label" : "Change Button Text",
				"configDef": [{
					"name" : "buttonId",
					"label": "Button ID",
					"type" : "input",
					"defaultValue" : "",
					"unid" : "buttonId-Un1id1"
				},{
					"name" : "text",
					"label": "Feedback button text after feedback sent",
					"type" : "input",
					"defaultValue" : "",
					"unid" : "text-Un1id1"
				}]
			},{
				"type" : "gamified-reward-qrcode",
				"label" : "QRCode",
				"configDef": [{
					"name" : "data",
					"label": "QR-Code source (String format)",
					"type" : "list",
					"defaultValue" : [],
					"unid" : "data-Un1id1"
				}]
			},{
				"type" : "gamified-reward-text",
				"label" : "Text",
				"configDef": [{
					"name" : "text",
					"label": "List of text elements (plain text)",
					"type" : "list",
					"defaultValue" : [],
					"unid" : "text-Un1id1"
				}]
			},{
				"type" : "gamified-reward-badge",
				"label" : "Badges",
				"configDef": [{
					"name" : "badges",
					"label": "Badges",
					"type" : "objectList",
					"configDef" : [{
						"name" : "id",
						"label": "Name",
						"type" : "input",
						"defaultValue" : "",
						"unid" : "id-Un1id1"
					},{
						"name" : "points",
						"label": "Points",
						"type" : "inputNum",
						"defaultValue" : 0,
						"unid" : "points-Un1id1"
					},{
						"name" : "imageUrl",
						"label": "Badge image source (URL)",
						"type" : "input",
						"defaultValue" : "",
						"unid" : "imageUrl-Un1id1"
					},{
						"name" : "text",
						"label": "Text if image is not loaded",
						"type" : "input",
						"defaultValue" : "",
						"unid" : "text-Un1id1"
					}],
					"defaultValue" : [],
					"unid" : "badges-Un1id1"
				}]
			}]
		};

				return RewardDefinitionEndpoint;
			}]);
})();
