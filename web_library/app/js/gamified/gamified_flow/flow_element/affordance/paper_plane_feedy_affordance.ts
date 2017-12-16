import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseAffordance} from "./base_affordancce";

export class PaperPlaneFeedyAffordance extends BaseAffordance {

    private GAMIFIED_RESOURCE_PAPERPLANE_URL = "app/assets/gamified/paperplane/";
    private imageURL;
    private targetElement = $('#feedbackEntryPoint');

    constructor(gamifiedFeedback: GamifiedFeedback, id: number, flowElementConfig: any) {
        super(gamifiedFeedback, id, flowElementConfig);
        this.configureAffordance();
        this.addTriggerListener();
    }

    configureAffordance() {
        this.imageURL = this.getFlowElementConfig().imageUrl;
        if (this.imageURL == undefined) {
            console.error("gamified-flow paperplane feedy imageUrl not defined.")
        }

        if (this.targetElement == undefined) {
            console.error("gamified-flow paperplane feedy feedbackButton with Id 'feedbackEntryPoint' not found.")
        }

    }

    addTriggerListener() {
        let myClass = this;
        document.body.addEventListener(this.getEventListenerId(), function (event: CustomEvent) {
            myClass.executeAffordance(event)
        }, false);
    }

    executeAffordance(event ?: Event) {
        this.appendModalHtml();
        this.modalDialogConfig();
    }

    modalDialogConfig() {
        this.getGamifiedFeedback().getFeedbackApp().feedbackButton.css('z-index', '9999');
        let targetElement = $('#feedbackEntryPoint');
        let paperplane = $("#feedy_paperplaned");
        let windowWidth = $(window).width() + 'px';
        let startPosition = '800px';
        let imageWidth = '300px';
        paperplane.css('z-index', '9999')
            .css('width', imageWidth)
            .css('position', 'absolute')
            .css('left', windowWidth)
            .css('top', startPosition);
        this.animatePaperplaneTo(targetElement, paperplane);
    }

    animatePaperplaneTo(target, paperplane) {
        let newTop = target.offset().top;
        let newLeft = target.offset().left + target.width();
        let animationDuration = 5000;

        paperplane.animate({
            top: newTop,
            left: newLeft,
        }, animationDuration, function () {
            paperplane.hide();
        });
    }

    appendModalHtml() {
        let paperplane = this.GAMIFIED_RESOURCE_PAPERPLANE_URL + this.imageURL;
        let modalBody = $("body");
        let modalHtml =
            '<img id="feedy_paperplaned" src="' + paperplane + '"/>';
        modalBody.append(modalHtml);
    }
}
