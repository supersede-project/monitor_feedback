/**
 * Created by rb25 on 25.04.2017.
 */
import {GamifiedFlow} from "./gamified_flow";
import {GamifiedFeedback} from "../gamified_feedback";
import {ImageReward} from "./flow_element/reward/image_reward";
import {QRCodeReward} from "./flow_element/reward/qrcode_reward";
import {PageVisitTrigger} from "./flow_element/trigger/page_visit_trigger";
import {ChangeButtonTextAffordance} from "./flow_element/affordance/change_button_text_affordance";
import {MouseOverTrigger} from "./flow_element/trigger/mouse_over_trigger";
import {BaseAffordance} from "./flow_element/affordance/base_affordancce";
import {BaseTrigger} from "./flow_element/trigger/base_trigger";
import {BaseFeedbackForm} from "./flow_element/feedback_form/base_feedback_form";
import {BaseReward} from "./flow_element/reward/base_reward";
import {PaperPlaneFeedyAffordance} from "./flow_element/affordance/paper_plane_feedy_affordance";
import {ChangeButtonTextReward} from "./flow_element/reward/change_button_text_reward";
import {BadgeReward} from "./flow_element/reward/badge_reward";
import {BadgeAffordance} from "./flow_element/affordance/badge_affordance";
import {EventTrigger} from "./flow_element/trigger/event_trigger";
import {BadgeReward} from "./flow_element/reward/badge_reward";
import {BadgeAffordance} from "./flow_element/affordance/badge_affordance";
/**
 * Created by rb25 on 25.04.2017.
 */
export class GamifiedFlowFactory {

    private REWARD_IMAGE = 'gamified-reward-image';
    private REWARD_QRCODE = 'gamified-reward-qrcode';
    private REWARD_CHANGE_BUTTON_TEXT = "gamified-reward-change-button-text";
    private REWARD_BADGES = 'gamified-reward-badges';

    private AFFORDANCE_CHANGE_BUTTON_TEXT = 'gamified-affordance-change-button-text';
    private AFFORDANCE_PAPER_PLANE_FEEDY = 'gamified-affordance-paper-plane-feedy';
    private AFFORDANCE_BADGE_REWARD = 'gamified-affordance-badge-reward';

    private TRIGGER_PAGE_VISIT = 'gamified-trigger-page-visit';
    private TRIGGER_MOUSE_OVER = 'gamified-trigger-mouseover';
    private TRIGGER_EVENT = 'gamified-trigger-event';

    private gamifiedFeedback: GamifiedFeedback;

    constructor(gamifiedFeedback: GamifiedFeedback) {
        this.gamifiedFeedback = gamifiedFeedback;
    }

    buildFlow(flow: any): GamifiedFlow {
        let reward = this.getReward(flow);
        let feedbackForm = this.getFeedbackForm(flow);
        let affordance = this.getAffordance(flow);
        let trigger = this.getTrigger(flow);
        return new GamifiedFlow(flow.id, trigger, affordance, feedbackForm, reward);
    }

    private getTrigger(flow): BaseTrigger {
        if (!flow.trigger) {
            return null;
        }
        switch (flow.trigger.name) {
            case this.TRIGGER_PAGE_VISIT: {
                return new PageVisitTrigger(this.gamifiedFeedback, flow.id, flow.trigger.config);
            }
            case this.TRIGGER_MOUSE_OVER: {
                return new MouseOverTrigger(this.gamifiedFeedback, flow.id, flow.trigger.config);
            }
            case this.TRIGGER_EVENT: {
                return new EventTrigger(this.gamifiedFeedback, flow.id, flow.trigger.config);
            }
            default: {
                return null;
            }
        }
    }

    private getAffordance(flow): BaseAffordance {
        if (!flow.affordance) {
            return null;
        }
        switch (flow.affordance.name) {
            case this.AFFORDANCE_CHANGE_BUTTON_TEXT: {
                return new ChangeButtonTextAffordance(this.gamifiedFeedback, flow.id, flow.affordance.config);
            }
            case this.AFFORDANCE_PAPER_PLANE_FEEDY: {
                return new PaperPlaneFeedyAffordance(this.gamifiedFeedback, flow.id, flow.affordance.config)
            }
            case this.AFFORDANCE_BADGE_REWARD: {
                return new BadgeAffordance(this.gamifiedFeedback, flow.id, flow.affordance.config);
            }
            default: {
                return null;
            }
        }
    }

    private getFeedbackForm(flow): BaseFeedbackForm {
        if (!flow.form) {
            return null;
        }
        switch (flow.form) {
            default: {
                return null;
            }
        }
    }

    private getReward(flow): BaseReward {
        if (!flow.reward) {
            return null;
        }
        switch (flow.reward.name) {
            case this.REWARD_IMAGE: {
                return new ImageReward(this.gamifiedFeedback, flow.id, flow.reward.config);
            }
            case this.REWARD_CHANGE_BUTTON_TEXT: {
                return new ChangeButtonTextReward(this.gamifiedFeedback, flow.id, flow.reward.config);
            }
            case this.REWARD_QRCODE: {
                return new QRCodeReward(this.gamifiedFeedback, flow.id, flow.reward.config);
            }
            case this.REWARD_BADGES: {
                return new BadgeReward(this.gamifiedFeedback, flow.id, flow.reward.config)
            }
            default: {
                return null;
            }
        }
    }
}
