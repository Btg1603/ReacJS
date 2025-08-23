class Rectangle{
    private width: number;
    private height: number;

    constructor(width:number,height:number){
        this.width=width;
        this.height=height;
    }

    get getWidth():number{
        return this.width;
    }
    get getHeight():number{
        return this.height;
    }
    set setWidth(width:number){
        this.width=width;
    }
    set setHeight(height:number){
        this.height=height;
    }   
    Area():number{
        return this.width*this.height;
    }
    Perimeter():number{
        return (this.width+this.height)*2;
    }
}
const rec=new Rectangle(5,10);
console.log(`Chiều rộng: ${rec.getWidth}`);
console.log(`Chiều dài: ${rec.getHeight}`);
console.log(`Diện tích: ${rec.Area()}`);
console.log(`Chu vi: ${rec.Perimeter()}`);
rec.setWidth=15;
rec.setHeight=12;
console.log(`Diện tích: ${rec.Area()}`);
console.log(`Chu vi: ${rec.Perimeter()}`);