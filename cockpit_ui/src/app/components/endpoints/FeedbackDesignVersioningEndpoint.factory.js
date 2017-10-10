  (function() {
	"use strict";

	angular.module('cockpit').factory( 'FeedbackDesignVersioningEndpoint', [ 'PouchService' ,function(PouchService) {
        var db = PouchService.db('feedbackdesignversioning');

        function save(FeedbackDesignVersioning, _cbSuccess, _cbError){
          FeedbackDesignVersioning._id = FeedbackDesignVersioning.unid;
          db.get(FeedbackDesignVersioning.unid).then(function(doc){
            doc.name = FeedbackDesignVersioning.name;
            return db.put(doc);
          }).catch(function(err){
            if ( err.name === 'not_found'){
              delete FeedbackDesignVersioning.$$hashKey
              return db.put(FeedbackDesignVersioning);
            } else {
              throw err;
            }
          });
        };

        function remove(FeedbackDesignVersioningUnid, _cbSuccess, _cbError){
          db.get(FeedbackDesignVersioningUnid).then(function(doc){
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

        var FeedbackDesignVersioningEndpoint = {};

        FeedbackDesignVersioningEndpoint.save = save;
        FeedbackDesignVersioningEndpoint.remove = remove;
        FeedbackDesignVersioningEndpoint.get = get;

				return FeedbackDesignVersioningEndpoint;

			}]);
})();
