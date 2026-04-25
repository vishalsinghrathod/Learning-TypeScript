const chaiFlavours: string[] = ["Masala", "Ginger"]
const chaiPrice: number[] = [10, 20]
const rating: Array<number> = [4.5, 5.0]

type chai = {
    name: string,
    price: number
}

const menu: chai[] = [
    { name: "Masala", price: 15 },
    { name: "Adrak", price: 25 }
]

const cities: readonly string[] = ["delhi", "kopa"]
//  cities.push("siliguri")

const table: number[][] = [
    [1, 2, 3],
    [4, 5, 6]
]

// Tuple concept:----

let chaiTuple: [string, number]
chaiTuple = ["Masala", 20]
// chaiTuple = [20, "Masala"] // not allowed
chaiTuple = ["Adrak", 40]

let userInfo: [string, number, boolean?]
userInfo = ["masala", 100]
userInfo = ["masala", 100, true]

const Location: readonly [number, number] = [10.20, 20.50]

const chaiItems: [name: string, price: number] = ["masala", 20]

// Enum concept:-------------

enum CupSize {
    small,
    medium,
    large
}

const size = CupSize.large

enum status {
    Pending = 100,
    Served,
    Cancelled
}

enum chaiType {
    MASALA = "Masala",
    GINGER = "Ginger"
}

function MakeChai(type: chaiType) {
    console.log(`Making: ${type}`);

}
MakeChai(chaiType.GINGER)
// MakeChai("masala")

enum RandomEnum {
    ID = 1,
    NAME = "Raj"
}

const enum Sugars {
    LOW = 1,
    MIDDLE = 2,
    HIGH = 3
}

let t: [string, number] = ["chai", 10]
t.push("extra") 