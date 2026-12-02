//Kjo eshte menyra e dyte dhe eshte me Dependency Injection.
//Kete si shembull e kemi tekn NextJS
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
    constructor(private engine: Engine, private wheels: Wheels) { }
    public drive(): string {
        return this.engine.startEngine() + " and " + this.wheels.rotate();
    }
}

const vw = new Golf(new Engine(), new Wheels());
console.log("--vw--", vw.drive());