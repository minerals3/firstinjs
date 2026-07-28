let comp = ["Bloomberg", "Microsoft", "Uber", "Google", "IBM", "Netflix"]
for(let i of comp){
    console.log(i);
}
comp.shift();
comp.splice(2,0,"Ola");
comp.push("Amazon");
for(let i of comp){
    console.log(i);
}