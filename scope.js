const pi=3.14

function add(a,b){
    const factor=0.5;
    const result=(a+b)*factor+pi 
    const total=doubleIt(result)
    const value=addTwo(total)
    function addTwo(num){
return num+2
  }
  return value
  console.log(value)
}
function doubleIt(num){
    return num*2
}



const sum= add(5,6)
// console.log(sum)
const multiply=(a,b)=>{
    
    const result=a*b 
    return result
}
const result= multiply(5,6)
console.log(result)
