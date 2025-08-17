function findmax(){
    arr = [1,2,3,4,10,6,7]
    let sum=0;
    for(let a = 0 ; a < arr.length ; a++){
        if (sum<arr.length){
            sum = arr.length;
        }

    }
    console.log("Sum of the array.", sum);
    return(sum)
}
console.log(findmax());