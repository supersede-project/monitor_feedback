import {BaseReward} from "./base_reward";
import {GamifiedFeedback} from "../../../gamified_feedback";

export class QRCodeReward extends BaseReward {

    constructor(gamifiedFeedback: GamifiedFeedback, id: number, flowElementConfig: any) {
        super(gamifiedFeedback, id, flowElementConfig);
        this.configureReward();
        this.addFeedbackFormListener()
    }

    configureReward() {
    }

    addFeedbackFormListener() {
        document.body.addEventListener(this.getEventListenerId(), this.executeReward, false);
    }

    executeReward() {
        let dataParam = "";
        let data = this.getFlowElementConfig().dataString;
        if(Array.isArray(data)){
            let index = Math.floor((Math.random() * data.length));
            dataParam = data[index];
        }else{
            dataParam = data;
        }
        $('.gamified-qrcode-reward').append("<img src=https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + dataParam + " />");
    }

    // TODO ersetzen mit event kanone
    onSubmitcomplete() {
        this.executeReward();
    }
}
