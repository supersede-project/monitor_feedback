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

    configureReward() {
        this.button = $('#' + this.getFlowElementConfig().buttonId);

        if (this.getFlowElementConfig().buttonId == undefined) {
            console.error("gamified-flow change button text reward button id not defined.")
        }

        if (this.button == undefined) {
            console.error("gamified-flow change button text reward button with specified Id not found.")
        }

        if (this.getFlowElementConfig().text == undefined) {
            console.error("gamified-flow change button text reward text not defined.")
        }

    }


    addFeedbackFormListener() {
        let myClass = this;
        document.body.addEventListener(this.getEventListenerId(), function (event: CustomEvent) {
            myClass.executeReward(event)
        }, false);
    }


    // TODO ersetzen mit event kanone
    onSubmitcomplete() {
        this.executeReward();
    }

    executeReward(event?: Event) {
        this.button[0].text = this.getFlowElementConfig().text;
        this.button.unbind('mouseover').unbind('mouseout');
    }

}
