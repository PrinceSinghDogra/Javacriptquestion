var num = new Date()
var month = num.getMonth() + 1
console.log(num.getDate()+"/"+month+"/"+num.getFullYear())
var Day = num.getDay()
if(Day == 1){
    Day='Sunday';
}
else if(Day == 2){
    Day ='Monday'
}
else if(Day == 3){
    Day  = 'Tuesday';
}
else if(Day == 4){
    Day = 'Wednesday';
}
else if(Day == '5'){
    Day = 'Thrusday'
}
else if(Day == '6'){
    Day = 'Friday'
}
else {
    Day == 'Saturday'
}
console.log("Day is :", Day)
console.log("Try programiz.pro");
var Second = num.getSeconds()
var Minute = num.getMinutes()
var Hour = num.getHours()
console.log(Hour+":"+Minute+":"+Second)
if(Hour >= 12){
    Hour = (Hour-12)+'PM'
}
else{
    Hour = (Hour)+"AM"
}
console.log(Hour+":"+Minute+":"+Second)
