class NewCar {
    public brand: string;
    public transmission: string;
    public spedometer: number;
    public fuel: string

    constructor(brand: string, transmission: string, spedometer: number, fuel: string) {
        this.brand = brand;
        this.transmission = transmission;
        this.spedometer = spedometer;
        this.fuel = fuel;
    }
    public startEngine(): void {
        console.log(`${this.brand} engine has started`);
    }

    public stopEnginge(): void {
        console.log(`${this.brand} engine has stoped`);
    }

    protected createCar(): string {
        return `${this.brand} | ${this.transmission} | ${this.fuel} | ${this.spedometer}km`;
    }
}


class VW extends NewCar {
    constructor() {
        super("Golf", "automatic", 250, "gasoline");
    }

    public newGolf(): string {
        return this.createCar();
    }
}

const golf = new VW();
console.log("--golf--", golf.newGolf());