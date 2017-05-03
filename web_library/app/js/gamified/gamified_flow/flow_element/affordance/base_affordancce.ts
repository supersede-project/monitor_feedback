/**
 * Created by rb25 on 04.04.2017.
 */
import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseFlowElement} from "../base_flow_element";
/**
 * Created by rb25 on 04.04.2017.
 */
export abstract class BaseAffordance extends BaseFlowElement {

    private eventlistenerId = "affordance_";

    constructor(gamifiedFeedback: GamifiedFeedback, id: number) {
        super(gamifiedFeedback, id);
        this.eventlistenerId += id;
    }

    protected getEventListenerId() {
        return this.eventlistenerId;
    }

    abstract addTriggerListener();

    abstract executeAffordance(event ?: Event);
}
