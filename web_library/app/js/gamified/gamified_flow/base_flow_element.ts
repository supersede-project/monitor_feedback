import {GamifiedFeedback} from "../gamified_feedback";
/**
 * Created by rb25 on 04.04.2017.
 */
export abstract class BaseFlowElement {

    propertyKey = '';
    gamifiedFeedback: GamifiedFeedback;

    constructor(gamifiedFeedback: GamifiedFeedback, propertyKey) {
        this.gamifiedFeedback = gamifiedFeedback;
        this.propertyKey = propertyKey;
    }

    getPropertyKey() {
        return this.propertyKey;
    }

    isPropertyActive() {
        return this.gamifiedFeedback.isPropertyActive(this.propertyKey)
    }
}
