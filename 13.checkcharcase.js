let character = 'P'
console.log(character);
const prince = (character) =>{
 if(character >= 'a' && character <= 'z'){
    console.log(`It is a lowercase ${character}`);
 }
 else if(character >= 'A' && character <= 'Z'){
    console.log(` It is a Uppercase ${character}`)
 }
}
prince(character)   