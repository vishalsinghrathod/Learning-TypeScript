function MakeChai(type: string, cups: number){
    console.log(`Making ${cups} cups of ${type}`);

}
MakeChai("Masala", 2);



function getChaiPrice():number {
    return 25
}



function MakeOrder(order: string){
     if (!order) return null
     return order
}



function logChai(): void{
    console.log("Chai is Ready");
}



// function orderChai(type?: string){
    
// }



function orderChai(type: string = "Masala chai"){

}


function createChai(order: {
    type: string;
    sugar: number;
    size: "small" | "large"
}): number{
    return 4
}