/**
 * Created by rb25 on 23.09.2017.
 */
import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseAffordance} from "./base_affordancce";

export class BadgeAffordance extends BaseAffordance {

    private badges = [];
    private GAMIFIED_RESOURCE_BADGES_URL = "app/assets/gamified/badges/";

    constructor(gamifiedFeedback: GamifiedFeedback, id: number, flowElementConfig: any) {
        super(gamifiedFeedback, id, flowElementConfig);
        this.configureAffordance();
        this.addTriggerListener();
    }

    configureAffordance() {
        this.badges = this.getFlowElementConfig().badges;
    }

    addTriggerListener() {
        let myClass = this;
        document.body.addEventListener(this.getEventListenerId(), function (event: CustomEvent) {
            myClass.executeAffordance(event)
        }, false);
    }

    executeAffordance(event: CustomEvent) {
        this.appendModalHtml();
        this.modalDialogConfig();

        let totalPoints = this.mockedBackendRestCallToRetrieveSpcificUserPoints();
        let modalBody = $("#gamified-modal-body");
        modalBody.empty();

        for (let i = 0; this.badges.length; i++) {
            let badge = this.badges[i];
            console.info(badge.imageUrl);
            let badgeUrl = this.GAMIFIED_RESOURCE_BADGES_URL + badge.imageUrl;
            console.info(badgeUrl);
            if (totalPoints >= badge.points) {
                let badgeHtml = '<div><img class="gamified-modal-badge" src="' + badgeUrl +
                    '"><span <img class="gamified-modal-text" > ' + badge.text + ' </span></div>';
                modalBody.append(badgeHtml);
            }
        }


    }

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
