
const prince = (a,callback)=>{
    console.log(a);
return callback(a)
}
const callback = (a)=>{
    return `hello ${a}`;
}

console.log(prince('Prince',callback))