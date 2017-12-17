/**
 * Created by rb25 on 04.04.2017.
 */
import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseFlowElement} from "../base_flow_element";
/**
 * Created by rb25 on 04.04.2017.
 */
export abstract class BaseAffordance extends BaseFlowElement {

    constructor(gamifiedFeedback: GamifiedFeedback, flowId: String, flowElementConfig: any) {
        super(gamifiedFeedback, flowId, flowElementConfig);
        this.configureAffordance();
    }

    abstract configureAffordance();

    abstract show();

    protected triggerForm():void {
        this.getFlow().feedbackForm.show();
    }

}
