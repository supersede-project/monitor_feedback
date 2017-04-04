import {Affordance} from "./affordance/affordance_base";
import {FeedbackForm} from "./feedback_form/feedback_form_base";
import {Reward} from "./reward/reward_base";
import {Trigger} from "./trigger/trigger_base";

export class GamifiedFlow {

    trigger: Trigger;
    feedbackForm: FeedbackForm;
    affordance: Affordance;
    reward: Reward;


    constructor(trigger: Trigger, feedbackForm: FeedbackForm, affordance: Affordance, reward: Reward) {
        this.trigger = trigger;
        this.feedbackForm = feedbackForm;
        this.affordance = affordance;
        this.reward = reward;
    }
}
