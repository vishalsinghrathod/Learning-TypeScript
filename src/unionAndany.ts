let subs: number | string = "1M"

let apiRequestStatus: 'pending' | 'success' | 'error' = 'pending'
   apiRequestStatus = 'success'


let airlineSeat: 'aisle' | 'window' | 'middle' = 'window'
airlineSeat = 'window'

const orders = ['12', '20', '28', '42']

let currentorders: string | undefined;

for(let order of orders){
    if(order === '28'){
        currentorders = order
        break;
    }
}
currentorders = '11'
console.log(currentorders);
