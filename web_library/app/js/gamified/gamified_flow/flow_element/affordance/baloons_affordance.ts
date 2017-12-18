import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseAffordance} from "./base_affordance";

export class BaloonsAffordance extends BaseAffordance {


    constructor(gamifiedFeedback: GamifiedFeedback, flowId: String, flowElementConfig: any) {
        super(gamifiedFeedback, flowId, flowElementConfig);

    }

    configureAffordance() {
        if (this.getFlowElementConfig().element == undefined) {
            console.error("BaloonsAffordance element not defined.");
            return;
        }
        
        if (this.getFlowElementConfig().position == undefined) {
            console.error("BaloonsAffordance position not defined.");
            return;
        }

        if (this.getFlowElementConfig().overlayColor == undefined) {
            console.error("BaloonsAffordance overlayColor not defined.");
        }

        let dialogId: string = "baloon-dialog";
        
        let overlayColor = this.getFlowElementConfig().overlayColor;
        let elementSelector = this.getFlowElementConfig().element;

        let overlay:any = $(document.createElement("div"))
            .css("position", "absolute")
            .css("width" , "100%")
            .css("height", $(elementSelector).height() + "px")
            .css("top", "0px")
            .css("left", "0px")
            .css("background-color", overlayColor ? overlayColor : "rgba(120,120,120, 0.9)")
            .css("z-index", 90)
            .css("opacity", 0.9)
            .attr("class", "baloon-highlighter")
            .hide()
            .click(function(ev){
                ev.preventDefault();
                ev.stopPropagation();
                _that.getFlow().feedbackForm.show();
            });
            
        $(elementSelector).prepend(overlay);

        //append close button to page
        let _that = this;
        let btn = $(document.createElement('button'))
            .css("position", "fixed")
            .css("right", "15px")
            .css("top", $(window).height() - 60 + "px")
            .text("Close Highlighting")
            .attr("id", "btn-close-highlighting")
            .hide()
            .click(function(ev){
                _that.hideElementSepcificPushElements();
            });
        $("body").append(btn);
        this.show();
    }

    show(){
        $(".baloon-highlighter").show();
        $("#btn-close-highlighting").show();
    }

    hideElementSepcificPushElements(){
        $(".baloon-highlighter").hide();
        $("#btn-close-highlighting").hide();
    }
}