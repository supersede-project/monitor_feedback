/**
 * Created by rb25 on 04.04.2017.
 */
import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseFlowElement} from "../base_flow_element";

export abstract class BaseFeedbackForm extends BaseFlowElement {

    private rewardListener: string = "reward_";

    constructor(gamifiedFeedback: GamifiedFeedback, id: number, flowElementConfig: any) {
        super(gamifiedFeedback, id, flowElementConfig);
        this.setEvenListenerId(this.rewardListener);
    }

    abstract configureFeedbackForm();

    triggerReward(event ?: Event) {
        console.info("trigger reward");
        let customEvent = new CustomEvent(this.getEventListenerId(), {
            'detail': event
        });
        document.body.dispatchEvent(customEvent);
    }
}
