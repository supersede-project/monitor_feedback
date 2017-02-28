import {ApplicationService} from "../services/application_service";
import {Application} from "../models/applications/application";
import {shuffle} from "./helpers/array_shuffle";
import {FeedbackDialogView} from "../views/dialog/feedback_dialog_view";
import i18n = require('i18next');

export class FeedbackApp {
    applicationService: ApplicationService;
    application: Application;
    applicationId: number;
    options: any;
    feedbackButton: JQuery;
    dialogView: FeedbackDialogView;

    constructor(applicationService: ApplicationService, applicationId: number, options: {}, feedbackButton: JQuery) {
        this.applicationService = applicationService;
        this.applicationId = applicationId;
        this.options = options;
        this.feedbackButton = feedbackButton;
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
            this.configureGamifiedElement();
            this.feedbackButton.show();
        }, errorData => {
            console.warn('SERVER ERROR ' + errorData.status + ' ' + errorData.statusText + ': ' + errorData.responseText);
            this.feedbackButton.hide();
        });
    };

    configureGamifiedElement() {
        $(document).ready(function () {
            this.configureCheekyButton(this);
            this.configurePageVisits();
            this.configurePaperplaneFeedy(this);
        });
    }

    configureDialog(application: Application) {
        let dialogId = 'pushConfiguration';
        var dialogTemplate = require('../templates/feedback_dialog.handlebars');
        var context = application.getContextForView();
        context = $.extend({}, context, this.options);
        context = $.extend({}, context, application.getPushConfiguration().getContext());
        this.dialogView = new FeedbackDialogView('pushConfiguration', dialogTemplate, application.getPushConfiguration(), context, this.feedbackButton);
        this.dialogView.configurePageNavigation(application.getPushConfiguration(), dialogId);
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

    configureCheekyButton(feedbackApp) {
        const propertyConfigKey = 'cheekyButton';
        if (this.isPropertyActive(propertyConfigKey)) {
            this.feedbackButton.on('mouseover', function () {
                feedbackApp.setFeedbackButtonText("cheekyButton.mouseOver");
            });
            this.feedbackButton.on('mouseout', function () {
                feedbackApp.setFeedbackButtonText("feedbackButton.text");
            });
        }
    }

    configurePageVisits() {
        const propertyConfigKey = 'numberOfPageVisits';
        if (this.isPropertyActive(propertyConfigKey)) {
            var expectedPageVisits = this.getPropertyParameterValue(propertyConfigKey);
            var actualPageVisits = parseInt(localStorage.getItem(propertyConfigKey));

            if (!isNaN(actualPageVisits)) {
                if (expectedPageVisits <= actualPageVisits) {
                    this.setNumberOfPageVisits(0, propertyConfigKey);
                    // TODO Implement box that pops up and asks user to give feebdack
                    this.feedbackButton.click();
                } else {
                    this.setNumberOfPageVisits(actualPageVisits + 1, propertyConfigKey);
                }
            } else {
                this.setNumberOfPageVisits(1, propertyConfigKey);
            }
        }
    }

    configurePaperplaneFeedy(feedbackApp) {
        const propertyConfigKey = 'feedy_paperplaned';
        if (this.isPropertyActive(propertyConfigKey)) {
            feedbackApp.feedbackButton.css('z-index', '1500');
            let windowWidth = $(window).width() + 'px';
            let startPosition = '800px';
            let imageWidth = '300px';
            let targetElement = $('#feedbackEntryPoint');
            let paperplane = $('#' + propertyConfigKey)
                .css('z-index', '1000')
                .css('width', imageWidth)
                .css('position', 'absolute')
                .css('left', windowWidth)
                .css('top', startPosition);
            this.animatePaperplaneTo(targetElement, paperplane);
        }
    }

    animatePaperplaneTo(target, paperplane) {
        var newTop = target.offset().top + 105;
        var newLeft = target.offset().left + target.width();
        var animationDuration = 5000;

        paperplane.animate({
            top: newTop,
            left: newLeft,
        }, animationDuration, function () {
            paperplane.hide();
        });
    }

    setNumberOfPageVisits(pageVisits, propertyConfigKey) {
        localStorage.setItem(propertyConfigKey, (pageVisits).toString());
    }

    isPropertyActive(property) {
        return this.application.generalConfiguration.getParameter(property) != null;
    }

    getPropertyParameterValue(property) {
        return this.application.generalConfiguration.getParameterValue(property);
    }

    checkPullConfigurations(application: Application) {
        var alreadyTriggeredOne = false;
        for (var pullConfiguration of shuffle(application.getPullConfigurations())) {
            alreadyTriggeredOne = pullConfiguration.checkTrigger(alreadyTriggeredOne);
        }
    }
}
