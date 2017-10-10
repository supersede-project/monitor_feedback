(function() {
	"use strict";

	angular.module('cockpit')
	.factory( 'ShadowArray',function() {
						function ShadowArray(){
              this.value = [];
							this.copyValue = function(){
								return this.value.slice();
							};
              this.switchDown = function (idx){
  							if ( idx >= this.value.length -1) return; // cant sort down if its at the bottom
  							var temp = this.value[idx+1];
  							this.value[idx+1] = this.value[idx];
  							this.value[idx] = temp;
  						};
              this.switchUp= function (idx){
  							if ( idx < 1 ) return; // cant sort up if its at the top
  							var temp = this.value[idx-1];
  							this.value[idx-1] = this.value[idx];
  							this.value[idx] = temp;
  						};
              this.replace= function (element){
  							this.value.splice(this.value.findIndex(function(e){ return e.unid === element.unid}), 1, element);
  						};
							this.remove= function (element){
								this.value.splice(this.value.findIndex(function(e){ return e.unid === element.unid}), 1);
							};
            }
            return ShadowArray;
					});
})();
