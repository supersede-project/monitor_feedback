import {GamifiedFeedback} from "../gamified_feedback";
/**
 * Created by rb25 on 04.04.2017.
 */
export abstract class BaseFlowElement {

    private flowElementConfig: any;
    private gamifiedFlowId: number;
    private eventlistenerId: string;
    private gamifiedFeedback: GamifiedFeedback;

    constructor(gamifiedFeedback: GamifiedFeedback, id: number, flowElementConfig: any) {
        this.gamifiedFeedback = gamifiedFeedback;
        this.gamifiedFlowId = id;
        this.flowElementConfig = flowElementConfig;
    }

    protected getFlowElementConfig() {
        return this.flowElementConfig;
    }

    protected getGamifiedFlowId(): number {
        return this.gamifiedFlowId
    }

    protected getEventListenerId() {
        return this.eventlistenerId;
    }

    protected setEvenListenerId(listener: string) {
        this.eventlistenerId = listener + "_" + this.gamifiedFlowId
    }

    protected getGamifiedFeedback(): GamifiedFeedback {
        return this.gamifiedFeedback;
    }
}
