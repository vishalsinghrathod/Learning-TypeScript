interface Chai {
    flavor: string;
    price: number;
    milk?: boolean;
}
const masala: Chai = {
    flavor: "masala",
    price: 25
}


interface Shop {
    readonly id: number;
    name: string;
}
const s: Shop = {id: 1, name: "Chai Code"}
// Shop.id = 2 -can't update


interface DiscountCalculator{
    (price: number): number;
}
const apply50: DiscountCalculator = (p) => p*0.5

interface TeaMachine{
    start(): void;
    stop(): void
}
const machine: TeaMachine = {
    start(){
        console.log("start");
        
    },
    stop(){
        console.log("stop");
        
    }
}

interface chaiRatings{
  [flavor: string]: number;
}

const rating: chaiRatings = {
    masala: 4.5,
    ginger: 5.2
}

// Merging Features:---

interface User{
    name: string;
}
interface User{
    age: number;
}

const u: User = {
    name: "vishal",
    age: 26
}

// another way:------

interface A {a: string}
interface B {b: string}

interface C extends A, B {}