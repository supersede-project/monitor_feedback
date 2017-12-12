  (function() {
	"use strict";

	angular.module('cockpit').factory( 'FeedbackDesignEndpoint', [ 'PouchService' ,function(PouchService) {
        var db = PouchService.db('feedbackdesign');

        function save(FeedbackDesign, _cbSuccess, _cbError){
          FeedbackDesign._id = FeedbackDesign.unid;
          db.get(FeedbackDesign.unid).then(function(doc){
            //update the doc with the new values
            doc.name = FeedbackDesign.name;
            doc.triggers = FeedbackDesign.triggers;
            doc.control = FeedbackDesign.control;
            doc.form = FeedbackDesign.form;
            doc.formVersioningId = FeedbackDesign.formVersioningId;
            doc.reward = FeedbackDesign.reward;
            //save doc
            return db.put(doc);
          }).catch(function(err){
            if ( err.name === 'not_found'){
              // delete angular properties, we DONT want them in the db
              delete FeedbackDesign.$$hashKey
              // save the doc
              return db.put(FeedbackDesign);
            } else {
              throw err;
            }
          });
        };

        function remove(FeedbackDesignUnid, _cbSuccess, _cbError){
          db.get(FeedbackDesignUnid).then(function(doc){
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

        var FeedbackDesignEndpoint = {};

        FeedbackDesignEndpoint.save = save;
        FeedbackDesignEndpoint.remove = remove;
        FeedbackDesignEndpoint.get = get;

				return FeedbackDesignEndpoint;

			}]);
})();
