import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseFlowElement} from "../base_flow_element";
import {GamifiedFlow} from "../../gamified_flow";

/**
 * Created by rb25 on 04.04.2017.
 */
export abstract class BaseTrigger extends BaseFlowElement {

    constructor(gamifiedFeedback: GamifiedFeedback, flowId: String, flowElementConfig: any) {
        super(gamifiedFeedback, flowId, flowElementConfig);
        this.configureTrigger();
    }

    abstract configureTrigger();

    abstract init();

    public triggerFlow() {
        this.getFlow().triggerFlow();
    }
}
