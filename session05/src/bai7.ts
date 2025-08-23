import promptSync from "prompt-sync";
const prompt = promptSync();

class Book {
    private title: string;
    private author: string;
    private id: number;

    public static nextID = 0;

    constructor(title: string, author: string) {
        this.title = title;
        this.author = author;
        this.id = Book.nextID++;
    }
    set setTitle(title: string) {
        this.title = title;
    }
    set setAuthor(author: string) {
        this.author = author;
    }

    public getInfo() {
        return `ID: ${this.id}, Tiêu đề: ${this.title}, Tác giả: ${this.author}`
    }
}
class Library {
    private books: Book[] = [];

    public addBook(book: Book) {
        this.books.push(book);
    }

    public listBook() {
        this.books.forEach((book) => {
            console.log(`${book.getInfo()}`);
        })
    }
    public updateByID() {
        const id = Number(prompt("Nhập ID bạn muốn sửa: "));
        if (id < 0 || id > this.books.length) {
            console.log("ID không hợp lệ!!!");
            return;
        } else {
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

