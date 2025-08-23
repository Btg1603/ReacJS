"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    get getWidth() {
        return this.width;
    }
    get getHeight() {
        return this.height;
    }
    set setWidth(width) {
        this.width = width;
    }
    set setHeight(height) {
        this.height = height;
    }
    Area() {
        return this.width * this.height;
    }
    Perimeter() {
        return (this.width + this.height) * 2;
    }
}
const rec = new Rectangle(5, 10);
console.log(`Chiều rộng: ${rec.getWidth}`);
console.log(`Chiều dài: ${rec.getHeight}`);
console.log(`Diện tích: ${rec.Area()}`);
console.log(`Chu vi: ${rec.Perimeter()}`);
rec.setWidth = 15;
rec.setHeight = 12;
console.log(`Diện tích: ${rec.Area()}`);
console.log(`Chu vi: ${rec.Perimeter()}`);
