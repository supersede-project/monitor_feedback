import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseFlowElement} from "../base_flow_element";

/**
 * Created by rb25 on 04.04.2017.
 */
export abstract class BaseTrigger extends BaseFlowElement {

    private affordanceListener: string = "affordance_";

    constructor(gamifiedFeedback: GamifiedFeedback, id: number, flowElementConfig: any) {
        super(gamifiedFeedback, id, flowElementConfig);
        this.setEvenListenerId(this.affordanceListener);
    }

    abstract configureTrigger();

    public triggerAffordance(event ?: Event) {
        console.info("trigger affordance");
        let customEvent = new CustomEvent(this.getEventListenerId(), {
            'detail': event
        });
        document.body.dispatchEvent(customEvent);
    }
}
