arr = [1,2,3,4,[2,5],{ a: 4, b: { c: 5 }, d: [6, "7"] }]
    let a = 0;
function SumofArray(value){
    typeof value === "number" ? a=a+value: 
    typeof value === "string"?
    a = a+ Number(value): typeof value ==="object" && value !== "null"? 
    Object.values(value).forEach(SumofArray): Array.isArray(value)?value.forEach(SumofArray):
    "null";
    
}

arr.forEach(SumofArray);
document.getElementById("result").textContent = a;
console.log(a)
console.log(window.Object)