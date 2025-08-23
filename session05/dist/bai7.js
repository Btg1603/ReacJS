"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const prompt_sync_1 = __importDefault(require("prompt-sync"));
const prompt = (0, prompt_sync_1.default)();
class Book {
    constructor(title, author) {
        this.title = title;
        this.author = author;
        this.id = Book.nextID++;
    }
    set setTitle(title) {
        this.title = title;
    }
    set setAuthor(author) {
        this.author = author;
    }
    getInfo() {
        return `ID: ${this.id}, Tiêu đề: ${this.title}, Tác giả: ${this.author}`;
    }
}
Book.nextID = 0;
class Library {
    constructor() {
        this.books = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    listBook() {
        this.books.forEach((book) => {
            console.log(`${book.getInfo()}`);
        });
    }
    updateByID() {
        const id = Number(prompt("Nhập ID bạn muốn sửa: "));
        if (id < 0 || id > this.books.length) {
            console.log("ID không hợp lệ!!!");
            return;
        }
        else {
            console.log(`Thông tin sách bạn muốn sửa: 
${this.books[id].getInfo()}`);
            const newtitle = prompt("Nhập tiêu đề mới: ");
            const newauthor = prompt("Nhập tác giả mới: ");
            this.books[id].setTitle = newtitle;
            this.books[id].setAuthor = newauthor;
            console.log(`Thông tin sách sau khi sửa: 
${this.books[id].getInfo()}`);
        }
    }
}
const b1 = new Book("To Kill a Mockingbird", "Harper Lee");
const b2 = new Book("1984", "George Orwell");
const b3 = new Book("The Great Gatsby", "F. Scott Fitzgerald");
const library = new Library();
library.addBook(b1);
library.addBook(b2);
library.addBook(b3);
console.log("Danh sách book trong thư viện:\n");
library.listBook();
library.updateByID();
console.log("Danh sách book trong thư viện sau khi sửa:\n");
library.listBook();
