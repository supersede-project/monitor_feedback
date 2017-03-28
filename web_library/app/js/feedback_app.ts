import {ApplicationService} from "../services/application_service";
import {Application} from "../models/applications/application";
import {shuffle} from "./helpers/array_shuffle";
import {FeedbackDialogView} from "../views/dialog/feedback_dialog_view";
import {GamifiedFeedback} from "./gamified_feedback";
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
            this.gamified.configureGamifiedElement(this);
            //this.configureGamifiedElement();
            this.feedbackButton.show();
        }, errorData => {
            console.warn('SERVER ERROR ' + errorData.status + ' ' + errorData.statusText + ': ' + errorData.responseText);
            this.feedbackButton.hide();
        });
    };

    configureGamifiedElement() {
        this.configureCheekyButton(this);
        this.configurePageVisits();
        const propertyKey = 'feedy_paperplaned';
        let paperplane = $('#' + propertyKey);
        paperplane.hide();
        //this.configurePaperplaneFeedy(this);
        this.configureFunctionVisits(this);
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
        const propertyKey = 'cheekyButton';
        if (this.isPropertyActive(propertyKey)) {
            this.feedbackButton.on('mouseover', function () {
                feedbackApp.setFeedbackButtonText("cheekyButton.mouseOver");
            });
            this.feedbackButton.on('mouseout', function () {
                feedbackApp.setFeedbackButtonText("feedbackButton.text");
            });
        }
    }

    configurePageVisits() {
        const propertyKey = 'numberOfPageVisits';
        if (this.isPropertyActive(propertyKey)) {
            var expectedPageVisits = this.getPropertyParameterValue(propertyKey);
            var actualPageVisits = parseInt(localStorage.getItem(propertyKey));
            this.executeActionByVisitNumbers(actualPageVisits, expectedPageVisits, propertyKey);
        }
    }

    configurePaperplaneFeedy(feedbackApp) {
        const propertyKey = 'feedy_paperplaned';
        if (this.isPropertyActive(propertyKey)) {
            feedbackApp.feedbackButton.css('z-index', '1500');
            let windowWidth = $(window).width() + 'px';
            let startPosition = '800px';
            let imageWidth = '300px';
            let targetElement = $('#feedbackEntryPoint');
            let paperplane = $('#' + propertyKey)
                .css('z-index', '1000')
                .css('width', imageWidth)
                .css('position', 'absolute')
                .css('left', windowWidth)
                .css('top', startPosition);
            this.animatePaperplaneTo(targetElement, paperplane);
        }
    }

    animatePaperplaneTo(target, paperplane) {
        paperplane.show();
        var newTop = target.offset().top;
        var newLeft = target.offset().left + target.width();
        var animationDuration = 5000;

        paperplane.animate({
            top: newTop,
            left: newLeft,
        }, animationDuration, function () {
            paperplane.hide();
        });
    }

    storeValueIntoLocalStorage(value, propertyKey) {
        localStorage.setItem(propertyKey, (value).toString());
    }

    configureFunctionVisits(feedbackApp) {
        const propertyKey = "functionVisits";
        if (this.isPropertyActive(propertyKey)) {
            var propertyValues = this.getPropertyParameterValue(propertyKey);
            $("#" + propertyValues.elementId).on("click", function () {
                var expectedFunctionVisits = propertyValues.visits;
                var actualFunctionVisits = parseInt(localStorage.getItem(propertyKey));
                feedbackApp.executeActionByVisitNumbers(actualFunctionVisits, expectedFunctionVisits, propertyKey)
            });
        }
    }

    executeActionByVisitNumbers(actualVisits, expectedVisits, propertyKey) {
        if (!isNaN(actualVisits)) {
            if (expectedVisits <= actualVisits) {
                this.storeValueIntoLocalStorage(0, propertyKey);
                // TODO this is a showcase for the assesment and will be changed after the presentation.
                // trigger certain action
                this.configurePaperplaneFeedy(this);
            } else {
                this.storeValueIntoLocalStorage(actualVisits + 1, propertyKey);
            }
        } else {
            this.storeValueIntoLocalStorage(1, propertyKey);
        }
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
