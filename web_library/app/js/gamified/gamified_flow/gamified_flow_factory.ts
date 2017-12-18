/**
 * Created by rb25 on 25.04.2017.
 */
import {GamifiedFlow} from "./gamified_flow";
import {GamifiedFeedback} from "../gamified_feedback";

import {BaseReward} from "./flow_element/reward/base_reward";
import {ImageReward} from "./flow_element/reward/image_reward";
import {QRCodeReward} from "./flow_element/reward/qrcode_reward";
import {TextReward} from "./flow_element/reward/text_reward";
import {ChangeButtonTextReward} from "./flow_element/reward/change_button_text_reward";
import {BadgeReward} from "./flow_element/reward/badge_reward";

import {BaseTrigger} from "./flow_element/trigger/base_trigger";
import {PageVisitTrigger} from "./flow_element/trigger/page_visit_trigger";
import {MouseOverTrigger} from "./flow_element/trigger/mouse_over_trigger";
import {EventTrigger} from "./flow_element/trigger/event_trigger";

import {BaseAffordance} from "./flow_element/affordance/base_affordance";
import {BaloonsAffordance} from "./flow_element/affordance/baloons_affordance";
import {ChangeButtonTextAffordance} from "./flow_element/affordance/change_button_text_affordance";
import {PaperPlaneFeedyAffordance} from "./flow_element/affordance/paper_plane_feedy_affordance";
import {RewardNotificationAffordance} from "./flow_element/affordance/notification_reward_affordance";

import {BaseFeedbackForm} from "./flow_element/feedback_form/base_feedback_form";
import {DefaultFeedbackForm} from "./flow_element/feedback_form/default_feedback_form";
import {BaloonsFeedbackForm} from "./flow_element/feedback_form/baloons_feedback_form";

/**
 * Created by rb25 on 25.04.2017.
 */
export class GamifiedFlowFactory {

    private REWARD_IMAGE = 'gamified-reward-image';
    private REWARD_QRCODE = 'gamified-reward-qrcode';
    private REWARD_BADGE = 'gamified-reward-badge';
    private REWARD_CHANGE_BUTTON_TEXT = "gamified-reward-change-button-text";
    private REWARD_TEXT = "gamified-reward-text";
    
    private AFFORDANCE_CHANGE_BUTTON_TEXT = 'gamified-affordance-change-button-text';
    private AFFORDANCE_PAPER_PLANE_FEEDY = 'gamified-affordance-paper-plane-feedy';
    private AFFORDANCE_REWARD_NOTIFICATION = 'gamified-affordance-reward-notification';
    private AFFORDANCE_BALOONS = 'gamified-affordance-balloons';

    private TRIGGER_PAGE_VISIT = 'gamified-trigger-page-visit';
    private TRIGGER_MOUSE_OVER = 'gamified-trigger-mouseover';
    private TRIGGER_EVENT = 'gamified-trigger-event';

    private gamifiedFeedback: GamifiedFeedback;

    constructor(gamifiedFeedback: GamifiedFeedback) {
        this.gamifiedFeedback = gamifiedFeedback;
    }

    buildFlow(flow: any): GamifiedFlow {
        let reward = this.getReward(flow);
        let affordance = this.getAffordance(flow);
        let trigger = this.getTrigger(flow);
        let form = this.getForm(flow);
        return new GamifiedFlow(flow.id, trigger, affordance, reward, form);
    }

    private getForm(flow): BaseFeedbackForm {
        if ( flow.affordance.name === this.AFFORDANCE_BALOONS){
            return new BaloonsFeedbackForm(this.gamifiedFeedback, flow.id, flow.affordance.config);
        } else {
            return new DefaultFeedbackForm(this.gamifiedFeedback, flow.id, {});
        }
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
            case this.AFFORDANCE_REWARD_NOTIFICATION: {
                return new RewardNotificationAffordance(this.gamifiedFeedback, flow.id, flow.affordance.config);
            }
            case this.AFFORDANCE_BALOONS: {
                return new BaloonsAffordance(this.gamifiedFeedback, flow.id, flow.affordance.config);
            }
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
            case this.REWARD_TEXT: {
                return new TextReward(this.gamifiedFeedback, flow.id, flow.reward.config);
            }
            case this.REWARD_BADGE: {
                return new BadgeReward(this.gamifiedFeedback, flow.id, flow.reward.config);
            }
            default: {
                return null;
            }
        }
    }
}
