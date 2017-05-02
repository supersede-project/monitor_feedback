/**
 * Created by rb25 on 04.04.2017.
 */
import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseFlowElement} from "../base_flow_element";
/**
 * Created by rb25 on 04.04.2017.
 */
export class BaseAffordance extends BaseFlowElement {

    constructor(gamifiedFeedback: GamifiedFeedback, id: number) {
        super(gamifiedFeedback, id);
        this.setTriggerListener(id);
    }

    private setTriggerListener(id: number) {
        document.body.addEventListener("myEventName", this.doSomething, false);
        //  let affordance = $("#affordance_" + id).on("affordance_" + id, function (event) {
        // make something
        // })
    }

    doSomething() {
        console.log("getriggert ey");
    }
}
