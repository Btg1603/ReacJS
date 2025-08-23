"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Book {
    constructor(id, title, author) {
        this.id = id;
        this.title = title;
        this.author = author;
    }
    getId() {
        return this.id;
    }
    getTitle() {
        return this.title;
    }
    setTitle(newTitle) {
        this.title = newTitle;
    }
    getAuthor() {
        return this.author;
    }
    setAuthor(newAuthor) {
        this.author = newAuthor;
    }
    getInfo() {
        return `ID: ${this.id}, Tiêu đề: ${this.title}, Tác giả: ${this.author}`;
    }
}
class Library {
    constructor() {
        this.books = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    showBooks() {
        if (this.books.length === 0) {
            console.log("Thư viện hiện đang trống.");
            return;
        }
        console.log("Danh sách sách trong thư viện:");
        this.books.forEach((book) => {
            console.log(book.getInfo());
        });
    }
    deleteBookById(id) {
        const index = this.books.findIndex((book) => book.getId() === id);
        if (index !== -1) {
            this.books.splice(index, 1);
            console.log(`Đã xóa sách có ID ${id} thành công.`);
        }
        else {
            console.log(`Không tìm thấy sách với ID ${id}.`);
        }
    }
    updateBookById(id, newTitle, newAuthor) {
        const book = this.books.find((b) => b.getId() === id);
        if (book) {
            book.setTitle(newTitle);
            book.setAuthor(newAuthor);
            console.log(`Đã cập nhật sách có ID ${id}.`);
        }
        else {
            console.log(`Không tìm thấy sách với ID ${id}.`);
        }
    }
}
const library = new Library();
const book1 = new Book(1, "Lập trình C++", "Nguyễn Văn A");
const book2 = new Book(2, "TypeScript cơ bản", "Trần Thị B");
const book3 = new Book(3, "Java nâng cao", "Lê Văn C");
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.showBooks();
console.log("\n--- Xóa sách ID = 2 ---");
library.deleteBookById(2);
library.showBooks();
console.log("\n--- Cập nhật sách ID = 3 ---");
library.updateBookById(3, "Java siêu cấp", "Nguyễn Văn D");
library.showBooks();
