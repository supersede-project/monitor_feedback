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
            this.configureDialog(loadedApplication);
            this.configureFeedbackButton();
            this.configureElementSpecificPush(loadedApplication);
            this.gamified.configureGamifiedElement(this);
            this.feedbackButton.show();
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
            let template_name = elementSpecificPushConfiguration.generalConfiguration.getParameterValue('baloonTemplate');
            let baloonTemplate = require('../templates/baloons/' + template_name + '.handlebars');
            let baloonTemplateContext = {
                'linkTitle': elementSpecificPushConfiguration.generalConfiguration.getParameterValue('linkTitle'),
                'linkText': elementSpecificPushConfiguration.generalConfiguration.getParameterValue('linkText')
            };

            let elementSelector = elementSpecificPushConfiguration.generalConfiguration.getParameterValue('element');
            let html = baloonTemplate(baloonTemplateContext);

            // TODO initialize a dialog view with the configuration, an example configuration is in applications_mock.json (see configuration of type ELEMENT_SPECIFIC_PUSH)
            // TODO position the baloon template html near the element (maybe parameters for x and y offsets or something like bottom, left, right, top)
            // TODO create other baloon templates if needed
            // TODO maybe add some animation to the baloon template
            // TODO event: baloon click --> open dialog
        }
    }
}
