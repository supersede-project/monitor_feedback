import {FeedbackApp} from "./feedback_app";
/**
 * Created by rb25 on 28.03.2017.
 */


export class GamifiedFeedback {

    feedbackApp: FeedbackApp;

    configureGamifiedElement(feedbackApp: FeedbackApp) {
        this.feedbackApp = feedbackApp;
        console.log("ready!");
        this.configureCheekyButton();
        const propertyKey = 'feedy_paperplaned';
        let paperplane = $('#' + propertyKey);
        paperplane.hide();
        //this.configurePaperplaneFeedy(this);
        this.configurePageVisits();
    }

    configureCheekyButton() {
        let app = this.feedbackApp;
        const propertyKey = 'cheekyButton';
        if (this.feedbackApp.isPropertyActive(propertyKey)) {
            this.feedbackApp.feedbackButton.on('mouseover', function () {
                app.setFeedbackButtonText("cheekyButton.mouseOver");
            });
            this.feedbackApp.feedbackButton.on('mouseout', function () {
                app.setFeedbackButtonText("feedbackButton.text");
            });
        }
    }

    configurePageVisits() {
        const propertyKey = 'numberOfPageVisits';
        if (this.isPropertyActive(propertyKey)) {
            let expectedPageVisits = this.getPropertyParameterValue(propertyKey);
            let actualPageVisits = parseInt(localStorage.getItem(propertyKey));
            this.feedbackApp.executeActionByVisitNumbers(actualPageVisits, expectedPageVisits, propertyKey);
        }
    }

    isPropertyActive(property) {
        return this.feedbackApp.application.generalConfiguration.getParameter(property) != null;
    }

    getPropertyParameterValue(property) {
        return this.feedbackApp.application.generalConfiguration.getParameterValue(property);
    }
}
