class Vehicle{
    public name:string;
    protected year:number;
    private company:string;
    public readonly id:number;

    constructor(id:number, name:string, year:number, company:string){
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }

      public printInfo(): void {
    console.log(`ID: ${this.id}`);
    console.log(`Tên: ${this.name}`);
    console.log(`Năm sản xuất: ${this.year}`);
    console.log(`Hãng: ${this.company}`);
  }
}
const car=new Vehicle(1, "Civic", 2020, "Honda");
car.printInfo();
console.log(`Tên xe (public): ${car.name}`);
// console.log(car.year); vì là protected
// console.log(car.company); vì là private
// car.id=1; vì readonly
