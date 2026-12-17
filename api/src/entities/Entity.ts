export abstract class Entity {
    constructor( base? : any) {
        if (base) {
            Object.assign(this, base);
        }
        }
    }