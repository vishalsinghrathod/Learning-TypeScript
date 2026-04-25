let tea: {
    name: string,
    price: number,
    isHot: boolean
}

tea = {
    name: "Ginger Tea",
    price: 25,
    isHot: true
}

//-----------------------------------------------------

type Chai = {
    name: string;
    price: number;
    isHot: boolean;
}
const updateChai = (updates: Partial<Chai>) => {
     console.log("updating chai with", updates);
     
}
updateChai({price: 25});
updateChai({isHot: false});
updateChai({});

//---------------------------------------------------

type chaiOrder = {
    name?: string;
    quantity?: number;
}
const placeOrder = (order: Required <chaiOrder>) => {
    console.log(order);
    
}
placeOrder({
    name: "Masala Tea",
    quantity: 25
})


//----------------------------------------------------------

type Tea = {
   name: string;
   price: number;
   isHot: boolean;
   ingridients: string[]
}

type BasicChaiInfo = Pick<Tea, "name" | "price">;

const chaiInfo: BasicChaiInfo = {
    name: "Lemon Chai",
    price: 30
}


