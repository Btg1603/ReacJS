class Employee{
    name:string;
    protected company:string;
    private phone:number;

    constructor(name:string, company:string, phone:number){
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    get Phone(): number {
        return this.phone;
    }
    printfInfo(): void {
        console.log(`Tên: ${this.name}, Công ty: ${this.company}, Số điện thoại: ${this.Phone}`);
    }
}
const employee1 = new Employee("Nguyen Van A", "ABC Corp", 123456789);
employee1.printfInfo();