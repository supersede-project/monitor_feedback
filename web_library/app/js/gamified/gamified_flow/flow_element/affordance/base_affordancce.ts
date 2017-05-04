/**
 * Created by rb25 on 04.04.2017.
 */
import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseFlowElement} from "../base_flow_element";
/**
 * Created by rb25 on 04.04.2017.
 */
export abstract class BaseAffordance extends BaseFlowElement {

    private affordanceListener: string = "affordance_";

    constructor(gamifiedFeedback: GamifiedFeedback, id: number, flowConfig: any) {
        super(gamifiedFeedback, id, flowConfig);
        this.setEvenListenerId(this.affordanceListener);
    }

    abstract configureAffordance();

    abstract addTriggerListener();

    abstract executeAffordance(event ?: Event);
}
