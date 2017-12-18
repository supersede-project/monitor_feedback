import {IconMechanism} from '../../models/mechanisms/icon_mechanism';
import {IconFeedback} from '../../models/feedbacks/icon_feedback';
import {MechanismView} from '../mechanism_view';


export class IconView implements MechanismView {

    constructor(private iconMechanism:IconMechanism, private dialogId:string) {
        if (iconMechanism.active) {
            var options=this.iconMechanism.getIconElementOptions();
            jQuery('' + this.getSelector()).faceMocion(options);
        }
    }
    
    getPoints():Number {
        return this.iconMechanism.getParameterValue('pointsWorth');
    }

    getSelector():string {
        return "#" + this.dialogId + " #iconMechanism" + this.iconMechanism.id + " .icon-input";
    }

    reset() {
        jQuery('' + this.getSelector()).attr('class','icon-input Selector selectorFace like');
        this.iconMechanism.currentRatingText = "";
        this.iconMechanism.currentRatingValue = "";
    }

    getFeedback():IconFeedback {
        return new IconFeedback(this.iconMechanism.currentRatingValue, this.iconMechanism.id);
    }
}