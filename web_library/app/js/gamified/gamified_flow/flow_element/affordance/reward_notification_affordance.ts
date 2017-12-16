import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseAffordance} from "./base_affordancce";

export class RewardNotificationAffordance extends BaseAffordance {

    constructor(gamifiedFeedback: GamifiedFeedback, id: number, flowElementConfig: any) {
        super(gamifiedFeedback, id, flowElementConfig);
        this.configureAffordance();
        this.addTriggerListener();
    }

    configureAffordance() {
        if (this.getFlowElementConfig().title == undefined) {
            console.error("gamified-flow reward notification affordance titel not defiend.")

        }
        if (this.getFlowElementConfig().backgroundColor == undefined) {
            console.error("gamified-flow reward notification affordance background color not defined.")
        }
    }
    addTriggerListener() {
        let myClass = this;
        document.body.addEventListener(this.getEventListenerId(), function (event: CustomEvent) {
            myClass.executeAffordance(event)
        }, false);
    }

    executeAffordance(event: CustomEvent) {
        this.appendModalHtml();
        this.modalDialogConfig();
    }

    appendModalHtml(){
        let modalBody = $("body");
        let modalHtml =
            '<div id="gamified-modal">' +
            '<div id="gamified-modal-notification">' +
            '<a id="gamified-modal-close">&times;</a>' +
            '<h2>'+this.getFlowElementConfig().title+'</h2>' +
            '</div><div id="gamified-modal-body"></div>' +
            '</div></div>';
        modalBody.append(modalHtml);
    }

    modalDialogConfig() {
        let modal = document.getElementById('gamified-modal');
        let modalNotification = document.getElementById('gamified-modal-notification');
        let background = this.getFlowElementConfig().backgroundColor || '#5cb85c';
        let span = document.getElementById("gamified-modal-close");

        modal.style.display = "block";
        modalNotification.style.backgroundColor = background;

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
