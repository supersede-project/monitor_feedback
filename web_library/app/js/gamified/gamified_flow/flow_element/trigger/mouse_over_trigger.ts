import {BaseTrigger} from "./base_trigger";
import {GamifiedFeedback} from "../../../gamified_feedback";

export class MouseOverTrigger extends BaseTrigger {

    private element: JQuery;

    constructor(gamifiedFeedback: GamifiedFeedback, flowId: String, flowElementConfig: any) {
        super(gamifiedFeedback, flowId, flowElementConfig);
        this.configureTrigger();
    }

    configureTrigger() {
        if (this.getFlowElementConfig().elementId == undefined) {
            console.error("gamified-flow mouse over trigger element Id not defined.")
        }  
        this.element = $(this.getFlowElementConfig().elementId);
        if (this.element == undefined || this.element.size() === 0) {
            console.error("gamified-flow mouse over trigger element to trigger not found.")
        }
    }

    init() {
        let _that = this;
        this.element.mouseover( ev => _that.triggerFlow());
    }
}