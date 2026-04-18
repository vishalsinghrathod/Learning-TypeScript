function getChai(kind: string | number) {
    if (kind === "string") {
        return `Making ${kind} chai...`
    }
    return `Chai Order: ${kind}`;


}

console.log(getChai("masala"));


function serveChai(msg?: string){
  if(msg){
    return`serving ${msg}`;
  }
  return `serving default masala chai`
}

function orderChai(size: "small" | "medium" | "large"){
  if(size === "small"){
    return`small cutting chai...`
  }
  if(size === "medium" || size === "large"){
    return`make extra chai`
  }
  return `chai order #${size}`

}

type MasalaChai = {type: "masala"; spicelevel: number};
type GingerChai = {type: "ginger"; amount: number};
type ElaichiChai = {type: "elaichi"; aroma: number};

type Chai = MasalaChai | GingerChai | ElaichiChai

function MakeChai(order: Chai){
  switch (order.type) {
    case "masala":
      return `Masala Chai`
      break;
    case "ginger":
      return `Ginger Chai`
      break;
    case "elaichi":
      return `Elaichi Chai`
      break;
  
    default:
      break;
  }
}

function brew(order: "MasalaChai" | "GingerChai"){
      // if("spicelevel" in order){
      //   //
      // }
}