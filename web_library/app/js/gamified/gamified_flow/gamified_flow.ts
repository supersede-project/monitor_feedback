import {BaseReward} from "./flow_element/reward/base_reward";
import {BaseTrigger} from "./flow_element/trigger/base_trigger";
import {BaseAffordance} from "./flow_element/affordance/base_affordancce";
import {BaseFeedbackForm} from "./flow_element/feedback_form/base_feedback_form";
/**
 * Created by rb25 on 25.04.2017.
 */
export class GamifiedFlow {

    id: number;
    trigger: BaseTrigger;
    affordance: BaseAffordance;
    feedbackForm: BaseFeedbackForm;
    reward: BaseReward;

    constructor(id: number, trigger: BaseTrigger, affordance: BaseAffordance, feedbackForm: BaseFeedbackForm, reward: BaseReward) {
        this.id = id;
        this.trigger = trigger;
        this.affordance = affordance;
        this.feedbackForm = feedbackForm;
        this.reward = reward;
    }
}