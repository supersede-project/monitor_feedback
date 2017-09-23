/**
 * Created by rb25 on 23.09.2017.
 */
import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseAffordance} from "./base_affordancce";

export class BadgeAffordance extends BaseAffordance {

    private badges = [];

    constructor(gamifiedFeedback: GamifiedFeedback, id: number, flowElementConfig: any) {
        super(gamifiedFeedback, id, flowElementConfig);
        this.configureAffordance();
        this.addTriggerListener();
    }

    configureAffordance() {
        this.modalDialog();
        this.badges = this.getFlowElementConfig().badges;
    }

    addTriggerListener() {
        let myClass = this;
        document.body.addEventListener(this.getEventListenerId(), function (event: CustomEvent) {
            myClass.executeAffordance(event)
        }, false);
    }

    executeAffordance(event: CustomEvent) {
        let gamifiedBadgesResourceUrl = "app/assets/gamified/badges/";
        let totalPoints = this.mockedBackendRestCallToRetrieveSpcificUserPoints();
        let modalBody = $("#gamified-modal-body");
        modalBody.empty();

        for (let i = 0; this.badges.length; i++) {
            let badge = this.badges[i];
            let badgeUrl = gamifiedBadgesResourceUrl + badge.imageUrl;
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

    modalDialog() {
        let modal = document.getElementById('gamified-modal');
        let btn = document.getElementById("myBtn");
        let span = document.getElementById("gamified-modal-close");

        btn.onclick = function () {
            modal.style.display = "block";
        };

        span.onclick = function () {
            modal.style.display = "none";
        };

        window.onclick = function (event) {
            if (event.target == modal) {
                modal.style.display = "none";
            }
        }
    }
}
