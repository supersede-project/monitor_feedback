(function() {

	"use strict";

	angular.module('cockpit')
			.directive('cpRewardEditor',[ function() {

			    function RewardEditorController(UUID, RewardDefinitionEndpoint) {
						var vm = this;

						vm.definitions = RewardDefinitionEndpoint.data;
						vm.currType = null;
						vm.changeType = function(def){
							vm.binding = {
								"type" : def.type,
								"config" : {}
							}
						};
						vm.getTypeConfig = function(def){
							if ( !def || !def.type) return [];
							var arr = vm.definitions.filter( function(tr){return tr.type === def.type});
							return arr.length > 0 ? arr[0].configDef : [];
						};

						return vm;
  			  };

			    var directive = {
			      restrict: 'E',
			      templateUrl: 'app/components/rewardEditor/rewardEditor.html',
			      scope: {
							binding: '='
			      },
			      controller: ['cpUUID', 'RewardDefinitionEndpoint', RewardEditorController],
			      controllerAs: 'vm',
			      bindToController: true
			    };

			    return directive;
			}]);
})();
