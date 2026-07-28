// let c = 0;
// function vowel(str){
//     for(let i of str){
//         if(i == 'a' || i=='e' || i=='i' || i=='o' || i=='u'){
//             c++;
//         }
//     }
//      return c;
// }

// let str = prompt("Enter a string");
// console.log(vowel(str));

let c = 0;
let vowels = (str) => {
    for(let i of str){
        if(i == 'a' || i=='e' || i=='i' || i=='o' || i=='u'){
            c++;
        }
    }
    return c;
};

let str = prompt("LALAL");
let vo = vowels(str);
console.log(vo);