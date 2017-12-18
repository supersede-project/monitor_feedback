import {Parameter} from './parameters/parameter';
import {Mechanism} from './mechanism';
import i18n = require('i18next');


export class IconMechanism extends Mechanism {
    currentRatingValue:string = "";
    currentRatingText:string = "";

    constructor(id: number, type:string, active:boolean, order?:number, canBeActivated?:boolean, parameters?:Parameter[]) {
        super(id, type, active, order, canBeActivated, parameters);
    }

    getIconElementOptions(): {} {
        var iconMechanismObject = this;

        return {
            emotions: [{
                "emotion": "like",
                "emotionText": i18n.t("icon.like")
            }, {
                "emotion": "love",
                "emotionText": i18n.t("icon.love")
            }, {
                "emotion": "angry",
                "emotionText": i18n.t("icon.angry")
            }, {
                "emotion": "funny",
                "emotionText": i18n.t("icon.funny")
            }, {
                "emotion": "sad",
                "emotionText": i18n.t("icon.sad")
            }, {
                "emotion": "wow",
                "emotionText": i18n.t("icon.wow")
            }],
            pointsWorth: this.getParameterValue('pointsWorth'),
            callback: function ($element) {
                iconMechanismObject.currentRatingText = $element.attr('emotion-description');
                iconMechanismObject.currentRatingValue = $element.attr('class');
            }
        };
    }

    getContext(): any {
        return {
            title: this.getParameterValue('title'),
            boxWidth: this.getParameterValue('boxWidth') || '100%',
            boxPaddingLeft: this.getParameterValue('boxPaddingLeft') || '0',
            boxPaddingRight: this.getParameterValue('boxPaddingRight') || '20px'
        }
    }
}