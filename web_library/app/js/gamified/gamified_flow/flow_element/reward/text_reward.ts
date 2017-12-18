import {BaseReward} from "./base_reward";
import {GamifiedFeedback} from "../../../gamified_feedback";

export class TextReward extends BaseReward {

    constructor(gamifiedFeedback: GamifiedFeedback, flowId: String, flowElementConfig: any) {
        super(gamifiedFeedback, flowId, flowElementConfig);
    }

    configureReward() {
        if (this.getFlowElementConfig().text == undefined || this.getFlowElementConfig().text[0] == undefined) {
            console.error("gamified-flow qrcode reward data is not defined.")
        }
    }

    show() {
        let dataParam = "";
        let data = this.getFlowElementConfig().text;
        if(Array.isArray(data)){
            let index = Math.floor((Math.random() * data.length));
            dataParam = data[index];
        }else{
            dataParam = data;
        }
        $('.gamified-qrcode-reward').empty().append(dataParam);
    }
}
