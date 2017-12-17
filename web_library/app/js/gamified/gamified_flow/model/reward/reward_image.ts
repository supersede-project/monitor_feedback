/**
 * Created by rb25 on 04.04.2017.
 */
import {Reward} from "./reward_base";
import {apiEndpointRepository} from "../../../../config";
/**
 * Created by rb25 on 04.04.2017.
 */
export class RewardImage extends Reward {

    rewardElement:any;
    imageUrl:any;


    configureImageReward() {
        let myVar = this;
        let propertyKey = "gamified-image-reward";
        if(this.gamifiedFeedback.isPropertyActive(propertyKey)) {
            this.imageUrl = this.gamifiedFeedback.getPropertyParameterValue(propertyKey);
            let dialogElement = $('#'+this.gamifiedFeedback.feedbackApp.dialogView.dialogId);
            this.rewardElement = $('.gamified-image-reward');


            /*if(rewardElement !== undefined) {

                let url = apiEndpointRepository + 'feedback_repository/' + this.gamifiedFeedback.feedbackApp.dialogView.dialogContext.lang + '/applications/' + this.gamifiedFeedback.feedbackApp.applicationId + '/feedbacks/';

                $(document).ajaxSuccess(function (event, xhr, settings) {
                    if(settings.url == url) {
                        rewardElement.append("<img src=" + imageURL + " />");
                    }
                });

                /*dialogElement.find('button.submit-feedback').on("click",function() {
                    myVar.appendImageReward(rewardElement, imageURL);
                });
            }*/

        }
    }


    onSubmitcomplete() {
        if(this.gamifiedFeedback.isPropertyActive("gamified-image-reward")) {
            this.rewardElement.append("<img src=" + this.imageUrl + " />");
        }

    }

/*    appendImageReward(rewardElement: any, imageURL: any) {
        let myVar = this;

        let url = apiEndpointRepository + 'feedback_repository/' + this.gamifiedFeedback.feedbackApp.dialogView.dialogContext.lang + '/applications/' + this.gamifiedFeedback.feedbackApp.applicationId + '/feedbacks/';

        rewardElement.ajaxSuccess(function (event, xhr, settings) {
            if(settings.url === url) {
                rewardElement.append("<img src=" + imageURL + " />");
            }
        });

        if ($('.server-response').hasClass("success")) {
            rewardElement.append("<img src=" + imageURL + " />");
        }
        else if(!$('.server-response').hasClass("error")) {
             setTimeout(function() {
                 myVar.appendImageReward(rewardElement, imageURL);
                 }, 100);
         }
    }*/
}
