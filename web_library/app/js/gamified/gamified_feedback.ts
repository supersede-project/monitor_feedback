import {FeedbackApp} from "../feedback_app";
import {ImageReward} from "./gamified_flow/flow_element/reward/image_reward";
import {GamifiedFlow} from "./gamified_flow/gamified_flow";
import {GamifiedFlowFactory} from "./gamified_flow/gamified_flow_factory";
/**
 * Created by rb25 on 28.03.2017.
 */

export class GamifiedFeedback {

    feedbackApp: FeedbackApp;
    imageReward: ImageReward;
    gamifiedFlows: GamifiedFlow;
    gamifiedFlowFactory: GamifiedFlowFactory;

    configureGamifiedElement(feedbackApp: FeedbackApp) {
        this.feedbackApp = feedbackApp;
        this.gamifiedFlowFactory = new GamifiedFlowFactory(this);
        console.info('init flow factory');
        let dummyFlow = {
            id: 1,
            affordance: 'gamified-affordance-change-button-text',
            trigger: 'gamified-trigger-mouseover',
            reward: '',
            form: ''

        };

        this.gamifiedFlows = this.gamifiedFlowFactory.buildFlow(dummyFlow);


        //this.tmpConfigFlow();
    }

    loadGamifiedFlow() {
        let gamifiedFlows = this.getGamifiedFlowConfigs();
        for (let flow in gamifiedFlows) {
            this.createGamifiedFlow(flow);
        }
    }

    private getGamifiedFlowConfigs() {
        let gamifiedFlows = 'gamified-flows';
        return this.getPropertyParameterValue(gamifiedFlows);
    }

    private createGamifiedFlow(flow: any) {
        let gamifiedFlow = this.gamifiedFlowFactory.buildFlow(flow);
        this.gamifiedFlows.push(gamifiedFlow);
    }

// todo refactor to flow elements
    private tmpConfigFlow() {
        this.configureCheekyButton();
        this.configureImageReward();
        this.configPaperPlanedFeed();
        this.configurePageVisits();
    }

    private configPaperPlanedFeed() {
        let propertyKey = 'feedy_paperplaned';
        let paperplane = $('#' + propertyKey);
        paperplane.hide();
        //this.configurePaperplaneFeedy(this);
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
