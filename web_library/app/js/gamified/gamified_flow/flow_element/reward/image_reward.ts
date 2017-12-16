import {BaseReward} from "./base_reward";
import {GamifiedFeedback} from "../../../gamified_feedback";

export class ImageReward extends BaseReward {

    constructor(gamifiedFeedback: GamifiedFeedback, id: number, flowElementConfig: any) {
        super(gamifiedFeedback, id, flowElementConfig);
        this.configureReward();
        this.addFeedbackFormListener()
    }

    configureReward() {
        if (this.getFlowElementConfig().imageUrl == undefined) {
            console.error("gamified-flow image reward data is not defined.")
        }
    }

    addFeedbackFormListener() {
        document.body.addEventListener(this.getEventListenerId(), this.executeReward, false);
    }


    // TODO ersetzen mit event kanone
    onSubmitcomplete() {
        this.executeReward();
    }

    executeReward() {
        $('.gamified-image-reward').append("<img src=" + this.getFlowElementConfig().imageUrl + " />");
    }
}
