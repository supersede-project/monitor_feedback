import {Configuration} from "./configuration";
import {GeneralConfiguration} from "./general_configuration";
import {configurationTypes} from "../../js/config";

export class GamifiedFlowConfiguration extends Configuration {

    //triggers:any[];
    //affordances:any[];
    //rewards:any[];
    elements:any[];

    constructor(id: number, elements: any[], generalConfiguration: GeneralConfiguration) {
        //console.log(this);
        super(id, [], configurationTypes.gamifiedFlow, generalConfiguration);
        //this.triggers = elements.filter(element => element.trigger);
        //triggers = generalConfiguration.getParameterValue("trigger");
        //this.affordances = elements.filter(element => element.affordance);
        //this.rewards = elements.filter(element => element.reward);

        this.elements = elements;

       // console.log(this);
    }

    // getTriggers() : any[] {
    //     return this.triggers;
    // }
    //
    // getAffordances() : any[] {
    //     return this.affordances;
    // }
    //
    // getRewards() : any[] {
    //     return this.rewards;
    // }





}
