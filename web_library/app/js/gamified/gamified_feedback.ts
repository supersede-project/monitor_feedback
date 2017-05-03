import {FeedbackApp} from "../feedback_app";
import {GamifiedFlow} from "./gamified_flow/gamified_flow";
import {GamifiedFlowFactory} from "./gamified_flow/gamified_flow_factory";
/**
 * Created by rb25 on 28.03.2017.
 */

export class GamifiedFeedback {

    private feedbackApp: FeedbackApp;
    private gamifiedFlows: GamifiedFlow;
    private gamifiedFlowFactory: GamifiedFlowFactory;

    configureGamifiedElement(feedbackApp: FeedbackApp) {
        this.feedbackApp = feedbackApp;
        this.gamifiedFlowFactory = new GamifiedFlowFactory(this);
        let dummyFlow = this.loadGamifiedFlow();
        this.gamifiedFlows = this.gamifiedFlowFactory.buildFlow(dummyFlow);
    }

    getFeedbackApp(): FeedbackApp {
        return this.feedbackApp;
    }

    // TODO LOAD FLOWS FROM APPLICATION MOCK
    private loadGamifiedFlow() {
        return [
            {
                id: 1,
                trigger: {
                    name: 'gamified-trigger-mouseover'
                },
                affordance: {
                    name: 'gamified-affordance-change-button-text'
                }
            },
            {
                id: 2,
                trigger: {
                    name: 'gamified-trigger-page-visit',
                    numerOfPageVisits: 5
                },
                affordance: {
                    name: 'gamified-affordance-paper-plane-feedy',
                }
            }]
    }

    // imageUrl: 'app/assets/images/gamified/feedy_paperplaned.gif'

    /*
     private loadGamifiedFlow() {
     let gamifiedFlowConfig = this.getGamifiedFlowConfigs();
     for (let flow in gamifiedFlowConfig) {
     let gamifiedFlow = this.gamifiedFlowFactory.buildFlow(flow);
     //        this.gamifiedFlows.push(gamifiedFlow);
     }
    }
     */
}
