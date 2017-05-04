import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseFlowElement} from "../base_flow_element";

export abstract class BaseReward extends BaseFlowElement {

    private rewardListener: string = "reward_";

    constructor(gamifiedFeedback: GamifiedFeedback, id: number, flowConfig: any) {
        super(gamifiedFeedback, id, flowConfig);
        this.setEvenListenerId(this.rewardListener);
        gamifiedFeedback.getFeedbackApp().dialogView.addSubmitCallback(this);
    }

    abstract onSubmitcomplete();

    abstract configureReward();

    abstract addFeedbackFormListener();

    abstract executeReward(event ?: Event);
}
