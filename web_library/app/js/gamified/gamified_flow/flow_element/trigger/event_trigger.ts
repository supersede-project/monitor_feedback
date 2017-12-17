import {BaseTrigger} from "./base_trigger";
import {GamifiedFeedback} from "../../../gamified_feedback";

export class EventTrigger extends BaseTrigger {

    private element:JQuery;
    private event:String;

    constructor(gamifiedFeedback: GamifiedFeedback, flowId: String, flowElementConfig: any) {
        super(gamifiedFeedback, flowId, flowElementConfig);
        this.configureTrigger();
    }

    configureTrigger() {
        if (this.getFlowElementConfig().event == undefined) {
            console.error("gamified-flow event trigger event not defined.");
        }

        if (this.getFlowElementConfig().elementId == undefined) {
            console.error("gamified-flow event trigger element Id not defined.");
        }

        this.element = $(this.getFlowElementConfig().elementId);
        this.event = this.getFlowElementConfig().event;
    }

    init():void {
        let _that = this;
        this.element.on(_that.event, function (event) {
            _that.triggerFlow();
        });
    }
}