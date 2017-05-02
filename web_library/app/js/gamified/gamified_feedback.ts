import {FeedbackApp} from "../feedback_app";
import {ImageReward} from "./gamified_flow/flow_element/reward/image_reward";
import {GamifiedFlow} from "./gamified_flow/gamified_flow";
import {GamifiedFlowFactory} from "./gamified_flow/gamified_flow_factory";
/**
 * Created by rb25 on 28.03.2017.
 */

export class GamifiedFeedback {

    private feedbackApp: FeedbackApp;
    private imageReward: ImageReward;
    private gamifiedFlows: GamifiedFlow;
    private gamifiedFlowFactory: GamifiedFlowFactory;

    configureGamifiedElement(feedbackApp: FeedbackApp) {
        this.feedbackApp = feedbackApp;
        this.gamifiedFlowFactory = new GamifiedFlowFactory(this);

        // TODO flows from generalConfiguration / app_mock
        let dummyFlow = {
            id: 1,
            trigger: 'gamified-trigger-mouseover',
            affordance: 'gamified-affordance-change-button-text',
            form: '',
            reward: ''
            //numberOfPageVisits: '5',
            //imageUrl: 'something'
        };

        this.gamifiedFlows = this.gamifiedFlowFactory.buildFlow(dummyFlow);
        console.info(this.feedbackApp);
    }

    getFeedbackApp(): FeedbackApp {
        return this.feedbackApp;
    }

    // TODO make load all flows at the beginneing
    loadGamifiedFlow() {
        let gamifiedFlowConfig = this.getGamifiedFlowConfigs();
        for (let flow in gamifiedFlowConfig) {
            let gamifiedFlow = this.gamifiedFlowFactory.buildFlow(flow);
//        this.gamifiedFlows.push(gamifiedFlow);
        }
    }

    private getGamifiedFlowConfigs() {
        let gamifiedFlows = 'gamified-flows';
        return this.getPropertyParameterValue(gamifiedFlows);
    }

    getPropertyParameterValue(property) {
        return this.feedbackApp.application.generalConfiguration.getParameterValue(property);
    }
}
