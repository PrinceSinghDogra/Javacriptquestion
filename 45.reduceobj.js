const fruits = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple'];

const fruitCount = fruits.reduce((acc, fruit) => {
    
  acc[fruit] = (acc[fruit] || 0) + 1;  // if fruit not present, start at 0
  return acc;
}, {}); // initial value is an empty object

console.log(fruitCount);