import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseAffordance} from "./base_affordancce";

export class PaperPlaneFeedyAffordance extends BaseAffordance {

    private paperplane = $('#feedy_paperplaned');

    constructor(gamifiedFeedback: GamifiedFeedback, id: number) {
        super(gamifiedFeedback, id);
        this.addTriggerListener();
        this.paperplane.hide();
    }

    addTriggerListener() {
        let myClass = this;
        document.body.addEventListener(this.getEventListenerId(), function (event: CustomEvent) {
            myClass.executeAffordance(event)
        }, false);
    }

    executeAffordance(event ?: Event) {
        this.getGamifiedFeedback().getFeedbackApp().feedbackButton.css('z-index', '1500');
        let windowWidth = $(window).width() + 'px';
        let startPosition = '800px';
        let imageWidth = '300px';
        let targetElement = $('#feedbackEntryPoint');
        this.paperplane.css('z-index', '1000')
            .css('width', imageWidth)
            .css('position', 'absolute')
            .css('left', windowWidth)
            .css('top', startPosition);
        this.animatePaperplaneTo(targetElement, this.paperplane);
    }

    animatePaperplaneTo(target, paperplane) {
        paperplane.show();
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

}
