class Book{
    private title:string;
    private author:string;

    constructor(title:string,author:string){
        this.title=title;
        this.author=author;
    }

    public getInfo():string{
        return `Tiêu đề: ${this.title}, Tác giả: ${this.author}`;
    }
}
class Library{
    private books:Book[]=[];

    public addBook(book:Book){
        this.books.push(book);
    }
    public listBook(){
        this.books.forEach((book,index)=>{
            console.log(`${index+1}. ${book.getInfo()}`);
        });
    }
}

const b1=new Book("To Kill a Mockingbird", "Harper Lee");
const b2=new Book("1984", "George Orwell");
const b3=new Book("The Great Gatsby", "F. Scott Fitzgerald");

const library=new Library();
library.addBook(b1);
library.addBook(b2);
library.addBook(b3);
console.log("Danh sách book trong thư viện:\n");
library.listBook();