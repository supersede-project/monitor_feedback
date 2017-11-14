import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseAffordance} from "./base_affordancce";

export class RewardNotificationAffordance extends BaseAffordance {

    constructor(gamifiedFeedback: GamifiedFeedback, id: number, flowElementConfig: any) {
        super(gamifiedFeedback, id, flowElementConfig);
        this.configureAffordance();
        this.addTriggerListener();
    }

    configureAffordance() {}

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
            '<div id="gamified-modal-content">' +
            '<div id="gamified-modal-header">' +
            '<a id="gamified-modal-close">&times;</a>' +
            '<h2>'+this.getFlowElementConfig().notificationTitle+'</h2>' +
            '</div><div id="gamified-modal-body"></div>' +
            '<div id="gamified-modal-footer">' +
            '<h3>'+this.getFlowElementConfig().notificationDescription+'</h3>' +
            '</div></div></div>';
        modalBody.append(modalHtml);
    }

    modalDialogConfig() {
        let modal = document.getElementById('gamified-modal');
        let span = document.getElementById("gamified-modal-close");

        modal.style.display = "block";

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
