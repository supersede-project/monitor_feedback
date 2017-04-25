/**
 * Created by rb25 on 25.04.2017.
 */
import {GamifiedFlow} from "./gamified_flow";
/**
 * Created by rb25 on 25.04.2017.
 */
export class GamifiedFlowFactory {

    private IMAGE_REWARD = 'gamified-image-reward';
    private PAGE_VISIT_TRIGGER = 'gamified-page-visit-trigger';


    public

    buildGamifiedFlow(flow: any) {
        let trigger = this.getTrigger(flow.trigger);
        let reward = this.getReward(flow.reward);
        return new GamifiedFlow();
    }

    private getTrigger(trigger) {
        switch (trigger) {
            case this.PAGE_VISIT_TRIGGER: {
                return "d";
            }

            default: {
                return "d";
            }
        }

    }

    private getReward(reward) {
        switch (reward) {
            case this.IMAGE_REWARD: {
                return "d";//new ImageReward();
            }

            default: {
                return "d";
            }
        }
    }
}