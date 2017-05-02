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
        //let affordance = $("#affordance_" + this.id);
        //affordance.trigger("affordance_" + this.id);
        console.log("trigger affordance");

        let myEvent = new CustomEvent("myEventName");
        document.body.dispatchEvent(myEvent);
    }
}
