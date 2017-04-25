import {FeedbackApp} from "../feedback_app";
import {ImageReward} from "./gamified_flow/flow_element/reward/image_reward";
/**
 * Created by rb25 on 28.03.2017.
 */

export class GamifiedFeedback {

    feedbackApp: FeedbackApp;
    imageReward: ImageReward;


    loadGamifiedFlow() {
        let gamifiedFlows = this.getGamifiedFlowConfigs();
        this.createGamifiedFlows(gamifiedFlows);
    }

    private getGamifiedFlowConfigs() {
        // load flows from config file
    }

    private createGamifiedFlows(gamifiedFlows: any) {

    }

    configureGamifiedElement(feedbackApp: FeedbackApp) {
        this.feedbackApp = feedbackApp;
        this.configureCheekyButton();
        this.configureImageReward();

        let propertyKey = 'feedy_paperplaned';
        let paperplane = $('#' + propertyKey);
        paperplane.hide();
        //this.configurePaperplaneFeedy(this);
        this.configurePageVisits();
    }

    configureImageReward() {
        let propertyKey = "gamified-image-reward";
        this.imageReward = new ImageReward(this, propertyKey);
        this.imageReward.configureImageReward();
    }

    configureCheekyButton() {
        let app = this.feedbackApp;
        let propertyKey = 'cheekyButton';
        if (this.isPropertyActive(propertyKey)) {
            this.feedbackApp.feedbackButton.on('mouseover', function () {
                app.setFeedbackButtonText("cheekyButton.mouseOver");
            });
            this.feedbackApp.feedbackButton.on('mouseout', function () {
                app.setFeedbackButtonText("feedbackButton.text");
            });
        }
    }

    configurePageVisits() {
        let propertyKey = 'numberOfPageVisits';
        if (this.isPropertyActive(propertyKey)) {
            let expectedPageVisits = this.getPropertyParameterValue(propertyKey);
            let actualPageVisits = parseInt(localStorage.getItem(propertyKey));
            this.executeActionByVisitNumbers(actualPageVisits, expectedPageVisits, propertyKey);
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
        return this.feedbackApp.application.generalConfiguration.getParameter(property) != null;
    }

    getPropertyParameterValue(property) {
        return this.feedbackApp.application.generalConfiguration.getParameterValue(property);
    }

    configurePaperplaneFeedy(feedbackApp) {
        let propertyKey = 'feedy_paperplaned';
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
        let propertyKey = "functionVisits";
        if (this.isPropertyActive(propertyKey)) {
            var propertyValues = this.getPropertyParameterValue(propertyKey);
            $("#" + propertyValues.elementId).on("click", function () {
                var expectedFunctionVisits = propertyValues.visits;
                var actualFunctionVisits = parseInt(localStorage.getItem(propertyKey));
                feedbackApp.executeActionByVisitNumbers(actualFunctionVisits, expectedFunctionVisits, propertyKey)
            });
        }
    }
}
