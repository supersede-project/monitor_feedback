import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseFlowElement} from "../base_flow_element";

/**
 * Created by rb25 on 04.04.2017.
 */
export abstract class BaseTrigger extends BaseFlowElement {

    constructor(gamifiedFeedback: GamifiedFeedback, id: number) {
        super(gamifiedFeedback, id);
    }

    public triggerAffordance() {
        console.info("trigger affordance");
        let event = new CustomEvent("affordance_" + this.getFlowId());
        document.body.dispatchEvent(event);
    }

    abstract configureTrigger();
}
