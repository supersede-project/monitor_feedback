/**
 * Created by rb25 on 04.04.2017.
 */
import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseFlowElement} from "../base_flow_element";
/**
 * Created by rb25 on 04.04.2017.
 */
export abstract class BaseFeedbackForm extends BaseFlowElement {

    constructor(gamifiedFeedback: GamifiedFeedback, id: number) {
        super(gamifiedFeedback, id);
    }

    triggerReward() {
        var reward = $("#reward" + this.getFlowId());
        reward.trigger("reward_" + this.getFlowId());
    }
}
