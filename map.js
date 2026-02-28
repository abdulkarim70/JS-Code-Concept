const numbers=[1,2,3,4,5,6];
// const doubled=[]
// for(let number of numbers){
//    doubled.push (number*2)
  
// }
//  console.log(doubled)
// const doubleIt=number=>number*2; //this is a function
// const double=numbers.map(doubleIt) //make double by calling doubleIt function and use map method
// console.log(double);
// using short method
const doubled=numbers.map(number=>number*2);
// console.log(doubled)

const square= numbers.map(num=>num*num)
// console.log(square);
const friends=['rahim', 'rarim', 'jabbar', 'manik']
const firstLetter= friends.map(frd=> frd[0].toUpperCase())
// console.log(firstLetter)
const products=[
    
    { name: 'laptop', price:40000},
    { name: 'Mobile', price:20000},
    { name: 'Table', price:15000}


]
const prices= products.map(pd=>pd.price)
// console.log(prices)//Map Function
const eachF= products.forEach(pd=>pd.name) ///for each
console.log(eachF)