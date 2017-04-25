/**
 * Created by rb25 on 04.04.2017.
 */
import {BaseReward} from "./base_reward";
/**
 * Created by rb25 on 04.04.2017.
 */
export class RewardImage extends BaseReward {

    rewardElement: any;
    imageUrl: any;

    configureImageReward() {
        let myVar = this;
        let propertyKey = "gamified-image-reward";
        if (this.gamifiedFeedback.isPropertyActive(propertyKey)) {
            this.imageUrl = this.gamifiedFeedback.getPropertyParameterValue(propertyKey);
            let dialogElement = $('#' + this.gamifiedFeedback.feedbackApp.dialogView.dialogId);
            this.rewardElement = $('.gamified-image-reward');
        }
    }


    onSubmitcomplete() {
        if (this.gamifiedFeedback.isPropertyActive("gamified-image-reward")) {
            this.rewardElement.append("<img src=" + this.imageUrl + " />");
        }

    }
}
