import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseAffordance} from "./base_affordancce";

export class PaperPlaneFeedyAffordance extends BaseAffordance {

    private triggered: boolean = false;
    private objectId: string = 'feedy_paperplaned';

    constructor(gamifiedFeedback: GamifiedFeedback, id: number) {
        super(gamifiedFeedback, id);
        this.addTriggerListener();
        this.configPaperPlanedFeed;
    }

    addTriggerListener() {
        document.body.addEventListener("affordance_" + this.getFlowId(), this.executeAffordance, false);
    }

    // TODO finish config and delete this method
    private configPaperPlanedFeed() {
        let propertyKey = 'feedy_paperplaned';
        let paperplane = $('#' + propertyKey);
        paperplane.hide();
    }

    executeAffordance() {
        let app = this.getGamifiedFeedback().getFeedbackApp();
        app.feedbackButton.css('z-index', '1500');
        let windowWidth = $(window).width() + 'px';
        let startPosition = '800px';
        let imageWidth = '300px';
        let targetElement = $('#feedbackEntryPoint');
        let paperplane = $('#' + this.objectId)
            .css('z-index', '1000')
            .css('width', imageWidth)
            .css('position', 'absolute')
            .css('left', windowWidth)
            .css('top', startPosition);
        this.animatePaperplaneTo(targetElement, paperplane);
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
