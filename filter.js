const numbers=[1,2,3,4,5,6];
const evebNumber=numbers.filter(num=> num%2===0)
const friends= ['muntaha', 'sabrina', 'mriyanka','smmahbub']
const nameSt=friends.filter(frd=>frd[0]==='m')
// console.log(nameSt)
const result=friends.filter(frd=> frd.length%2===0)

// console.log(result)
// console.log(evebNumber)
const students=[

    {name:'Rakib', age:25},
    {name:'sakib', age:25},
    {name:'Maakib', age:65},
    {name:'Pakib', age:35}
]
const old=students.filter(student=> student.age>=60);
console.log(old)