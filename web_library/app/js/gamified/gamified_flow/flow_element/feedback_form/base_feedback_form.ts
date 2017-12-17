/**
 * Created by rb25 on 04.04.2017.
 */
import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseFlowElement} from "../base_flow_element";

export abstract class BaseFeedbackForm extends BaseFlowElement {

    private rewardListener: string = "reward_";

    constructor(gamifiedFeedback: GamifiedFeedback, flowId: String, flowElementConfig: any) {
        super(gamifiedFeedback, flowId, flowElementConfig);
        this.configureFeedbackForm();
    }

    abstract configureFeedbackForm();

    abstract show();

    triggerReward(): void {
        this.getFlow().reward.show();
    }
}
