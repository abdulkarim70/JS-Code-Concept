const students=[

    {name:'Rakib', age:25},
    {name:'Rabbi', age:25},
    {name:'Maakib', age:65},
    {name:'Pakib', age:35}
]
const studientFind=students.find(std=> std.name[0]==='R')
console.log(studientFind)