  (function() {
	"use strict";

	angular.module('cockpit').factory( 'ApplicationEndpoint', [ 'PouchService' ,function(PouchService) {
        var db = PouchService.db('applications');

        function save(Application, _cbSuccess, _cbError){
          Application._id = Application.unid;
          db.get(Application.unid).then(function(doc){
            doc.name = Application.name;
            return db.put(doc);
          }).catch(function(err){
            if ( err.name === 'not_found'){
              delete Application.$$hashKey
              return db.put(Application);
            } else {
              throw err;
            }
          });
        };

        function remove(ApplicationUnid, _cbSuccess, _cbError){
          db.get(ApplicationUnid).then(function(doc){
            return db.remove(doc);
          }).catch(function(err){
            console.log("error in remove");
            console.log(err);
          })

        };

        function get( options, _cbSuccess, _cbError){
          if ( options ){
            if ( options.unid){
              return db.get(options.unid).then(function(doc){
                return _cbSuccess ? _cbSuccess(doc) : doc;
              }).catch(_cbError ? _cbError : function(err){
                console.log(err);
              });
            }
          }
          return db.allDocs({include_docs: true}).then(function(all){
            _cbSuccess(PouchService.unwrapDocs(all));
          }).catch(_cbError);
        };

        var ApplicationEndpoint = {};

        ApplicationEndpoint.save = save;
        ApplicationEndpoint.remove = remove;
        ApplicationEndpoint.get = get;

				return ApplicationEndpoint;

			}]);
})();
