//[1]

// let result = Number('123') + 7
// console.log(result);

//[2]

// function check(val){
//    if(!val){
//     return "Invalid"
//    }
//    return "valid"
// }
// console.log(check(0));

//[3]

// for(let i=1;i<=10;i++){
//     if(i%2==0)
//         continue;
//     console.log(i)
// }

//[4]

// let arr =[1, 2, 3, 4, 5]
// let result=arr.filter((ele)=>ele%2==0)
// console.log(result);

//[5]

// let arr1=[1, 2, 3]
// let arr2=[4, 5, 6]
// let arr3=[...arr1,...arr2]
// console.log(arr3);

//[6]

// function getDay(num) {
//   let day;
//   switch (num) {
//     case 1:
//       day = "Sunday";
//       break;
//     case 2:
//       day = "Monday";
//       break;
//     case 3:
//       day = "Tuesday";
//       break;
//     case 4:
//       day = "Wednesday";
//       break;
//     case 5:
//       day = "Thursday";
//       break;
//     case 6:
//       day = "Friday";
//       break;
//     case 7:
//       day = "Saturday";
//       break;
//     default:
//       day = "Invalid number";
//   }
//   return day;
// }
// console.log(getDay(2));

//[7]

// let arr =["a", "ab", "abc"]
// let result=arr.map((ele)=>ele.length)
// console.log(result);

//[8]

// function check(num){
//   if(num%3==0 && num%5==0)
//     return 'Divisible by both'
//   else
//     return ' Not Divisible by both'
// }
// console.log(check(15));

//[9]

// let squre = (ele)=>Math.pow(ele,2)    ////or) let squre = (ele)=>ele**2
// console.log(squre(5));

//[10]

// function distruct({name,age}){
//   return `${name} is ${age} years old`
// }
// const person = {name: 'John', age: 25}
// console.log(distruct(person));

//[11]

// function add(...data){
//   let sum = data.reduce((pre,curr)=>pre+curr,0)
//   return sum;
// }
// console.log(add(1, 2));
// console.log(add(1, 2,3));
// console.log(add(1, 2, 3, 4, 5));

//[12]

// function State(degree) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (degree >= 50) {
//         resolve("success");
//       } else {
//         reject("fail");
//       }
//     }, 3000);
//   });
// }

// State(70)
//   .then((msg) => {
//     console.log(msg);
//   })
//   .catch((error) => {
//     console.log(error);
//   });

//[13]

// function calculate(data) {

// //  let max = data.reduce((pre,curr)=>Math.max(pre,curr),0)    //first solution
// //  return max

//   let max = 0;                                      //second solution
//   for (let i = 0; i < data.length; i++) {
//     if (data[i] > max) {
//       max = data[i];
//     }
//   }
//   return max;
// }
// let arr = [1, 3, 7, 2, 4];
// console.log(calculate(arr));

//[14]

// function Keys(object){
//   return Object.keys(object)
// }
// console.log(Keys({name: "John", age: 30}));

//[15]

// function Split(str){
//   return str.split(' ')
// }
// console.log(Split("The quick brown fox"));
