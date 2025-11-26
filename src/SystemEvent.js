const ma = new Date();
export class SystemEvent {
    constructor(type, description, time) {
        if (type == "" || description == "") {
            throw new Error("Hiba az adatok bekérésekor (üres)")
        }
        else if (Date(time) > ma) { 
            throw new Error("Idő nem lehet a jövőben")
        }
        this.type = type;
        this.description = description;
        this.time = time;
    }
    toString() {
        return `${this.time.toLocaleString()} - ${this.description}`
    }
}