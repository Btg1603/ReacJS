class Student{
    id:number;
    age:number;
    email:string;

    constructor(id:number,age:number,email:string){
        this.id=id;
        this.age=age;
        this.email=email;
    }

    printInfo():void{
        console.log(`ID: ${this.id}, Tuổi: ${this.age}, Email: ${this.email}`);
    }
}
const student1=new Student(1,29,"a@gmail.com");
const student2=new Student(1,29,"a@gmail.com");
const student3=new Student(1,29,"a@gmail.com");
const students: Student[] = [
    student1,
    student2,
    student3
];
students.forEach(student => student.printInfo());