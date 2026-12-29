function calculateAverage(m1,m2,m3){
    const total = m1+m2+m3;
    return total;
}
const average = calculateAverage(90,98,97);
console.log(average);


//square
function calculateSquare(number){
    const square = number*number;
    return square
}
const result = calculateSquare(9);
console.log(result);
//fruits
//let fruits = ["APple", "banana","guava"];
//console.log(fruits);
//console.log(fruits[0]);
//console.log(fruits[1]);
//console.log(fruits[2]);
// push
let fruits = ["APple", "banana","guava"];
fruits.push("JackFruit");
fruits.unshift("papaya");
console.log(fruits);
fruits.pop(fruits[0]);
console.log(fruits);
//array.splice(start,del,"word");
let colors = ["red","blue","black"];
colors.splice(1,1,"pink");
console.log(colors);
let numbers = [10,20,30,40,50];
let part = numbers.slice(1,4);
console.log("After slicing",part);
console.log("Before slicing",numbers);
console.log(numbers.includes(50));
console.log(numbers.indexOf(30));
let value = [1,3,6,50,5]
console.log(value.lastIndexOf(5));