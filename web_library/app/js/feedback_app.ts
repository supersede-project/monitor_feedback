import {ApplicationService} from "../services/application_service";
import {Application} from "../models/applications/application";
import {shuffle} from "./helpers/array_shuffle";
import {FeedbackDialogView} from "../views/dialog/feedback_dialog_view";
import {GamifiedFeedback} from "./gamified/gamified_feedback";
import i18n = require('i18next');

export class FeedbackApp {
    applicationService: ApplicationService;
    application: Application;
    applicationId: number;
    options: any;
    feedbackButton: JQuery;
    dialogView: FeedbackDialogView;
    gamified: GamifiedFeedback;

    constructor(applicationService: ApplicationService, applicationId: number, options: {}, feedbackButton: JQuery) {
        this.applicationService = applicationService;
        this.applicationId = applicationId;
        this.options = options;
        this.feedbackButton = feedbackButton;
        this.gamified = new GamifiedFeedback();
    }

    loadApplicationConfiguration() {
        this.applicationService.retrieveApplication(this.applicationId, loadedApplication => {
            this.application = loadedApplication;
            if (!loadedApplication.state) {
                this.feedbackButton.hide();
            }
            this.checkPullConfigurations(loadedApplication);

            
            if ( null != loadedApplication.getPushConfiguration()){
                this.configureDialog(loadedApplication);
                this.configureFeedbackButton();
                this.feedbackButton.show();
            }

            this.configureElementSpecificPush(loadedApplication);

            this.gamified.configureGamifiedElement(this);
        }, errorData => {
            console.warn('SERVER ERROR ' + errorData.status + ' ' + errorData.statusText + ': ' + errorData.responseText);
            this.feedbackButton.hide();
        });
    };

    configureDialog(application: Application) {
        let dialogId = 'pushConfiguration';
        var dialogTemplate = require('../templates/feedback_dialog.handlebars');
        var context = application.getContextForView();
        context = $.extend({}, context, this.options);
        context = $.extend({}, context, application.getPushConfiguration().getContext());
        this.dialogView = new FeedbackDialogView(dialogId, dialogTemplate, application.getPushConfiguration(), context);
    }

    configureFeedbackButton() {
        var myThis = this;
        this.feedbackButton.css('background-color', this.options.backgroundColor);
        this.feedbackButton.css('color', this.options.color);
        this.feedbackButton.attr('title', this.application.generalConfiguration.getParameterValue('quickInfo'));
        this.setFeedbackButtonText("feedbackButton.text");
        this.feedbackButton.on('click', function (event) {
            event.preventDefault();
            event.stopPropagation();
            myThis.dialogView.toggleDialog();
        });
    }
 
    setFeedbackButtonText(i18nProperty) {
        this.feedbackButton[0].text = i18n.t(i18nProperty);
    }

    checkPullConfigurations(application: Application) {
        var alreadyTriggeredOne = false;
        for (let pullConfiguration of shuffle(application.getPullConfigurations())) {
            alreadyTriggeredOne = pullConfiguration.checkTrigger(alreadyTriggeredOne);
        }
    }

    configureElementSpecificPush(application: Application) {

        for (let elementSpecificPushConfiguration of application.getElementSpecificPushConfigurations()) {
            let dialogId: string = "baloon-dialog" + elementSpecificPushConfiguration.id;
            var context = $.extend({}, application.getContextForView(), elementSpecificPushConfiguration.getContext());
            context = $.extend({}, context, this.options);

            let elementSelector = elementSpecificPushConfiguration.generalConfiguration.getParameterValue('element');
            context.dialogPositionMy = "left top+15",
            context.dialogPositionAt = elementSpecificPushConfiguration.generalConfiguration.getParameterValue('position');
            context.dialogPositionOf = elementSelector;

            var dialogTemplate = require('../templates/feedback_dialog.handlebars');
            var dView = new FeedbackDialogView(dialogId, dialogTemplate, elementSpecificPushConfiguration, context);

            let overlayColor = elementSpecificPushConfiguration.generalConfiguration.getParameterValue('overlayColor');

            let overlay:any = $(document.createElement("div"))
                .css("position", "absolute")
                .css("width" , "100%")
                .css("height", $(elementSelector).height() + "px")
                .css("top", "0px")
                .css("left", "0px")
                .css("background-color", overlayColor ? overlayColor : "rgba(120,120,120, 0.9)")
                .css("z-index", "1000")
                .attr("class", "baloon-highlighter")
                .hide()
                .click(function(ev){
                    ev.preventDefault();
                    ev.stopPropagation();
                    dView.toggleDialog();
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

            if(elementSpecificPushConfiguration.generalConfiguration.getParameterValue('autoshow')) {
                this.showElementSpecificPushElements();
            }
        }
    }

    // TODO: trigger the display of the highlighted elements from within a trigger
    showElementSpecificPushElements(){
        $(".baloon-highlighter").show();
        $("#btn-close-highlighting").show();
    }

    hideElementSepcificPushElements(){
        $(".baloon-highlighter").hide();
        $("#btn-close-highlighting").hide();
    }
}
