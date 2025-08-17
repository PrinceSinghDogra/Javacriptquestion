// Online Javascript Editor for free
// Write, Edit and Run your Javascript code using JS Online Compiler
function SumOfArray(){
    arr = [1,2,3,4,[2,5],{ a: 4, b: { c: 5 }, d: [6, "7"] }]
    let a = 0
    function CheckAndSumValue(value){
        if(typeof value === "number")
        {
            a = a+ value;
        }
        else if(typeof value === "string"){
            
            a = a+ Number(value);
        }
        else if(Array.isArray(value)){
            value.forEach(CheckAndSumValue)
        }
        // else if(typeof value === "object" && value !== null){
        //     Object.values(value).forEach(CheckAndSumValue)
        // }
        else if(typeof value=== "object" && value !== null){
            Object.values(value).forEach(CheckAndSumValue)
        }
    }
    arr.forEach(CheckAndSumValue)
    return a
    
}
console.log(SumOfArray())
