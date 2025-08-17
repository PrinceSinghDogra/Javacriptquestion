const success = (message) =>{
    console.log("Success",message)
}
const failure = (message) => {
    console.log("failure",message)
}

const callback = (successfunc,failurefunc,a,b) =>{
    const ans = a+b;
    if(ans){
        successfunc(ans)
    }
    else{
        failurefunc(ans)
    }
}
callback(success,failure,4,5)