"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Animal {
    constructor(name, age, species) {
        this.name = name;
        this.age = age;
        this.species = species;
    }
    getName() {
        return this.name;
    }
    setName(newName) {
        this.name = newName;
    }
    getAge() {
        return this.age;
    }
    setAge(newAge) {
        if (newAge >= 0) {
            this.age = newAge;
        }
        else {
            console.log("Tuổi không hợp lệ!!!");
        }
    }
    speak() {
        console.log(`${this.name} phát ra âm thanh chung...`);
    }
    getInfo() {
        return `Tên: ${this.name}, Tuổi: ${this.age}, Loài: ${this.species}`;
    }
}
class Dog extends Animal {
    constructor(name, age, breed) {
        super(name, age, "Chó");
        this.breed = breed;
    }
    speak() {
        console.log(`${this.breed} kêu: Woof!`);
    }
    getInfo() {
        return super.getInfo() + `, Giống: ${this.breed}`;
    }
}
class Cat extends Animal {
    constructor(name, age, breed) {
        super(name, age, "Cat");
        this.breed = breed;
    }
    speak() {
        console.log(`${this.getName()} (Mèo ${this.breed}) kêu: Meow!`);
    }
    getInfo() {
        return super.getInfo() + `, Giống: ${this.breed}`;
    }
}
class Rabbit extends Animal {
    constructor(name, age, breed) {
        super(name, age, "Rabbit");
        this.breed = breed;
    }
    speak() {
        console.log(`${this.getName()} (Thỏ ${this.breed}) kêu: Squeak!`);
    }
    getInfo() {
        return super.getInfo() + `, Giống: ${this.breed}`;
    }
}
const dog = new Dog("Lucky", 3, "Husky");
const cat = new Cat("Mimi", 2, "Anh lông ngắn");
const rabbit = new Rabbit("Bunny", 1, "Thỏ trắng");
// In thông tin ban đầu
console.log("=== Thông tin ban đầu ===");
console.log(dog.getInfo());
console.log(cat.getInfo());
console.log(rabbit.getInfo());
// Thể hiện đa hình (polymorphism)
console.log("\n=== Các con vật lên tiếng ===");
dog.speak();
cat.speak();
rabbit.speak();
// Cập nhật thông tin
console.log("\n=== Sau khi cập nhật ===");
dog.setAge(4);
cat.breed = "Mèo Ba Tư";
rabbit.setName("Snow");
console.log(dog.getInfo());
console.log(cat.getInfo());
console.log(rabbit.getInfo());
