(function() {
	"use strict";

	angular.module('cockpit').factory(
			'cpDefinitionMapper',
			[ function DefinitionMapper(){
				var vm = this;
				
				function extractGeneralConfig(json) {
					let gc = {
						id: json.form.unid,
						name: json.form.name,
						parameters: []
					};
					
					for( let propt in json.form.general){
						let key = '';
						switch(propt){
							case 'submit-text': key = 'submitText';
								break;
							case 'font': key = 'labelFont';
								break;
							case 'color': key = 'mainColor';
								break;
							case 'font-size': key = 'labelFontSize';
								break;
							case 'title': key = 'dialogTitle';
								break;
							default: 
								key = null;
						}
						if ( key != null ) {
							gc.parameters.push(createGcEntry(json.form.unid + propt, key, json.form.general[propt]));
						}
					}
					gc.parameters.push(createGcEntry(json.form.unid + 'labelFontColor', 'labelFontColor', 'rgb(28, 65, 111)'));
					
					return gc;
					
					function createGcEntry(id, key, value){
						return {
							id : id,
							key: key,
							value: value,
							language : 'de'
						}
					};
				};
				
				function mapFormControls(json, config){
					var order = 1;
					json.form.elements.forEach(function(el){
						config.mechanisms.push(mapControl(el, order++));
					});
					
					
					return config;
					
					function mapControl(conf, order){
						let control = {
							id: conf.unid,
							type: mapType(conf.type),
							active: true,
							order: order,
							canBeActivated: false,
							parameters: []
						};
						
						conf.config.forEach(function(el){
							control.parameters.push({
								key: el.name,
								value: el.value
							});
						});
						
						control.parameters.push({
							key: 'title',
							value: conf.title
						});
						
						if ( control.type === 'SCREENSHOT_TYPE' ){
							control.parameters.push({
								"key": "defaultPicture",
								"value": "lastScreenshot",
								"defaultValue": "noImage",
								"editableByUser": true
							  });
						} else if ( control.type === '' ) {
							control.parameters.push({
								"key": "defaultRating",
								"value": 3,
								"defaultValue": 0,
								"editableByUser": true
							  });
						}
						return control;
					};
					
					function mapToAmbiguousType(value){
						if ( typeof value === 'boolean'){
							return value ? 1 : 0;
						}
						return value;
					}
					
					function mapType(origin){
						switch(origin){
							case 'text': return 'TEXT_TYPE';
							case 'attachment': return 'ATTACHMENT_TYPE';
							case 'audio': return 'AUDIO_TYPE';
							case 'screenshot': return 'SCREENSHOT_TYPE';
							case 'rating': return 'RATING_TYPE';
							case 'category': return 'CATEGORY_TYPE';
							case 'select': return 'CATEGORY_TYPE';
							default: return 'TEXT_TYPE';
						}
					};
				};
				
				function mapGeneralFormConfig(json, config) {
					let gc = {
						parameters: []
					};
					
					if ( json.reward.type === 'gamified-affordance-balloons' ) {
						var counter = 0;
						for ( key in json.reward.config) {
							gc.parameters.push({
								id: counter++,
								key: key,
								value : json.reward.config[key].value
							});
							
						}
					}
					config.generalConfiguration = gc;
					return config;
				};
				
				function mapGamifiedFlowConfig( json) {
					let flowConfig = {
						id : json.form.unid + 'flowConf',
						type: 'GAMIFIED_FLOW',
						parameters: []
					};
					
					let affordance = mapFlowPart(json.control);
					let reward = mapFlowPart(json.reward);
					if ( json.reward.type === "gamified-reward-badge"){
						console.log(reward.config.badges);
						reward.config.badges = reward.config.badges.map( function (b) {
							return {
								id : b.id.value,
								imageUrl: b.imageUrl.value,
								points: b.points.value,
								text: b.text.value
							};
						})
						console.log(reward.config.badges);
					}

					var counter = 0;
					
					json.triggers.map(mapFlowPart).forEach(function(trigger){
						flowConfig.parameters.push({
							id: json.unid + 'flow' + counter++,
							trigger: trigger,
							affordance: affordance,
							reward: reward
						});
					});;
					
					
					
					return flowConfig;
					
					function mapFlowPart(def){
						let part = {
							name: def.type,
							config: {}
						};
						for ( let key in def.config){
							part.config[key] = def.config[key].value;
						}
						return part;
					}
				};
				
				function map(json) {
					let result = {
						id : json.appid,
						name: json.name,
						state : 1,
						configurations : []
					};
					
					result.generalConfiguration = extractGeneralConfig(json);
					
					let config = {
						id : json.form.unid,
						type: 'PUSH',
						mechanisms: []
					};
			
					config = mapFormControls(json, config);
					config = mapGeneralFormConfig(json, config);
					
					
					let flowConfig = mapGamifiedFlowConfig(json);
					if ( json.control.type === 'gamified-affordance-balloons'){
						config.type = 'ELEMENT_SPECIFIC_PUSH'
						if ( json.control.type === 'gamified-affordance-balloons'){
							config.type = 'ELEMENT_SPECIFIC_PUSH'
							for ( let key in json.control.config){
								// those devs are a hilarious mess
								config.generalConfiguration.parameters.push({
									id : key + "id",
									key: key,
									value: json.control.config[key].value,
									language : 'de'
								});
							}
						}
					}
					result.configurations.push(config);
					
					result.configurations.push(flowConfig);
					
					return result;
				}
				
				vm.map = map;
				
				return vm;
			} ]);

})();
