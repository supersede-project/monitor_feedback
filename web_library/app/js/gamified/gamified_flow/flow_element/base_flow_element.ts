import {GamifiedFeedback} from "../gamified_feedback";
/**
 * Created by rb25 on 04.04.2017.
 */
export abstract class BaseFlowElement {

    id: number;
    gamifiedFeedback: GamifiedFeedback;

    constructor(gamifiedFeedback: GamifiedFeedback, id: number) {
        this.gamifiedFeedback = gamifiedFeedback;
        this.id = id;
    }
}
