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
					"name" : "imageUrl ",
					"label": "Image URL",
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
					"label": "Text",
					"type" : "input",
					"defaultValue" : "",
					"unid" : "text-Un1id1"
				}]
			},{
				"type" : "gamified-reward-qrcode",
				"label" : "QRCode",
				"configDef": [{
					"name" : "data",
					"label": "TextListe",
					"type" : "list",
					"defaultValue" : [],
					"unid" : "data-Un1id1"
				}]
			},{
				"type" : "gamified-reward-text",
				"label" : "Text",
				"configDef": [{
					"name" : "text",
					"label": "TextListe",
					"type" : "list",
					"defaultValue" : [],
					"unid" : "text-Un1id1"
				}]
			},{
				"type" : "gamified-affordance-badge-reward",
				"label" : "Badges",
				"configDef": [{
					"name" : "badges",
					"label": "Badges",
					"type" : "objectList",
					"configDef" : [{
						"name" : "id",
						"label": "Id",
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
						"label": "Image Url",
						"type" : "input",
						"defaultValue" : "",
						"unid" : "imageUrl-Un1id1"
					},{
						"name" : "text",
						"label": "Text",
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
