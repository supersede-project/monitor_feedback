/**
 * Created by rb25 on 04.05.2017.
 */
import {BaseReward} from "./base_reward";
import {GamifiedFeedback} from "../../../gamified_feedback";

export class ChangeButtonTextReward extends BaseReward {

    private button;

    constructor(gamifiedFeedback: GamifiedFeedback, id: number, flowElementConfig: any) {
        super(gamifiedFeedback, id, flowElementConfig);
        this.configureReward();
        this.addFeedbackFormListener();
    }

    // TODO ersetzen mit event kanone
    onSubmitcomplete() {
        this.executeReward();
    }

    configureReward() {
        this.button = $('#' + this.getFlowElementConfig().buttonId);
    }


    addFeedbackFormListener() {
        let myClass = this;
        document.body.addEventListener(this.getEventListenerId(), function (event: CustomEvent) {
            myClass.executeReward(event)
        }, false);
    }

    executeReward(event?: Event) {
        this.button[0].text = this.getFlowElementConfig().text;
        this.button.unbind('mouseover').unbind('mouseout');
    }
}
