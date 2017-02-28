import {ApplicationService} from "../services/application_service";
import {Application} from "../models/applications/application";
import {shuffle} from "./helpers/array_shuffle";
import {FeedbackDialogView} from "../views/dialog/feedback_dialog_view";
import i18n = require('i18next');

export class FeedbackApp {
    applicationService:ApplicationService;
    application:Application;
    applicationId:number;
    options:any;
    feedbackButton:JQuery;
    dialogView:FeedbackDialogView;

    constructor(applicationService:ApplicationService, applicationId:number, options:{}, feedbackButton:JQuery) {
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
        this.configureCheekyButton(this);
        this.configurePageVisits();
        this.configurePaperplaneFeedy(this);
    }

    configureDialog(application:Application) {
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
        if (this.isPropertyActive('cheekyButton')) {
            this.feedbackButton.on('mouseover', function () {
                feedbackApp.setFeedbackButtonText("cheekyButton.mouseOver");
            });
            this.feedbackButton.on('mouseout', function () {
                feedbackApp.setFeedbackButtonText("feedbackButton.text");
            });
        }
    }

    configurePageVisits() {
        if (this.isPropertyActive('numberOfPageVisits')) {
            var expectedPageVisits = this.getPropertyParameterValue('numberOfPageVisits');
            var actualPaveVisits = parseInt(localStorage.getItem("numberOfPageVisits"));

            if (!isNaN(actualPaveVisits)) {
                if (expectedPageVisits <= actualPaveVisits) {
                    this.setNumberOfPageVisits(0);
                    this.feedbackButton.click();
                } else {
                    this.setNumberOfPageVisits(actualPaveVisits + 1);
                }
            } else {
                this.setNumberOfPageVisits(1);
            }
        }
    }

    configurePaperplaneFeedy(feedbackApp) {
        if (this.isPropertyActive('feedy_paperplaned')) {
            var startPosition = '800px';
            feedbackApp.feedbackButton.css('z-index', '1500');
            var paperplane = $('#feedy_paperplaned');
            var targetElement = $('#feedbackEntryPoint');
            var windowWidth = $(window).width();
            paperplane.css('z-index', '1000')
                .css('width', '300px')
                .css('position', 'absolute')
                .css('left', windowWidth + 'px')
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

    setNumberOfPageVisits(pageVisits) {
        localStorage.setItem("numberOfPageVisits", (pageVisits).toString());
    }

    isPropertyActive(property) {
        return this.application.generalConfiguration.getParameter(property) != null;
    }

    getPropertyParameterValue(property) {
        return this.application.generalConfiguration.getParameterValue(property);
    }

    checkPullConfigurations(application:Application) {
        var alreadyTriggeredOne = false;
        for (var pullConfiguration of shuffle(application.getPullConfigurations())) {
            alreadyTriggeredOne = pullConfiguration.checkTrigger(alreadyTriggeredOne);
        }
    }
}
