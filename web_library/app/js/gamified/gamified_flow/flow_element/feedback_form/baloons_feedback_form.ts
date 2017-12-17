import {FeedbackDialogView} from "../../../../../views/dialog/feedback_dialog_view";
import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseFeedbackForm} from "./base_feedback_form";

export class BaloonsFeedbackForm extends BaseFeedbackForm {

    private dView:FeedbackDialogView;

    constructor(gamifiedFeedback: GamifiedFeedback, flowId: String, flowElementConfig: any) {
        super(gamifiedFeedback, flowId, flowElementConfig);
    }

    configureFeedbackForm(){
        let dialogId: string = "baloon-dialog";
        let config = this.getGamifiedFeedback().getFeedbackApp().application.getElementSpecificPushConfigurations()[0];
        var context = $.extend({}, this.getGamifiedFeedback().getFeedbackApp().application.getContextForView(), config.getContext());
        context = $.extend({}, context, this.getGamifiedFeedback().getFeedbackApp().options);

        context.dialogPositionMy = "left top+15",
        context.dialogPositionAt = this.getFlowElementConfig().position;
        context.dialogPositionOf = this.getFlowElementConfig().element;;

        var dialogTemplate = require('../../../../../templates/feedback_dialog.handlebars');
        this.dView = new FeedbackDialogView(dialogId, dialogTemplate, config, context);
    };
    
    show(): void {
        this.dView.addSubmitCallback(this.getFlow().reward);
        this.dView.toggleDialog();
    }

    triggerReward(): void {
        this.getFlow().reward.show();
    }
}




