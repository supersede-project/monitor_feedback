import {BaseReward} from "./base_reward";
import {GamifiedFeedback} from "../../../gamified_feedback";
/**
 * Created by rb25 on 03.09.2017.
 */

export class BadgeReward extends BaseReward {

    private points;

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
        this.points = $('#' + this.getFlowElementConfig().points);
    }


    addFeedbackFormListener() {
        let myClass = this;
        document.body.addEventListener(this.getEventListenerId(), function (event: CustomEvent) {
            myClass.executeReward(event)
        }, false);
    }

    executeReward(event?: Event) {
        /*
         mabru show badges
         1. check make rest call to check how many points the user has
         2. load badges and config that show the fuckn badges
         3. show badges on dialog that is displayed. the user has to click on it to close the dialog.

         */

        let totalPoints = this.mockedBackendRestCallToRetrieveSpcificUserPoints();


        /**
         *
         * this.button[0].text = this.getFlowElementConfig().text;
         this.button.unbind('mouseover').unbind('mouseout');
         */


    }

    mockedBackendRestCallToRetrieveSpcificUserPoints() {
        return 25;
    }
}
