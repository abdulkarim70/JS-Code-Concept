function outerFunction(){
    function innerFunction(){

    }
return innerFunction
}
const output=outerFunction()
// console.log(output)
function counter(owner){
    let count=0;
    function increament(){
        count=count+1
        console.log('value of count of',owner, count)
       
    }
    return increament
}

const rahimCounter=counter('rahim')
const karimCounter=counter('karim')
rahimCounter()
rahimCounter()
rahimCounter()
// const count1=counter()
// console.log(count1)
// count1()
// count1()
// count1()