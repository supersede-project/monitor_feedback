import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseFlowElement} from "../base_flow_element";

export abstract class BaseReward extends BaseFlowElement {

    constructor(gamifiedFeedback: GamifiedFeedback, flowId: String, flowElementConfig: any) {
        super(gamifiedFeedback, flowId, flowElementConfig);
        this.configureReward();
    }

    public onSubmitcomplete():void {
        this.show();   
    };

    abstract configureReward();

    abstract show();
}
