import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseFlowElement} from "../base_flow_element";

/**
 * Created by rb25 on 04.04.2017.
 */
export abstract class BaseTrigger extends BaseFlowElement {

    constructor(gamifiedFeedback: GamifiedFeedback, id: number) {
        super(gamifiedFeedback, id);
    }

    public triggerAffordance(event ?: Event) {
        console.info("trigger affordance");
        let customEvent = new CustomEvent("affordance_" + this.getFlowId(), {
            'detail': event
        });
        document.body.dispatchEvent(customEvent);
    }

    abstract configureTrigger();
}
