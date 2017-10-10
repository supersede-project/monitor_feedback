(function() {
	"use strict";

	angular.module('cockpit').factory(
			'ElementEndpoint',
			[ '$http' ,function($http) {
        //load element config-model from server with $http

        var ElementEndpoint = {
          data: [
									{
										"type" : "text",
										"label" : "Text Mechanism",
										"configDef": [{
											"name" : "required",
											"label": "Required",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "required-Un1id1"
										},{
											"name" : "hidden",
											"label": "Hidden",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "hidden-Un1id1"
										},{
											"name" : "disable",
											"label": "Disable",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "disable-Un1id1"
										},{
											"name" : "singleLine",
											"label": "Single Line Input",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "singleLine-Un1id1"
										},{
											"name" : "maxChars",
											"label": "Maximum characters",
											"type" : "inputNum",
											"defaultValue" : null,
											"unid" : "maxChars-Un1id1"
										},{
											"name" : "dispMaxChar",
											"label": "Display Maximum Characters",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "dispMaxChar-Un1id1"
										},{
											"name" : "dispMaxCharCounter",
											"label": "Display Maximum Characters Counter",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "dispMaxCharCounter-Un1id1"
										},{
											"name" : "tooltip",
											"label": "Tooltip",
											"type" : "input",
											"defaultValue" : "",
											"unid" : "tooltip-Un1id1"
										},{
											"name" : "validation",
											"label": "Validation",
											"type" : "radio",
											"options" : [{
												"name" : "none",
												"label": "None",
												"type" : "option",
												"defaultValue" : true,
												"unid" : "none-Un1id1"
											},{
												"name" : "email",
												"label": "Email",
												"type" : "option",
												"defaultValue" : false,
												"unid" : "email-Un1id1"
											},{
												"name" : "num",
												"label": "Number",
												"type" : "option",
												"defaultValue" : false,
												"unid" : "num-Un1id1"
											}],
											"defaultValue" : "none",
											"unid" : "dispMaxCharCounter-Un1id1"
										}]
									},
									{
										"type" : "category",
										"label" : "Category Mechanism",
										"configDef": [{
											"name" : "required",
											"label": "Required",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "required-Un1id2"
										},{
											"name" : "hidden",
											"label": "Hidden",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "hidden-Un1id2"
										},{
											"name" : "disable",
											"label": "Disable",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "disable-Un1id2"
										},{
											"name" : "optionsMap",
											"label": "Options",
											"type" : "map",
											"defaultValue" : [],
											"unid" : "optionsMap-Un1id2"
										},{
											"name" : "type",
											"label": "Selection Mode",
											"type" : "radio",
											"defaultValue" : "radio",
											"options" : [{
												"name" : "radio",
												"label": "Single",
												"type" : "option",
												"defaultValue" : true,
												"unid" : "radio-Un1id2"
											},{
												"name" : "checkbox",
												"label": "Multiple",
												"type" : "option",
												"defaultValue" : false,
												"unid" : "checkbox-Un1id2"
											}],
											"unid" : "dispMaxCharCounter-Un1id2"
										},{
											"name" : "selectIfEmpty",
											"label": "Select First Item",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "selectIfEmpty-Un1id2"
										},{
											"name" : "noneOption",
											"label": "Display None Option",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "noneOption-Un1id2"
										},{
											"name" : "emptyOption",
											"label": "Display Empty Option",
											"type" : "checkbox",
											"defaultValue" : true,
											"unid" : "noneOption-Un1id2"
										},{
											"name" : "tooltip",
											"label": "Tooltip",
											"type" : "input",
											"defaultValue" : "",
											"unid" : "tooltip-Un1id2"
										}]
									},{
										"type" : "screenshot",
										"label" : "Screenshot Mechanism",
										"configDef": [{
											"name" : "required",
											"label": "Required",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "required-Un1id3"
										},{
											"name" : "appScreenShot",
											"label": "Create in App Screenshot",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "appScreenShot-Un1id3"
										},{
											"name" : "freehand",
											"label": "Enable Freehand drawing",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "freehand-Un1id3"
										},{
											"name" : "tooltip",
											"label": "Tooltip",
											"type" : "input",
											"defaultValue" : null,
											"unid" : "tooltip-Un1id3"
										}]
									},{
										"type" : "select",
										"label" : "Selection Mechanism",
										"configDef": [{
											"name" : "required",
											"label": "Required",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "required-Un1id4"
										},{
											"name" : "hidden",
											"label": "Hidden",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "hidden-Un1id4"
										},{
											"name" : "disable",
											"label": "Disable",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "disable-Un1id4"
										},{
											"name" : "inline",
											"label": "Display Inline with Label",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "disable-Un1id4"
										},{
											"name" : "optionsMap",
											"label": "Options",
											"type" : "map",
											"defaultValue" : [],
											"unid" : "optionsMap-Un1id4"
										},{
											"name" : "selectIfEmpty",
											"label": "Select First Item",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "selectIfEmpty-Un1id4"
										},{
											"name" : "noneOption",
											"label": "Display None Option",
											"type" : "checkbox",
											"defaultValue" : true,
											"unid" : "noneOption-Un1id4"
										},{
											"name" : "tooltip",
											"label": "Tooltip",
											"type" : "input",
											"defaultValue" : "",
											"unid" : "tooltip-Un1id4"
										}]
									},{
										"type" : "rating",
										"label" : "Rating Mechanism",
										"configDef": [{
											"name" : "required",
											"label": "Required",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "required-Un1id5"
										},{
											"name" : "disable",
											"label": "Disable",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "disable-Un1id5"
										},{
											"name" : "inline",
											"label": "Display Inline with Label",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "inline-Un1id5"
										},{
											"name" : "iconSize",
											"label": "Icon Size",
											"type" : "iconSizeChooser",
											"defaultValue" : 15,
											"unid" : "iconSize-Un1id5"
										},{
											"name" : "iconActive",
											"label": "Icon for selected Rating points",
											"type" : "iconChooser",
											"defaultValue" : "glyphicon-ok-sign",
											"options" : [{
												"name" : "glyphicon-ok-sign",
												"label": "OK Full",
												"type" : "option",
												"defaultValue" : true,
												"unid" : "glyphicon-Un1id3"
											}],
											"unid" : "iconActive-Un1id2"
										},{
											"name" : "iconInactive",
											"label": "Icon for unselected Rating points",
											"type" : "iconChooser",
											"defaultValue" : "glyphicon-ok-circle",
											"options" : [{
												"name" : "glyphicon-ok-circle",
												"label": "OK Full",
												"type" : "option",
												"defaultValue" : true,
												"unid" : "radio-Un1id3"
											}],
											"unid" : "iconInactive-Un1id2"
										},{
											"name" : "initialValue",
											"label": "Initial Rating",
											"type" : "inputNum",
											"defaultValue" : 0,
											"unid" : "initialValue-Un1id1"
										},{
											"name" : "maxRating",
											"label": "Maximum Rating",
											"type" : "inputNum",
											"defaultValue" : 5,
											"unid" : "maxRating-Un1id1"
										},{
											"name" : "tooltip",
											"label": "Tooltip",
											"type" : "input",
											"defaultValue" : "",
											"unid" : "tooltip-Un1id5"
										}]
									},{
										"type" : "attachment",
										"label" : "Attachment Mechanism",
										"configDef": [{
											"name" : "required",
											"label": "Required",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "required-Un1id6"
										},{
											"name" : "disable",
											"label": "Disable",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "disable-Un1id6"
										},{
											"name" : "limitFileCount",
											"label": "Limit Uploadable Files",
											"type" : "inputNum",
											"defaultValue" : -1,
											"unid" : "limitFileCount-Un1id1"
										},{
											"name" : "filetypes",
											"label": "Allowed Filestypes",
											"type" : "input",
											"defaultValue" : "",
											"unid" : "filetypes-Un1id1"
										},{
											"name" : "limitFileSite",
											"label": "Limit Filesize (bytes)",
											"type" : "inputNum",
											"defaultValue" : -1,
											"unid" : "limitFileSite-Un1id1"
										},{
											"name" : "tooltip",
											"label": "Tooltip",
											"type" : "input",
											"defaultValue" : "",
											"unid" : "tooltip-Un1id5"
										}]
									},{
										"type" : "audio",
										"label" : "Audio Mechanism",
										"configDef": [{
											"name" : "required",
											"label": "Required",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "required-Un1id6"
										},{
											"name" : "disable",
											"label": "Disable",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "disable-Un1id6"
										},{
											"name" : "maxRecordTime",
											"label": "Limit Record Time (seconds)",
											"type" : "inputNum",
											"defaultValue" : 60,
											"unid" : "maxRecordTime-Un1id1"
										},{
											"name" : "tooltip",
											"label": "Tooltip",
											"type" : "input",
											"defaultValue" : "",
											"unid" : "tooltip-Un1id5"
										}]
									}
          ]

        }

				return ElementEndpoint;
			}]);
})();
