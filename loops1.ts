//3) Create a new array that contains each number squared.
//4) Create a new array that contains each number multiplied by 2.



const number :number[] =[10,13,20,25,38,35,40 ];


let NewarraiGr25 : number[] = number.filter(num => num >= 25);
 
//console.log(NewarraiGr25);

let NewArraiDBy5 : number[] = number.filter(num => num % 5==0)
//console.log(NewArraiDBy5) ;

let NewArriSqed : number[] = number.map(num => num * num );
//console.log(NewArriSqed);

let NewArriMuBy2 : number[] = number.map(num=> num*2);
//console.log(NewArriMuBy2);


// 5) Filter the numbers that are greater than or equal to 20 and then square each of them.
// 6) Filter the numbers that are divisible by 5 and then multiply each of them by 3.

let NewAG20andSq : number[] = number.filter(num => num>=20).map(num => num * num);
//console.log(NewAG20andSq);

let NewAariBy3 : number[] = number.filter(num=> num% 5 ==0 ).map(num=> num*3);
console.log(NewAariBy3);