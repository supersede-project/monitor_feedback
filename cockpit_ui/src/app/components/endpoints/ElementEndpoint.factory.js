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
											"name" : "maxLengthVisible",
											"label": "Maximum Characters Visible",
											"type" : "inputNum",
											"defaultValue" : 200,
											"unid" : "maxChars-Un1id1"
										},{
											"name" : "maxLengthStrict",
											"label": "Maximum Characters Strict",
											"type" : "inputNum",
											"defaultValue" : 200,
											"unid" : "maxChars-Un1id1"
										},{
											"name" : "pointsWorth",
											"label": "Points worth if filled",
											"type" : "inputNum",
											"defaultValue" : 0,
											"unid" : "maxChars-Un1id1"
										},{
											"name" : "hint",
											"label": "Hint",
											"type" : "input",
											"defaultValue" : "",
											"unid" : "hint-Un1id1"
										},{
											"name" : "clearInput",
											"label": "Clear Input",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "clearInput-Un1id1"
										},{
											"name" : "label",
											"label": "Label",
											"type" : "input",
											"defaultValue" : "",
											"unid" : "label-Un1id1"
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
											"name" : "boxWidth",
											"label": "Box Width",
											"type" : "input",
											"defaultValue" : "100%",
											"unid" : "boxWidth-Un1id1"
										},{
											"name" : "boxPaddingLeft",
											"label": "Box Padding Left",
											"type" : "input",
											"defaultValue" : "0px",
											"unid" : "boxPaddingLeft-Un1id1"
										},{
											"name" : "boxPaddingRight",
											"label": "Box Padding Right",
											"type" : "input",
											"defaultValue" : "20px",
											"unid" : "boxPaddingRight-Un1id1"
										},{
											"name" : "validateEmail",
											"label": "Validate Email",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "validateEmail-Un1id1"
										}]
									},{
										"type" : "attachment",
										"label" : "Attachment Mechanism",
										"configDef": [{
											"name" : "title",
											"label": "Title",
											"type" : "input",
											"defaultValue" : "",
											"unid" : "title-Un1id6"
										},{
											"name" : "pointsWorth",
											"label": "Points worth if filled",
											"type" : "inputNum",
											"defaultValue" : 0,
											"unid" : "maxChars-Un1id1"
										},{
											"name" : "boxWidth",
											"label": "Box Width",
											"type" : "input",
											"defaultValue" : "100%",
											"unid" : "boxWidth-Un1id1"
										},{
											"name" : "boxPaddingLeft",
											"label": "Box Padding Left",
											"type" : "input",
											"defaultValue" : "0px",
											"unid" : "boxPaddingLeft-Un1id1"
										},{
											"name" : "boxPaddingRight",
											"label": "Box Padding Right",
											"type" : "input",
											"defaultValue" : "20px",
											"unid" : "boxPaddingRight-Un1id1"
										}]
									},{
										"type" : "audio",
										"label" : "Audio Mechanism",
										"configDef": [{
											"name" : "maxTime",
											"label": "Max Time (Seconds)",
											"type" : "inputNum",
											"defaultValue" : 15,
											"unid" : "maxTime123-Un1id6"
										},{
											"name" : "title",
											"label": "Title",
											"type" : "input",
											"defaultValue" : "",
											"unid" : "title125-Un1id6"
										},{
											"name" : "pointsWorth",
											"label": "Points worth if filled",
											"type" : "inputNum",
											"defaultValue" : 0,
											"unid" : "maxCharsrth-Un1id1"
										},{
											"name" : "boxWidth",
											"label": "Box Width",
											"type" : "input",
											"defaultValue" : "100%",
											"unid" : "boxWidth85679-Un1id1"
										},{
											"name" : "boxPaddingLeft",
											"label": "Box Padding Left",
											"type" : "input",
											"defaultValue" : "0px",
											"unid" : "boxPaddingLeft67890-Un1id1"
										},{
											"name" : "boxPaddingRight",
											"label": "Box Padding Right",
											"type" : "input",
											"defaultValue" : "20px",
											"unid" : "boxPaddingRight34563456-Un1id1"
										}]
									},{
										"type" : "screenshot",
										"label" : "Screenshot Mechanism",
										"configDef": [{
											"name" : "mandatory",
											"label": "Mandatory",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "mandatory123-Un1id3"
										},{
											"name" : "mandatoryReminder",
											"label": "Mandatory Reminder",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "mandatoryReminder123-Un1id3"
										},{
											"name" : "title",
											"label": "Title",
											"type" : "input",
											"defaultValue" : "",
											"unid" : "title125-Un1id6"
										},{
											"name" : "pointsWorth",
											"label": "Points worth if filled",
											"type" : "inputNum",
											"defaultValue" : 0,
											"unid" : "maxCharsrth-Un1id1"
										},{
											"name" : "boxWidth",
											"label": "Box Width",
											"type" : "input",
											"defaultValue" : "100%",
											"unid" : "boxWidth85679-Un1id1"
										},{
											"name" : "boxPaddingLeft",
											"label": "Box Padding Left",
											"type" : "input",
											"defaultValue" : "0px",
											"unid" : "boxPaddingLeft67890-Un1id1"
										},{
											"name" : "boxPaddingRight",
											"label": "Box Padding Right",
											"type" : "input",
											"defaultValue" : "20px",
											"unid" : "boxPaddingRight34563456-Un1id1"
										}]
									},{
										"type" : "rating",
										"label" : "Rating Mechanism",
										"configDef": [{
											"name" : "mandatory",
											"label": "Mandatory",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "mandatory123-Un1id3"
										},{
											"name" : "mandatoryReminder",
											"label": "Mandatory Reminder",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "mandatoryReminder123-Un1id3"
										},{
											"name" : "title",
											"label": "Title",
											"type" : "input",
											"defaultValue" : "",
											"unid" : "title125-Un1id6"
										},{
											"name" : "pointsWorth",
											"label": "Points worth if filled",
											"type" : "inputNum",
											"defaultValue" : 0,
											"unid" : "maxCharsrth-Un1id1"
										},{
											"name" : "boxWidth",
											"label": "Box Width",
											"type" : "input",
											"defaultValue" : "100%",
											"unid" : "boxWidth85679-Un1id1"
										},{
											"name" : "boxPaddingLeft",
											"label": "Box Padding Left",
											"type" : "input",
											"defaultValue" : "0px",
											"unid" : "boxPaddingLeft67890-Un1id1"
										},{
											"name" : "boxPaddingRight",
											"label": "Box Padding Right",
											"type" : "input",
											"defaultValue" : "20px",
											"unid" : "boxPaddingRight34563456-Un1id1"
										}]
									},{
										"type" : "category",
										"label" : "Category Mechanism",
										"configDef": [{
											"name" : "mandatory",
											"label": "Mandatory",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "mandatory123-Un1id3"
										},{
											"name" : "mandatoryReminder",
											"label": "Mandatory Reminder",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "mandatoryReminder123-Un1id3"
										},{
											"name" : "title",
											"label": "Title",
											"type" : "input",
											"defaultValue" : "",
											"unid" : "title125-Un1id6"
										},{
											"name" : "pointsWorth",
											"label": "Points worth if filled",
											"type" : "inputNum",
											"defaultValue" : 0,
											"unid" : "maxCharsrth-Un1id1"
										},{
											"name" : "boxWidth",
											"label": "Box Width",
											"type" : "input",
											"defaultValue" : "100%",
											"unid" : "boxWidth85679-Un1id1"
										},{
											"name" : "boxPaddingLeft",
											"label": "Box Padding Left",
											"type" : "input",
											"defaultValue" : "0px",
											"unid" : "boxPaddingLeft67890-Un1id1"
										},{
											"name" : "boxPaddingRight",
											"label": "Box Padding Right",
											"type" : "input",
											"defaultValue" : "20px",
											"unid" : "boxPaddingRight34563456-Un1id1"
										},{
											"name" : "asDropdown",
											"label": "As Dropdown",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "asDropdown-Un1id2"
										},{
											"name" : "multiple",
											"label": "Multple",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "multiple-Un1id2"
										},{
											"name" : "breakAfterOption",
											"label": "Break after Option",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "breakAfterOption-Un1id2"
										},{
											"name" : "ownLabel",
											"label": "Own Label",
											"type" : "input",
											"defaultValue" : "",
											"unid" : "ownLabel-Un1id1"
										},{
											"name" : "ownAllowed",
											"label": "Own Allowed",
											"type" : "checkbox",
											"defaultValue" : false,
											"unid" : "ownAllowed-Un1id2"
										}]
									}
          ]

        }

				return ElementEndpoint;
			}]);
})();
