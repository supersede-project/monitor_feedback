  (function() {
	"use strict";

	angular.module('cockpit').factory( 'FormDesignVersioningEndpoint', ['PouchService', function(PouchService) {
        var db = PouchService.db('formdesignversioning');

        function save(FormDesignVersioning, _cbSuccess, _cbError){
          FormDesignVersioning._id = FormDesignVersioning.unid;
          db.get(FormDesignVersioning.unid).then(function(doc){
            doc.name = FormDesignVersioning.name;
            return db.put(doc);
          }).catch(function(err){
            if ( err.name === 'not_found'){
              delete FormDesignVersioning.$$hashKey
              return db.put(FormDesignVersioning);
            } else {
              throw err;
            }
          });
        };

        function remove(FormDesignVersioningUnid){
          return db.get(FormDesignVersioningUnid).then(function(doc){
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
              }).catch(_cbError);
            }
          }
          return db.allDocs({include_docs: true}).then(function(all){
            _cbSuccess(PouchService.unwrapDocs(all));
          }).catch(_cbError);
        };


        var FormDesignVersioningEndpoint = {};

        FormDesignVersioningEndpoint.save = save;
        FormDesignVersioningEndpoint.remove = remove;
        FormDesignVersioningEndpoint.get = get;

				return FormDesignVersioningEndpoint;

			}]);
})();
