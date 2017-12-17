import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseAffordance} from "./base_affordance";

export class PaperPlaneFeedyAffordance extends BaseAffordance {

    private GAMIFIED_RESOURCE_PAPERPLANE_URL = "app/assets/gamified/paperplane/";
    private imageURL;
    private targetElement;

    constructor(gamifiedFeedback: GamifiedFeedback, flowId: String, flowElementConfig: any) {
        super(gamifiedFeedback, flowId, flowElementConfig);
    }

    configureAffordance() {
        this.imageURL = this.getFlowElementConfig().imageUrl;
        if (this.imageURL == undefined) {
            console.error("gamified-flow paperplane feedy imageUrl not defined.")
        }
        
        this.targetElement = $(this.getFlowElementConfig().targetElementId)
        if (this.targetElement == undefined) {
            console.error("gamified-flow paperplane feedy feedbackButton with Id 'feedbackEntryPoint' not found.")
        }
    }
    
    show() {
        this.appendModalHtml();
        this.modalDialogConfig();
        let _that = this;
        $(this.getFlowElementConfig().targetElementId).eq(0).click(function(event){
            event.preventDefault();
            event.stopPropagation();
            _that.getFlow().feedbackForm.show();
        });

    }

    modalDialogConfig() {
        let paperplane = $("#feedy_paperplaned");
        let windowWidth = $(window).width() + 'px';
        let startPosition = '800px';
        let imageWidth = '300px';
        paperplane.css('z-index', '9999')
            .css('width', imageWidth)
            .css('position', 'absolute')
            .css('left', windowWidth) 
            .css('top', startPosition);
        this.animatePaperplaneTo( $(this.getFlowElementConfig().targetElementId).eq(0), paperplane);
    }

    animatePaperplaneTo(target, paperplane) {
        let newTop = target.offset().top;
        let newLeft = target.offset().left + target.width();
        let animationDuration = 5000;

        paperplane.animate({
            top: newTop,
            left: newLeft,
        }, animationDuration, function () {
            paperplane.remove();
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
