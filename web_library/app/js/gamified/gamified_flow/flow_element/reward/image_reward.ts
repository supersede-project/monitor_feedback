import {BaseReward} from "./base_reward";
import {GamifiedFeedback} from "../../../gamified_feedback";

export class ImageReward extends BaseReward {

    constructor(gamifiedFeedback: GamifiedFeedback, flowId: String, flowElementConfig: any) {
        super(gamifiedFeedback, flowId, flowElementConfig);
    }

    configureReward() {
        if (this.getFlowElementConfig().imageUrl == undefined) {
            console.error("gamified-flow image reward data is not defined.")
        }
    }
    show() {
        $('.gamified-image-reward').append("<img src=" + this.getFlowElementConfig().imageUrl + " />");
    }
}
