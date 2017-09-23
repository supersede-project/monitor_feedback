/**
 * Created by rb25 on 23.09.2017.
 */
import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseAffordance} from "./base_affordancce";

export class BadgeAffordance extends BaseAffordance {

    constructor(gamifiedFeedback: GamifiedFeedback, id: number, flowElementConfig: any) {
        super(gamifiedFeedback, id, flowElementConfig);
        this.configureAffordance();
        this.addTriggerListener();
    }

    configureAffordance() {
        this.modalDialog();
    }

    addTriggerListener() {
        let myClass = this;
        document.body.addEventListener(this.getEventListenerId(), function (event: CustomEvent) {
            myClass.executeAffordance(event)
        }, false);
    }

    executeAffordance(event: CustomEvent) {
        /*
         mabru show badges
         1. check make rest call to check how many points the user has
         2. load badges and config that show the fuckn badges
         3. show badges on dialog that is displayed. the user has to click on it to close the dialog.

         */

        let totalPoints = this.mockedBackendRestCallToRetrieveSpcificUserPoints();
        let x = document.createElement("IMG");
        x.setAttribute("src", "app/assets/images/gamified/badges/ba_scatch_" + totalPoints);
        x.setAttribute("width", "200");
        x.setAttribute("height", "200");
        document.body.appendChild(x);

        /**
         *
         * this.button[0].text = this.getFlowElementConfig().text;
         this.button.unbind('mouseover').unbind('mouseout');
         */


    }

    mockedBackendRestCallToRetrieveSpcificUserPoints() {
        return 1;
    }

    modalDialog() {
        let modal = document.getElementById('gamified-modal');
        let btn = document.getElementById("myBtn");
        let span = document.getElementById("gamified-modal-close");

        btn.onclick = function () {
            modal.style.display = "block";
        };

        span.onclick = function () {
            modal.style.display = "none";
        };

        window.onclick = function (event) {
            if (event.target == modal) {
                modal.style.display = "none";
            }
        }
    }
}
