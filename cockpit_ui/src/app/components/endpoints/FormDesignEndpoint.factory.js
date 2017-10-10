  (function() {
	"use strict";

	angular.module('cockpit').factory( 'FormDesignEndpoint', [ 'PouchService' ,function(PouchService) {
        var db = PouchService.db('formdesign');

        function save(ElementDesign, _cbSuccess, _cbError){
          ElementDesign._id = ElementDesign.unid;
          db.get(ElementDesign.unid).then(function(doc){
            //update the doc with the new values
            doc.name = ElementDesign.name;
            doc.general = ElementDesign.general;
            doc.elements = ElementDesign.elements;
            //save doc
            return db.put(doc);
          }).catch(function(err){
            if ( err.name === 'not_found'){
              // delete angular properties, we DONT want them in the db
              delete ElementDesign.$$hashKey
              // save the doc
              return db.put(ElementDesign);
            } else {
              throw err;
            }
          });
        };

        function remove(ElementDesignUnid, _cbSuccess, _cbError){
          db.get(ElementDesignUnid).then(function(doc){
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
                _cbSuccess(doc)
              }).catch(_cbError);
            } else if ( options.versioningId){
              return db.allDocs({include_docs: true}).then(function(all){
                if ( _cbSuccess){
                  _cbSuccess(PouchService.unwrapDocs(all).filter(function(doc){ return doc.versioningId === options.versioningId}));
                } else {
                  return PouchService.unwrapDocs(all).filter(function(doc){ return doc.versioningId === options.versioningId})
                }
              }).catch(_cbError);
            }
          }
          return db.allDocs({include_docs: true}).then(function(all){
              if ( _cbSuccess){
                _cbSuccess(PouchService.unwrapDocs(all));
              } else {
                return PouchService.unwrapDocs(all);
              }
          }).catch(_cbError);
        };

        var FormDesignEndpoint = {};

        FormDesignEndpoint.save = save;
        FormDesignEndpoint.remove = remove;
        FormDesignEndpoint.get = get;

				return FormDesignEndpoint;

			}]);
})();
