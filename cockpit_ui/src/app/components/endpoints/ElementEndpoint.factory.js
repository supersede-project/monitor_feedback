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
											"name" : "maxLength",
											"label": "Maximum Characters",
											"type" : "inputNum",
											"defaultValue" : 200,
											"unid" : "maxChars-Un1id1"
										},{
											"name" : "hint",
											"label": "Hint",
											"type" : "input",
											"defaultValue" : "",
											"unid" : "hint-Un1id1"
										},{
											"name" : "label",
											"label": "Label",
											"type" : "input",
											"defaultValue" : "",
											"unid" : "label-Un1id1"
										},{
											"name" : "labelPositioning",
											"label": "Label Position",
											"type" : "radio",
											"defaultValue" : "left",
											"options" : [{
												"name" : "left",
												"label": "Left",
												"type" : "option",
												"defaultValue" : true,
												"unid" : "radio-Un1id2"
											},{
												"name" : "right",
												"label": "Right",
												"type" : "option",
												"defaultValue" : false,
												"unid" : "checkbox-Un1id2"
											}],
											"unid" : "labelPositioning-Un1id2"
										},{
											"name" : "labelColor",
											"label": "Label Color",
											"type" : "color",
											"defaultValue" : "#353535",
											"unid" : "labelColor-Un1id1"
										},{
											"name" : "labelFontSize",
											"label": "Label Font Site",
											"type" : "inputNum",
											"defaultValue" : 15,
											"unid" : "labelFontSize-Un1id1"
										},{
											"name" : "textareaFontColor",
											"label": "Textinput Color",
											"type" : "color",
											"defaultValue" : "#7A7A7A",
											"unid" : "textareaFontColor-Un1id1"
										},{
											"name" : "mandatory",
											"label": "Mandatory",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "mandatory-Un1id1"
										},{
											"name" : "mandatoryReminder",
											"label": "Mandatory Reminder",
											"type" : "input",
											"defaultValue" : "Please fill in the text field",
											"unid" : "mandatoryReminder-Un1id1"
										},{
											"name" : "undoEnabled",
											"label": "Enable Undo",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "undoEnabled-Un1id1"
										},{
											"name" : "undoSteps",
											"label": "Undo Steps",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "undoSteps-Un1id1"
										},{
											"name" : "clearInput",
											"label": "Clear Input",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "clearInput-Un1id1"
										},{
											"name" : "borderWidth",
											"label": "Border Width",
											"type" : "inputNum",
											"defaultValue" : 2,
											"unid" : "borderWidth-Un1id1"
										},{
											"name" : "borderColor",
											"label": "Border Color",
											"type" : "color",
											"defaultValue" : "#7A7A7A",
											"unid" : "borderColor-Un1id1"
										},{
											"name" : "fieldWidth",
											"label": "Field Width",
											"type" : "inputNum",
											"defaultValue" : 200,
											"unid" : "fieldWidth-Un1id1"
										},{
											"name" : "fieldHeight",
											"label": "Field Height",
											"type" : "inputNum",
											"defaultValue" : 50,
											"unid" : "fieldHeight-Un1id1"
										},{
											"name" : "fieldFontSize",
											"label": "Field Font Size",
											"type" : "inputNum",
											"defaultValue" : 13,
											"unid" : "fieldFontSize-Un1id1"
										},{
											"name" : "fieldFontType",
											"label": "Field Font Type",
											"type" : "input",
											"defaultValue" : "italic",
											"unid" : "fieldFontType-Un1id1"
										},{
											"name" : "fieldTextAlignment",
											"label": "Fieldtext Alignment",
											"type" : "radio",
											"defaultValue" : "left",
											"options" : [{
												"name" : "left",
												"label": "Left",
												"type" : "option",
												"defaultValue" : true,
												"unid" : "radio-Un1id22"
											},{
												"name" : "right",
												"label": "Right",
												"type" : "option",
												"defaultValue" : false,
												"unid" : "checkbox-Un1id23"
											}],
											"unid" : "fieldTextAlignment-Un1id22"
										},{
											"name" : "fieldBackgroundColor",
											"label": "Field Background Color",
											"type" : "color",
											"defaultValue" : "#ffffff",
											"unid" : "fieldBackgroundColor-Un1id1"
										},{
											"name" : "maxLengthVisible",
											"label": "Show Maxlength",
											"type" : "checkbox",
											"defaultValue" : true,
											"unid" : "hidden-Un1id1"
										},{
											"name" : "validationRegex",
											"label": "Validation Regex",
											"type" : "input",
											"defaultValue" : ".",
											"unid" : "validationRegex-Un1id1"
										},{
											"name" : "validateOnSkip",
											"label": "Validate On Skip",
											"type" : "checkbox",
											"defaultValue" : true,
											"unid" : "validateOnSkip-Un1id1"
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
											"name" : "maxTime",
											"label": "Limit Record Time (seconds)",
											"type" : "inputNum",
											"defaultValue" : 30,
											"unid" : "maxRecordTime-Un1id1"
										},{
											"name" : "tooltip",
											"label": "Tooltip",
											"type" : "input",
											"defaultValue" : "",
											"unid" : "tooltip-Un1id5"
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
											"name" : "autoTake",
											"label": "Take Screenshot automatically",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "autoTake-Un1id3"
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
										"type" : "icon",
										"label" : "Icon Mechanism",
										"configDef": [{
											"name" : "required",
											"label": "Required",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "required-Un1id3"
										},{
											"name" : "tooltip",
											"label": "Tooltip",
											"type" : "input",
											"defaultValue" : null,
											"unid" : "tooltip-Un1id3"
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
											"name" : "ratingIcon",
											"label": "Rating Icon",
											"type" : "input",
											"defaultValue" : 'start',
											"unid" : "ratingIcon-Un1id5"
										},{
											"name" : "maxRating",
											"label": "Max Rating",
											"type" : "inputNum",
											"defaultValue" : 5,
											"unid" : "maxRating-Un1id5"
										},{
											"name" : "tooltip",
											"label": "Tooltip",
											"type" : "input",
											"defaultValue" : "",
											"unid" : "tooltip-Un1id5"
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
											"name" : "ownAllowed",
											"label": "Allow Custom Items",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "ownAllowed-Un1id2"
										},{
											"name" : "ownLabel",
											"label": "Custom Item Label",
											"type" : "checkbox",
											"defaultValue" : 'Other:',
											"unid" : "ownLabel-Un1id2"
										},{
											"name" : "multiple",
											"label": "Multi Selection",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "multiple-Un1id2"
										},{
											"name" : "breakAfterOption",
											"label": "Break After Option",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "breakAfterOption-Un1id2"
										},
										{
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
									}
									/*,
									{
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
									}*/
          ]

        }

				return ElementEndpoint;
			}]);
})();
