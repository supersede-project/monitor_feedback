export class IconFeedback {
    rating:string="";
    mechanismId:number;

    constructor(rating:string, mechanismId:number) {
        if (rating != undefined) {
            this.rating = rating;
        }
        this.mechanismId = mechanismId;
    }
}

