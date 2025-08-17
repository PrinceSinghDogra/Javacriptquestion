const greet = function(age,DOB){
    console.log(`The ${age} of ${this.name} and date of birth is ${DOB}`)
}

const obj = {name:"Prince"}
greet.call(obj,25,2000)
greet.apply(obj,[25,2000])
const grret = greet.bind(obj,25,2000)
grret()
obj.greet=greet
obj.greet(25,2000)
