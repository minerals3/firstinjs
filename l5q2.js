// let r = [1,2,3,4,5];
// r.forEach((val) => {
//     console.log(val*val);
// });

//print largest no
let a = [3,837,89732,99327,67536,213];

const op = a.reduce((acc, curr) => {
    return acc > curr ? acc : curr;
});

console.log(op);