/**
 * Created by rb25 on 23.09.2017.
 */
import {GamifiedFeedback} from "../../../gamified_feedback";
import {BaseAffordance} from "../affordance/base_affordancce";
import {BaseReward} from "./base_reward";

export class BadgeReward extends BaseReward {

    private badges = [];
    private GAMIFIED_RESOURCE_BADGES_URL = "app/assets/gamified/badges/";

    constructor(gamifiedFeedback: GamifiedFeedback, flowId: String, flowElementConfig: any) {
        super(gamifiedFeedback, flowId, flowElementConfig);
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

    show() { 
        let totalPoints = this.mockedBackendRestCallToRetrieveSpcificUserPoints();
        this.badges = this.getFlowElementConfig().badges;
        let base = this.GAMIFIED_RESOURCE_BADGES_URL;
        let badgesHtml = this.badges.map(b => {
            return'<div><img class="gamified-modal-badge" src="' + base + b.imageUrl + '"><span <img class="gamified-modal-text" > ' + b.text + ' </span></div>';
        }).join('');
        this.appendModalHtml(badgesHtml);
        this.modalDialogConfig();
    }

    // TODO change mocekd implementation when backend api is implemented
    // you really had no clue how to do this had you? but asking specifically and thereby showing you don't know was to much,
    // fuck you from all of my heart <3
    mockedBackendRestCallToRetrieveSpcificUserPoints() {
        return 70;
    }

    modalDialogConfig() {
        let modal = $('#gamified-modal').css('display', 'block');

        $('#gamified-modal-close').click( ev => modal.remove());

        $(window).click( ev => ev.target == modal && modal.remove());
    }

    appendModalHtml(badges) {
        let modalBody = $("body"); 
        let modalHtml =
            '<div id="gamified-modal">' +
            '<div id="gamified-modal-content">' +
            '<div id="gamified-modal-header">' +
            '<a id="gamified-modal-close">&times;</a>' +
            '<h2>Badges Reward</h2>' +
            '</div><div id="gamified-modal-body">'+
                badges
                +'</div>' +
            '<div id="gamified-modal-footer">' +
            '<h3>Be a hero, send Feedback</h3>' +
            '</div></div></div>';
        modalBody.append(modalHtml);
    }
}
