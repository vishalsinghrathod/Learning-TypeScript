type chaiOrder = {
    type: string;
    sugar: number;
    strong: boolean;
};

function makeChai(order: chaiOrder) {
    console.log(order);

}

function serveChai(order: chaiOrder) {
    console.log(order);

}

interface cupSize {
    size: "small" | "large"
}


class Chai implements cupSize {
    size: "small" | "large" = "large"
}  

//

type BaseChai = {teaLeaves: number};
type Extra = {Masala: number}

type MasalaChai = BaseChai & Extra;

const cup: MasalaChai = {
    teaLeaves: 2,
    Masala: 1
}
// both property add karna hoga


//
type User = {
    username: string,
    bio?: string
}

const u1: User = {username: "Vishal"}
const u2: User = {username: "Vishal", bio: "vishal.ai"}
// koe ek v chal jayega

// 
type config = {
   readonly appName: string
    version: number
}

const cfg: config = {
    appName: "MasterJI",
    version: 1
}

// cfg.appName = "vishal" 
// readonly property main re-define nhi kar sakte if once you have assigned.  