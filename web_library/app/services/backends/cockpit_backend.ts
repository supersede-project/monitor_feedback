import {Backend} from './backend';


export class CockpitBackend implements Backend {

    list(callback:(data:any) => void): void {
        callback(window.cpPreview.all());
    }

    retrieve(id:number, callback:(data:any) => void): void {
        callback(window.cpPreview.current(id));
    }

    create(object:any, callback?:(data:any) => void): void {
        
    }

    update(id:number, attributes:{}, callback?:(data:any) => void): void {

    }

    destroy(id:number, callback?:(data:any) => void): void {

    }
}