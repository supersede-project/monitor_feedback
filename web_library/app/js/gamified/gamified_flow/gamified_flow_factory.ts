/**
 * Created by rb25 on 25.04.2017.
 */
import {GamifiedFlow} from "./gamified_flow";
import {GamifiedFeedback} from "../gamified_feedback";
import {ImageReward} from "./flow_element/reward/image_reward";
import {PageVisitTrigger} from "./flow_element/trigger/page_visit_trigger";
import {ChangeButtonTextAffordance} from "./flow_element/affordance/change_button_text_affordance";
import {MouseOverTrigger} from "./flow_element/trigger/mouse_over_trigger";
import {BaseAffordance} from "./flow_element/affordance/base_affordancce";
import {BaseTrigger} from "./flow_element/trigger/base_trigger";
import {BaseFeedbackForm} from "./flow_element/feedback_form/base_feedback_form";
import {BaseReward} from "./flow_element/reward/base_reward";
/**
 * Created by rb25 on 25.04.2017.
 */
export class GamifiedFlowFactory {

    private REWARD_IMAGE = 'gamified-reward-image';
    private AFFORDANCE_CHANGE_BUTTON_TEXT = 'gamified-affordance-change-button-text';
    private AFFORDANCE_PAPER_PLANE_FEEDY = 'gamified-affordance-paper-plane-feedy';

    private TRIGGER_PAGE_VISIT = 'gamified-trigger-page-visit';
    private TRIGGER_MOUSE_OVER = 'gamified-trigger-mouseover';

    private gamifiedFeedback: GamifiedFeedback;

    constructor(gamifiedFeedback: GamifiedFeedback) {
        this.gamifiedFeedback = gamifiedFeedback;
    }

    buildFlow(flow: any): GamifiedFlow {
        let reward = this.getReward(flow);
        console.info(reward);
        let feedbackForm = this.getFeedbackForm(flow);
        console.info(feedbackForm);
        let affordance = this.getAffordance(flow);
        console.info(affordance);
        let trigger = this.getTrigger(flow);
        console.info(trigger);
        return new GamifiedFlow(flow.id, trigger, affordance, feedbackForm, reward);
    }

    private getTrigger(flow): BaseTrigger {
        switch (flow.trigger) {
            case this.TRIGGER_PAGE_VISIT: {
                return new PageVisitTrigger(this.gamifiedFeedback, flow.id, flow.numberOfPageVisits);
            }
            case this.TRIGGER_MOUSE_OVER: {
                return new MouseOverTrigger(this.gamifiedFeedback, flow.id);
            }
            default: {
                return null;
            }
        }
    }

    private getAffordance(flow): BaseAffordance {
        switch (flow.affordance) {
            case this.AFFORDANCE_CHANGE_BUTTON_TEXT: {
                return new ChangeButtonTextAffordance(this.gamifiedFeedback, flow.id);
            }
            default: {
                return null;
            }
        }
    }

    // needs trrigger build on event name, to trigger reward action.
    // trigger reward when rest call is finished / feedback form was send.
    private getFeedbackForm(flow): BaseFeedbackForm {
        switch (flow.form) {
            default: {
                return null;
            }
        }
    }

    private getReward(flow): BaseReward {
        switch (flow.reward) {
            case this.REWARD_IMAGE: {
                return new ImageReward(this.gamifiedFeedback, flow.id, flow.imageUrl);
            }
            default: {
                return null;
            }
        }
    }
}