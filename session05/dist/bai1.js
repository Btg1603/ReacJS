"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class vehicle {
    constructor(name, year, company) {
        this.name = name;
        this.year = year;
        this.company = company;
    }
    printInfo() {
        console.log(`Tên xe: ${this.name}, Năm sản xuất: ${this.year}, Hãng: ${this.company}`);
    }
}
const vehicle1 = new vehicle("Civic", 2020, "Honda");
const vehicle2 = new vehicle("Camry", 2022, "Toyota");
vehicle1.printInfo();
vehicle2.printInfo();
