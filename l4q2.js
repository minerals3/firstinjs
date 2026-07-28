let ar = [250, 645, 300, 900, 50];
for(let i in ar){
    ar[i] = ar[i]*0.90;
}
for(let i of ar){
    console.log(i);
}