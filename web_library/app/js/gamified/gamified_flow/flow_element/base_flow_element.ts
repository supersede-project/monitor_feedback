import {GamifiedFeedback} from "../../gamified_feedback";
import {GamifiedFlow} from "../gamified_flow";
/**
 * Created by rb25 on 04.04.2017.
 */
export abstract class BaseFlowElement {

    private flowElementConfig: any;
    private gamifiedFlowId: String;
    private eventlistenerId: string;
    private gamifiedFeedback: GamifiedFeedback;

    constructor(gamifiedFeedback: GamifiedFeedback, flowId: String, flowElementConfig: any) {
        this.gamifiedFeedback = gamifiedFeedback;
        this.gamifiedFlowId = flowId;
        this.flowElementConfig = flowElementConfig;
    }

    protected getFlowElementConfig(): any {
        return this.flowElementConfig;
    }

    protected getGamifiedFlowId(): String {
        return this.gamifiedFlowId
    }

    protected getGamifiedFeedback(): GamifiedFeedback {
        return this.gamifiedFeedback;
    }

    protected getFlow(): GamifiedFlow {
        return this.getGamifiedFeedback().getFlow(this.getGamifiedFlowId());
    }
}
