// function vowel(str){
//     for(let i of str){
//         if(i == 'a' || i=='e' || i=='i' || i=='o' || i=='u'){
//             console.log(i);
//         }
//     }
// }

// let str = prompt("Enter a string");
// vowel(str);

let vowels = (str) => {
    for(let i of str){
        if(i == 'a' || i=='e' || i=='i' || i=='o' || i=='u'){
            console.log(i);
        }
    }
}

let str = prompt("LALAL");
vowels(str);