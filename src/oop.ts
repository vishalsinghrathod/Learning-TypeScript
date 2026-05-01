class Chai {
    flavour: string;
    Price: number;

    constructor(flavour: string, price: number) {
        this.flavour = flavour;
        this.Price = price
    }
}
const masalaChai = new Chai("ginger", 20)
masalaChai.flavour = "masala"


class hotChai {
    public flavour: string = "masala"
    private secreateIngredients = "Cardamom"

    reveal(){
       return this.secreateIngredients //ok
    }

}
const c = new hotChai()


class Shop{
     protected shopName = "Chai Corner"
}
class Branch extends Shop {
    getName(){
        return this.shopName //ok
    }
}
new Branch().getName()


class walet {
    #balance = 100

    getBalance(){
        return this.#balance
    }
}
const w = new walet()

// readonly property

class Cup {
    readonly capacity: number = 250

    constructor(capacity: number){
        this.capacity = capacity
    }
}

// getter and setter;

class ModernChai{
    private _sugar = 2

    get sugar(){
        return this._sugar
    }

    set sugar(value: number){
      if (value > 5) throw new Error("Too Sweet");
      this._sugar = value
    }
}
const D = new ModernChai()
D.sugar = 3


class EkChai {
    static shopName = "Chaicode caffe"

    constructor(public flavour: string){}
}
console.log(EkChai.shopName);


abstract class Drink {
    abstract make(): void
}
class myChai extends Drink {
    make(){
        console.log("Brewing chai");
        
    }
}




