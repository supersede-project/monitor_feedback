import {GamifiedFeedback} from "../gamified_feedback";
/**
 * Created by rb25 on 04.04.2017.
 */
export abstract class BaseFlowElement {

    private id: number;
    private gamifiedFeedback: GamifiedFeedback;

    constructor(gamifiedFeedback: GamifiedFeedback, id: number) {
        this.gamifiedFeedback = gamifiedFeedback;
        this.id = id;
    }

    getFlowId(): number {
        return this.id
    }

    getGamifiedFeedback(): GamifiedFeedback {
        return this.gamifiedFeedback;
    }
}
