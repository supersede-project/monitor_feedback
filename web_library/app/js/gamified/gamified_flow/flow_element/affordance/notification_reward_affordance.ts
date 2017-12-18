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
        let modalHtml = '<div id="gamified-modal">' +
        '<div id="gamified-modal-content">' +
        '<div id="gamified-modal-header">' +
        '<a id="gamified-modal-close">&times;</a>' +
        '<h2>' + this.getFlowElementConfig().title + '</h2>' +
        '</div><div id="gamified-modal-body"></div>' +
        '<div id="gamified-modal-footer">' +
        '<h3>Be a hero, send Feedback</h3>' +
        '</div></div></div>';
        modalBody.append(modalHtml);
    }

    modalDialogConfig() {
        let _that = this;
        let modal = $('#gamified-modal')
            .css("display", "block")
            .click( ev => {
                ev.preventDefault();
                ev.stopPropagation();
                _that.triggerForm();
                modal.remove();
            });
        let background = this.getFlowElementConfig().backgroundColor || '#5cb85c';
        let modalNotification = $('#gamified-modal-modal').css("backgroundColor", background);
        $("#gamified-modal-close").click((ev) => modal.remove());
        $(window).click( ev => ev.target == modal && modal.remove());
    }
}
