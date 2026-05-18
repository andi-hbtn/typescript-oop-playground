interface Employee {
    firstname: string;
    lastname: string;
    canWork(): void;
}

class Developer implements Employee {
    public firstname: string;
    public lastname: string;

    constructor(firstname: string, lastname: string) {
        this.firstname = firstname;
        this.lastname = lastname;
    }

    public canWork(): void {
        console.log(`${this.firstname} can  write complex solutions `)
    }

    public canDevelope(): string {
        return "This is a great developer"
    }
}

const Tim = new Developer("Tim", "Doe");
console.log("tim---", Tim);