interface Employee {
    name: string;
    lastname: string;
    is_available: boolean;
}

interface Developer extends Employee {
    years_experience: number;
    code(): void;
    review(): void;
}

const John: Developer = {
    name: "John",
    lastname: "Doe",
    is_available: true,
    years_experience: 8,
    code: function () { console.log("can write clean code with best-practice") },
    review: function () { console.log("can review  code") }
}

console.log("John---", John);