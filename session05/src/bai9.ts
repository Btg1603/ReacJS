class Animal{
    private name:string;
    protected age:number;
    public species:string;

    constructor(name: string,age:number,species:string){
        this.name=name;
        this.age=age;
        this.species=species;   
    }

    public getName():string{
        return this.name;
    }
    public setName(newName: string): void {
        this.name = newName;
    }
    public getAge():number{
        return this.age;
    }
    public setAge(newAge:number):void{
        if(newAge>=0){
            this.age=newAge;
        }else{
            console.log("Tuổi không hợp lệ!!!");
            
        }
    }

    public speak():void{
        console.log(`${this.name} phát ra âm thanh chung...`);
    }
    public getInfo(){
        return `Tên: ${this.name}, Tuổi: ${this.age}, Loài: ${this.species}`;
    }
}

class Dog extends Animal{
    public breed:string;

    constructor(name:string,age:number,breed:string){
        super(name,age,"Chó");
        this.breed=breed;
    }

    public speak():void{
        console.log(`${this.breed} kêu: Woof!`);
    }
    public getInfo():string{
        return super.getInfo()+`, Giống: ${this.breed}`;
    }
}

class Cat extends Animal {
  public breed: string;

  constructor(name: string, age: number, breed: string) {
    super(name, age, "Cat");
    this.breed = breed;
  }

  public speak(): void {
    console.log(`${this.getName()} (Mèo ${this.breed}) kêu: Meow!`);
  }

  public getInfo(): string {
    return super.getInfo() + `, Giống: ${this.breed}`;
  }
}


class Rabbit extends Animal {
  public breed: string;

  constructor(name: string, age: number, breed: string) {
    super(name, age, "Rabbit");
    this.breed = breed;
  }

  public speak(): void {
    console.log(`${this.getName()} (Thỏ ${this.breed}) kêu: Squeak!`);
  }

  public getInfo(): string {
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