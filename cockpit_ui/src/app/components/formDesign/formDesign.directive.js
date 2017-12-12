(function() {

	"use strict";

	angular.module('cockpit')
			.directive('cpFormDesigner',[ function() {

			    function FormDesignerController($scope, DropService, ElementService, UUID, ShadowArray) {
						// Privates
						// shadow list of Elemens to reduce UI updates
						var elementsShadow = new ShadowArray();
						// shadow copy of initial configElement state
						var configShadow = null;
						// Init ctrl - represents a <FormDesign>
						var vm = this;

						// enable droppable observation
						DropService.subscribe(function(ev, data, dropTargetId){
							$scope.$apply(function(){
								initElement(data,dropTargetId);
								updateElementDisplay();
							});
						});

						//Model variables!
						vm.title = vm.data.general.title || "New Form";

						if ( vm.data && vm.data.elements){
							vm.data.elements.forEach(function( el){
								elementsShadow.value.push(el);
							});
						}

						vm.showDrop = true;
						vm.configElement = null;

						//remove element
						vm.remove = function(unid){
							elementsShadow.remove({unid:unid});
							updateElementDisplay();
						};

						vm.getStyleSettings = function(){
							 return {
								 "font-family": vm.data.general.font,
								 "font-size" : vm.data.general['font-size'] + "px",
								 "color" : vm.data.general.color  + " !important"
							 }
						};

						vm.openConfig = function(element){
							if ( configShadow != null){
								//TODO: config is already open -> What should we do? Currently edited element is saved and the new opened
							}
							configShadow = angular.merge({}, element);
							vm.configElement = element;
						};

						vm.saveConfig = function(){
							// we edited the original element so just close
							closeConfig();
						};

						vm.cancelConfig = function(){
							// replace the edited element with the saved copy of initial state
								elementsShadow.replace(configShadow);
								closeConfig();
								// update display to old state after replace
								updateElementDisplay();
						};

						vm.sort = function(index, dir){
							switch(dir){
								case 'up':
									elementsShadow.switchUp(index);
									break;
								case 'down':
									elementsShadow.switchDown(index);
									break;
							}
							updateElementDisplay();
						};


						return vm;

						// PRIVATE METHODS

						function closeConfig(){
							$scope.$apply(function(){
								vm.configElement = null;
								configShadow = null;
							});
						};

						function initElement(data, dropTargetId){
							if ( data !== null && data !== undefined){
								elementsShadow.value[dropTargetId == "foot" ? "push" : "unshift"](ElementService.initElement(data))
							}
						};

						function updateElementDisplay(){
							vm.data.elements = elementsShadow.copyValue();
						};

  			  };

			    var directive = {
			      restrict: 'E',
			      templateUrl: 'app/components/formDesign/formDesign.html',
			      scope: {
							preview: '=',
							data: '='
			      },
			      controller: ['$scope', 'DropService','ElementService', 'cpUUID', 'ShadowArray', FormDesignerController],
			      controllerAs: 'form',
			      bindToController: true
			    };

			    return directive;
			}]);
})();
