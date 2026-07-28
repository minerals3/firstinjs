// let x = [23, 56, 90, 78, 98, 56, 97, 96, 92, 54, 34];

// const max = x.filter((val) =>{
//     return val > 90;
// });

// console.log(max);

let n = prompt("Enter a no");
let s = [];

for(let i = 0; i < n; i++){
    s[i-1] = i;
}

const sumall = s.reduce((prev, curr) => {
    return prev + curr;
});

console.log(sumall);

const pro = s.reduce((prev, curr) => {
    return prev * curr;
});

console.log(pro);