// Kjo eshte menyra e pare dhe quhet Compositions.

class Wheels {

    public rotate(): string {
        return "wheels start to rotates"
    }
}

class Engine {

    public startEngine(): string {
        return "Engine has started";
    }

    public stopEngine(): string {
        return "Engine has stoped";
    }
}

class Golf {

    public wheels = new Wheels();
    public engine = new Engine();

    public drive(): string {
        return this.engine.startEngine() + " and " + this.wheels.rotate();
    }
}

const vw = new Golf();
console.log("--vw--", vw.drive());


