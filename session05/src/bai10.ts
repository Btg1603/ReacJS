class Book {
  private id: number;
  private title: string;
  private author: string;

  constructor(id: number, title: string, author: string) {
    this.id = id;
    this.title = title;
    this.author = author;
  }


  public getId(): number {
    return this.id;
  }


  public getTitle(): string {
    return this.title;
  }

  public setTitle(newTitle: string): void {
    this.title = newTitle;
  }


  public getAuthor(): string {
    return this.author;
  }

  public setAuthor(newAuthor: string): void {
    this.author = newAuthor;
  }

  public getInfo(): string {
    return `ID: ${this.id}, Tiêu đề: ${this.title}, Tác giả: ${this.author}`;
  }
}

class Library {
  private books: Book[] = [];


  public addBook(book: Book): void {
    this.books.push(book);
  }


  public showBooks(): void {
    if (this.books.length === 0) {
      console.log("Thư viện hiện đang trống.");
      return;
    }
    console.log("Danh sách sách trong thư viện:");
    this.books.forEach((book) => {
      console.log(book.getInfo());
    });
  }


  public deleteBookById(id: number): void {
    const index = this.books.findIndex((book) => book.getId() === id);
    if (index !== -1) {
      this.books.splice(index, 1);
      console.log(`Đã xóa sách có ID ${id} thành công.`);
    } else {
      console.log(`Không tìm thấy sách với ID ${id}.`);
    }
  }


  public updateBookById(id: number, newTitle: string, newAuthor: string): void {
    const book = this.books.find((b) => b.getId() === id);
    if (book) {
      book.setTitle(newTitle);
      book.setAuthor(newAuthor);
      console.log(`Đã cập nhật sách có ID ${id}.`);
    } else {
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
