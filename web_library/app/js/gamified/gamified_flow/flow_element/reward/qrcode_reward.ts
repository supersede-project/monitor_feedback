import {BaseReward} from "./base_reward";
import {GamifiedFeedback} from "../../../gamified_feedback";

export class QRCodeReward extends BaseReward {

    constructor(gamifiedFeedback: GamifiedFeedback, id: number, flowElementConfig: any) {
        super(gamifiedFeedback, id, flowElementConfig);
        this.configureReward();
        this.addFeedbackFormListener()
    }

    configureReward() {
        if (this.getFlowElementConfig().data == undefined || this.getFlowElementConfig().data[0] == undefined) {
            console.error("gamified-flow qrcode reward data is not defined.")
        }
    }

    addFeedbackFormListener() {
        document.body.addEventListener(this.getEventListenerId(), this.executeReward, false);
    }

    // TODO ersetzen mit event kanone
    onSubmitcomplete() {
        this.executeReward();
    }

    executeReward() {
        let dataParam = "";
        let data = this.getFlowElementConfig().data;
        if(Array.isArray(data)){
            let index = Math.floor((Math.random() * data.length));
            dataParam = data[index];
        }else{
            dataParam = data;
        }
        $('.gamified-qrcode-reward').append("<img src=https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + dataParam + " />");
    }
}
