import {Trigger} from "./flow_element/trigger/base_trigger";
import {FeedbackForm} from "./flow_element/feedback_form/feedback_form_base";
import {BaseReward} from "./flow_element/reward/base_reward";
import {Affordance} from "./flow_element/affordance/affordance_base";
export class GamifiedFlow {

    trigger: Trigger;
    feedbackForm: FeedbackForm;
    affordance: Affordance;
    reward: BaseReward;

    constructor(trigger: Trigger, feedbackForm: FeedbackForm, affordance: Affordance, reward: BaseReward) {
        this.trigger = trigger;
        this.feedbackForm = feedbackForm;
        this.affordance = affordance;
        this.reward = reward;
    }

    loadGamifiedFlow() {
        //PageVisitTriggere pageVisits = new PageVisitTrigger()
        // trigger, action, reward

    }
}
