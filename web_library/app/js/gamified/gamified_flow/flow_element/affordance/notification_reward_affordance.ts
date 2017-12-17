import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseAffordance} from "./base_affordance";

export class RewardNotificationAffordance extends BaseAffordance {

    constructor(gamifiedFeedback: GamifiedFeedback, flowId: String, flowElementConfig: any) {
        super(gamifiedFeedback, flowId, flowElementConfig);
    }

    configureAffordance() {
        if (this.getFlowElementConfig().title == undefined) {
            console.error("gamified-flow reward notification affordance titel not defiend.")

        }
        if (this.getFlowElementConfig().backgroundColor == undefined) {
            console.error("gamified-flow reward notification affordance background color not defined.")
        }
    }

    show() {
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
        let modal = $('#gamified-modal').css("display", "block");
        let background = this.getFlowElementConfig().backgroundColor || '#5cb85c';
        let modalNotification = $('#gamified-modal-notification').css("backgroundColor", "block");
        $("#gamified-modal-close").click((ev) => modal.remove());
        $(window).click( ev => ev.target == modal && modal.remove());
    }
}
