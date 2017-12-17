/**
 * Created by rb25 on 23.09.2017.
 */
import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseAffordance} from "../affordance/base_affordancce";
import {BaseReward} from "./base_reward";

export class BadgeReward extends BaseReward {

    private badges = [];
    private GAMIFIED_RESOURCE_BADGES_URL = "app/assets/gamified/badges/";

    constructor(gamifiedFeedback: GamifiedFeedback, id: number, flowElementConfig: any) {
        super(gamifiedFeedback, id, flowElementConfig);
        this.configureReward();
        this.addFeedbackFormListener(); 
    }

    configureReward() {
        this.badges = this.getFlowElementConfig().badges;

        if (this.badges == undefined || this.badges[0] == undefined) {
            console.error("gamified-flow badge reward badges are not defined.")
        }

        if (this.badges[0].imageUrl == undefined) {
            console.error("gamified-flow badge reward badge imageUrl is not defined.")
        }

        if (this.badges[0].text == undefined) {
            console.error("gamified-flow badge reward badge text is not defined.")
        }

        if (this.badges[0].points == undefined) {
            console.error("gamified-flow badge reward badge points is not defined.")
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
        this.appendModalHtml();
        this.modalDialogConfig();

        let totalPoints = this.mockedBackendRestCallToRetrieveSpcificUserPoints();
        let modalBody = $("#gamified-modal-body");
        modalBody.empty();

        for (let i = 0; this.badges.length; i++) {
            let badge = this.badges[i];
            let badgeUrl = this.GAMIFIED_RESOURCE_BADGES_URL + badge.imageUrl;
            if (totalPoints >= badge.points) {
                let badgeHtml = '<div><img class="gamified-modal-badge" src="' + badgeUrl +
                    '"><span <img class="gamified-modal-text" > ' + badge.text + ' </span></div>';
                modalBody.append(badgeHtml);
            }
        }
    }

    // TODO change mocekd implementation when backend api is implemented
    mockedBackendRestCallToRetrieveSpcificUserPoints() {
        return 70;
    }

    modalDialogConfig() {
        let modal = document.getElementById('gamified-modal');
        let span = document.getElementById("gamified-modal-close");

        modal.style.display = "block";

        span.onclick = function () {
            modal.style.display = "none";
        };

        window.onclick = function (event) {
            if (event.target == modal) {
                modal.style.display = "none";
            }
        }
    }

    appendModalHtml() {
        let modalBody = $("body");
        let modalHtml =
            '<div id="gamified-modal">' +
            '<div id="gamified-modal-content">' +
            '<div id="gamified-modal-header">' +
            '<a id="gamified-modal-close">&times;</a>' +
            '<h2>Badges Reward</h2>' +
            '</div><div id="gamified-modal-body"></div>' +
            '<div id="gamified-modal-footer">' +
            '<h3>Be a hero, send Feedback</h3>' +
            '</div></div></div>';
        modalBody.append(modalHtml);
    }
}
