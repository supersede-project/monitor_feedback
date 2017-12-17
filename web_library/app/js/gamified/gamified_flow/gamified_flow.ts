import {BaseReward} from "./flow_element/reward/base_reward";
import {BaseTrigger} from "./flow_element/trigger/base_trigger";
import {BaseAffordance} from "./flow_element/affordance/base_affordance";
import {BaseFeedbackForm} from "./flow_element/feedback_form/base_feedback_form";
/**
 * Created by rb25 on 25.04.2017.
 */
export class GamifiedFlow {

    id: String;
    trigger: BaseTrigger;
    affordance: BaseAffordance;
    feedbackForm: BaseFeedbackForm;
    reward: BaseReward;

    constructor(id: String, trigger: BaseTrigger, affordance: BaseAffordance, reward: BaseReward, feedbackForm: BaseFeedbackForm) {
        this.id = id;
        this.trigger = trigger;
        this.affordance = affordance;
        this.reward = reward;
        this.feedbackForm = feedbackForm;
    }

    public init():void {
        this.trigger.init();
    }

    public triggerFlow():void {
        if ( this.affordance != null){
            this.affordance.show();
        } else {
            this.feedbackForm.show();
        }
    }
}