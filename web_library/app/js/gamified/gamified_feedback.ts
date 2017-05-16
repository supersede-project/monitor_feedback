import {FeedbackApp} from "../feedback_app";
import {GamifiedFlow} from "./gamified_flow/gamified_flow";
import {GamifiedFlowFactory} from "./gamified_flow/gamified_flow_factory";

/**
 * Created by rb25 on 28.03.2017.
 */

export class GamifiedFeedback {

    private feedbackApp: FeedbackApp;
    private gamifiedFlows: GamifiedFlow[] = [];
    private gamifiedFlowFactory: GamifiedFlowFactory;

    configureGamifiedElement(feedbackApp: FeedbackApp) {
        this.feedbackApp = feedbackApp;
        this.gamifiedFlowFactory = new GamifiedFlowFactory(this);
        this.loadGamifiedFlow();
    }

    // TODO REMOVE AFTER IMAGE REWARD REFACTORING
    getFeedbackApp(): FeedbackApp {
        return this.feedbackApp;
    }

    // TODO CHANGE FLOW SRC TO APP_MOCK
    private loadGamifiedFlow() {
        // let gamifiedFlowConfig = this.getGamifiedFlowConfigs();
        let gamifiedFlowConfig = this.loadDummyFlowConfig();
        for (let flow of gamifiedFlowConfig) {
            let gamifiedFlow = this.gamifiedFlowFactory.buildFlow(flow);
            this.gamifiedFlows.push(gamifiedFlow);
        }
    }

    private loadDummyFlowConfig() {
        return [
            {
                id: 1,
                trigger: {
                    name: 'gamified-trigger-mouseover',
                    config: {
                        elementId: "feedbackEntryPoint"
                    }
                },
                affordance: {
                    name: 'gamified-affordance-change-button-text',
                    config: {
                        buttonId: "feedbackEntryPoint",
                        initButtonText: "Be a hero",
                        triggeredText: "Give Feedback"
                    }
                },
                reward: {
                    name: 'gamified-reward-qrcode',
                    config: {
                        data: [
                            "http://www.google.ch",
                            "http://www.20min.ch"
                        ]
                    }
                }
            },
            {
                id: 2,
                trigger: {
                    name: 'gamified-trigger-page-visit',
                    config: {
                        numberOfPageVisits: 5
                    }
                },
                affordance: {
                    name: 'gamified-affordance-paper-plane-feedy',
                    config: {
                        targetElementId: "feedbackEntryPoint"
                    }
                },
                reward: {
                    name: 'gamified-reward-image',
                    config: {
                        imageUrl: 'app/assets/images/gamified/feedy_paperplaned.gif'
                    }
                }
            }
        ];
    }
}
