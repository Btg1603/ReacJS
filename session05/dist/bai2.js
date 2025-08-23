"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Student {
    constructor(id, age, email) {
        this.id = id;
        this.age = age;
        this.email = email;
    }
    printInfo() {
        console.log(`ID: ${this.id}, Tuổi: ${this.age}, Email: ${this.email}`);
    }
}
const student1 = new Student(1, 29, "a@gmail.com");
const student2 = new Student(1, 29, "a@gmail.com");
const student3 = new Student(1, 29, "a@gmail.com");
const students = [
    student1,
    student2,
    student3
];
students.forEach(student => student.printInfo());
