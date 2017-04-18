/**
 * Created by rb25 on 04.04.2017.
 */
import {GamifiedFeedback} from "../../../gamified_feedback";
/**
 * Created by rb25 on 04.04.2017.
 */
export class BaseReward {

    gamifiedFeedback: GamifiedFeedback;

    constructor(gamifiedFeedback: GamifiedFeedback) {
        this.gamifiedFeedback = gamifiedFeedback;
    }

    getRewardActio() {
        return function () {
            alert("something");
        }
    }
}
