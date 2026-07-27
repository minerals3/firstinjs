let userName = prompt("Enteer you full name(no space)");
let len = userName.length;
userName = userName.toLowerCase();
let a= `@${userName}${len}`;
console.log(a);