class Car {
    public brand: string;
    public wheels: number;
    public transmission: string;
    public spedometer: number;
    public fuel: string

    constructor(brand: string, wheels: number, transmission: string, spedometer: number, fuel: string) {
        this.brand = brand;
        this.wheels = wheels;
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

    // public createCar(): Car {
    //     return new Car(this.brand, this.wheels, this.transmission, this.spedometer, this.fuel);
    // }

    public createCar(): string {
        return `${this.brand} | ${this.transmission} | ${this.fuel} | ${this.spedometer}km`;
    }
}

const BMW = new Car("BMW", 4, "automatic", 350, "gasoline");
