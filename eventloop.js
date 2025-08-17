setTimeout(()=>{
    console.log("The 1 log");
},"0");


console.log("The 2 log");
function prio(){
    console.log("The 3 log");
}
prio()