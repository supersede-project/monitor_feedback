import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseFlowElement} from "../base_flow_element";

/**
 * Created by rb25 on 04.04.2017.
 */
export class BaseTrigger extends BaseFlowElement {

    gamifiedFeedback: GamifiedFeedback;

    constructor(gamifiedFeedback: GamifiedFeedback, propertyKey) {
        super(gamifiedFeedback, propertyKey);
    }
}
