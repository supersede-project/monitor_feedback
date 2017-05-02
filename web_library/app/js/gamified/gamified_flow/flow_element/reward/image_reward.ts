import {BaseReward} from "./base_reward";
import {GamifiedFeedback} from "../../../gamified_feedback";

export class ImageReward extends BaseReward {

    rewardElement: any;
    imageUrl: any;

    constructor(gamifiedFeedback: GamifiedFeedback, propertyKey) {
        super(gamifiedFeedback, propertyKey);
    }

    configureImageReward() {
        this.imageUrl = this.gamifiedFeedback.getPropertyParameterValue(this.getPropertyKey());
        this.rewardElement = $('.gamified-image-reward');
    }

    onSubmitcomplete() {
        this.rewardElement.append("<img src=" + this.imageUrl + " />");
    }
}
