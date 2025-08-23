"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Employee {
    constructor(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    get Phone() {
        return this.phone;
    }
    printfInfo() {
        console.log(`Tên: ${this.name}, Công ty: ${this.company}, Số điện thoại: ${this.Phone}`);
    }
}
const employee1 = new Employee("Nguyen Van A", "ABC Corp", 123456789);
employee1.printfInfo();
