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
 
    getFeedbackApp(): FeedbackApp {
        return this.feedbackApp;
    }

    public getFlow(id:String):GamifiedFlow {
        let res = this.gamifiedFlows.filter( f => f.id == id);
        return res.length > 0 ? res[0] : null;
    }

    private loadGamifiedFlow() {
        let gamifiedFlowConfig = this.feedbackApp.application.getGamifiedFlowConfigurations();
        if(gamifiedFlowConfig != null) {
            for (let flow of gamifiedFlowConfig) {
                for(let element of flow.elements) {
                    let gamifiedFlow:GamifiedFlow = this.gamifiedFlowFactory.buildFlow(element);
                    this.gamifiedFlows.push(gamifiedFlow);
                }
            }
            this.gamifiedFlows.forEach(gf => gf.init());
        }
        console.log(this.gamifiedFlows);
    }
}
