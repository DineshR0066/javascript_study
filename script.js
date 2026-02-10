// function fn(){
//     let a = 20;
//     function fn2(){
//         let a = 15;
//         console.log(a); // logs 15
//     }
//     fn2();
//     console.log(a); // logs 20
// }
// fn();

// function fun(){
//     console.log(msg);
// }
// fun()
// let msg = "hello" // gives error because it is called before initialization

// function fun(){
//     console.log(msg);
// }
// fun()
// var msg = "hello" // gives "undefined" as output, because it is called before initialization

// function fun(){
//     console.log(msg);
// }

// let msg = "hello" 
// fun() // gives hello as output since it is global variable and called after initialization

// function fn () {
//     console.log(val) // undefined
//     var val = 121
//     console.log(val) // 121
// }
// fn()

// function fn (a){
//     var a = 2
//     console.log(a) // logs 2 
// }
// fn(1);

// function fn (a){
//     var a  = 2
//     console.log(a) // logs 2 
// }
// fn(1);

// function fn (a){
//     console.log(a) // logs 1
//     var a = 2
//     console.log(a) // logs 2 
// }
// fn(1);

// var a = b
// var b = 'A'
// console.log(a, b); // logs  undefined A

// function fn(){
//     var a = b = 2 // here b will be leaked as global variable
//     console.log(a, b) // logs 2 2
// }
// fn ()
// console.log(b); // logs 2

// function fn (){
//     let a = 20 
//     function fn1 (){
//          let a = 30 
//         console.log(a) // logs 30
//     }
//     fn1()
//     console.log(a) // logs 20
// }
// fn()

// function fn (){
//     var a = 20 
//     function fn1 (){
//         var a = 30 
//         console.log(a) // logs 30
//     }

//     console.log(a) // logs 20
//     fn1()
// }
// fn()

// function fn(){
//     var x = 10 
//     if( x ){
//         let x = x + 10 //due to lexical environment x will not be used before initialized
//         console.log(x)
//     }
//     console.log(x)
// }
// fn()

// default parameter

// function add (a, b) {
//     return a+b;
// }
// console.log(add(2)) // logs NaN 
// console.log(add(2,2)) // logs 4 

//to avoid the above problem default params is used

//  function add (a = 0, b = 0) {
//     return a+b;
// }
// console.log(add())// logs 0
// console.log(add(2)) // logs 2
// console.log(add(2,2)) // logs 4 

//function can be declared as default argument
// function callit(thing  = something()){
//     return thing;
// }
// let noOfTimesCalled = 0;
// function something(){
//     noOfTimesCalled += 1;
//     return noOfTimesCalled;
// }
// console.log(callit()); //1
// console.log(callit()); //2
// console.log(callit()); //3

// // argument object
// function argObject(arr){
//     console.log(arguments[0]); // logs 1
//     console.log(arguments[1]); // logs 2
//     console.log(arguments[10]); //logs undefined
// }
// argObject(1 , 2);

 // logs 20 instead 10 because of lexical environmen
//unnamed function expression
// let fruit = ["apple", "banana", "orange"]
// fruit.map(function(item, index){
//     console.log(`${index} : ${item}`);
// });

//named function 
// let fruit = ["apple", "banana", "orange"];
// function arrayMap(item, index){
//     console.log(`${index} : ${item}`); // maps element to the index
// }
// fruit.map(arrayMap)

// HOF passing function as argument
// function fn(greet, name) {
//     console.log(greet(), msg)
// }
// function

//return function from function
// function outside() {
//     function inside() {
//         return function helloWorld(str) {
//             return str
//         }
//     }
//     return inside
// }
// const f1 = outside()
// const f2 = f1()
// const f3 = f2('hiii')
// console.log(f3);


// Arrow function
// const func = (a, b) => a+b ;
// console.log(func(1,2));

// IIFE without parameters
// (function(){
//     console.log("HelloWorld");
// })();

// IIFE with parameters
// (function(a){
//     console.log("hello",a);
// })("HI");

// IIFE using arrow function
// (()=>{
//     console.log("Hello World");
// })();

// THIS keyword
// const video = {
//     title : "project",
//     play(){
//         console.log(this)  // video object
//     }
// }
// video.play()

// function fn(){
//     console.log(this);
// }
// fn() // global object

// make inner function bind to method using this
// const video  = {
//     title : "a",
//     tags : ["a", "b", "c"],
//     showTag(){
//         this.tags.forEach(function(tag){
//             console.log(this.title, tag);
//         } , this);
//     }
// }
// video.showTag()

// const video  = {
//     title : "a",
//     tags : ["a", "b", "c"],
//     showTag(){
//         this.tags.forEach(function(tag){
//             console.log(this.title, tag);
//         }.bind(this));
//     }
// }
// video.showTag()

// length of the array can be given explicitely even it has less value than that , remaining will be taken as undefined
// const fruits = [1]
// fruits.length = 2;
// for (let i = 0; i< fruits.length; i++){
//     console.log(fruits[i]);
// }

// pop()
// const fruits = ["apple", "orange", "banana"];
// console.log(fruits.pop()); // banana
// console.log(fruits) // ["apple", "orange"]

// //push()
// fruits.push("grapes");
// console.log(fruits);
 
// // shift()
// const shifted = fruits.shift(); // remove first element and returns it
// console.log(fruits)
// // unshift()
// fruits.unshift(shifted); // add element in front
// console.log(fruits); 

//slice()
// const animals = ["ant", "bison", "camel", "duck", "elephant"];
// console.log(animals.slice(2)) //['camel', 'duck', 'elephant']
// console.log(animals.slice(2,4)) //['camel', 'duck']
// console.log(animals.slice(-3, -1)) //['camel', 'duck']

//splice()
// console.log(animals.splice(2)) // ["camel", "duck", "elephant"]
// console.log(animals)//["ant", "bison"];
// animals.splice(2, 2 ,"bear");
// console.log(animals); //['ant', 'bison', 'bear', 'elephant']

//concat()
// const arr1 = [1, 2, 3]
// const arr2 = [4, 5, 6]
// const arr3 = [7, 8, 9]
// const arr4 = arr1.concat(arr2.concat(arr3));
// console.log(arr4);

// const arr1 = [1, 2, 3, 4, 5]
// // console.log(arr1.copyWithin(1,3,4)); // [1,4,3,4,5];
// // console.log(arr1);
// console.log(arr1.copyWithin(1,3));

//filter()
// let arr = [1, 2, 3, 4];
// console.log(arr.filter( (x)=> x >= 2 )); //[2, 3, 4]

// find()
// let arr = [1, 2, 3, 4];
// console.log(arr.find( (x)=> x >= 2 )); // 2

//flat()
// let arr = [1,2, 3, [4,5]];
// console.log(arr.flat()); //[ 1, 2, 3, 4, 5 ]
// console.log(arr); //[1,2, 3, [4,5]]

// let arr =[1 ,[2, [3 , [4]]]];
// console.log(arr.flat()); //[ 1, 2, [ 3, [ 4 ] ] ]
// console.log(arr.flat(2)); // [ 1, 2, 3, [ 4 ] ]
// console.log(arr.flat(Infinity)); //[ 1, 2, 3, 4 ]

//join()
// let arr =["hello" , "dear" , "me"]
// console.log(arr.join(" "));

//Array destructuring
// let arr = [1, 2, 3];
// let [a,b,c] = arr
// console.log(a, b ,c);

// let name = "John";
// let age = "20";
// // let place = "chennai";
// let obj = {
//     name,
//     age,
//     place : "chennai",
// }
// let object = {...obj};
// object.place = "Thanjavur";
// const  { place : mobileNumber, address =123} = obj

// console.log({object, obj});

// const arr = [1, 2, 3, 4, 5, 6, 7];
// console.log(Array.from(arr));
// console.log(Array.from(1).length);
// console.log(Array.of(arr))
// console.log(arr.at(-5));
// console.log(arr.length)

// console.log(arr.concat([4,[5]])); // [ 1, 2, 3, 4, [ 5 ] ]
// console.log(arr); // [1,2,3]
// console.log(arr.copyWithin(0,1,3));  //[2,3,3]
// console.log(arr); //[2,3,3]

// const iterator = arr.entries();
// console.log(iterator.next().value)

// console.log(arr.flatMap((x)=> [x, x*2])); //[ 1, 2, 2, 4, 3, 6 ]
// arr.forEach((x) => x*2)
// console.log(arr);
// let sum = arr.reduce((accumulator, currentValue)=> accumulator + currentValue , 10);
// console.log(sum);

// console.log(arr.with(2));
// console.log(arr);
// const splicedVal = arr.toSpliced(2,3, 1,3,3)
// console.log(splicedVal);
// console.log(arr);
// splicedVal[2] = 10;
// console.log(splicedVal);
// console.log(arr);

// const objects = {
//     name : "the one",
//     address: {
//         place : "trichy",
//         contact :{
//             phone : "9751222325",
//             mobile : null,
//         },
//     },
// }
// console.log(objects.place.address) //this will throw error because place return undefined nd property of undefined throws error
// console.log(object?.place?.address) // undefined

//create()
// const object = {
//     firstName : "anonymous",
//     lastName : "anonymous",
//     age : 0
// }
// const newObject = Object.create(object)
// newObject.firstName = "Sponge";
// newObject.lastName = "bob";
// console.log(newObject);

// const object = {};

// Object.defineProperties(object, {
//   property1: {
//     value: 42,
//     writable: false,
//   },
//   property2: {},
// });

// console.log(object.property1);

// try {
//     console.log(res);
//     throw new Error("Invalid")
// }catch (error){
//     console.error(error);
// }

// 'use strict';
// a = 20; // in strict mode (a is not defined) 
// // undefined = 5; // in strict mode this throws error
// // Infinity = 10 ; // error
// console.log(a);

// navigator.geolocation.getCurrentPosition(
//     position => console.log(position),
//     error => console.log(error)
// )

//callback hell  --- calling a callback function inside a callback function
// console.log("Hello");
// setTimeout(function () {
//     setTimeout(function () {
//         console.log("timing in");
//     }, 5000);
//     console.log("timing out");
// }, 5000);
// console.log("world");


// const timerId = setInterval(function () {
//     console.log("logging in given interval");
// }, 1000)
// clearInterval(timerId)


// const promise1 = Promise.resolve(10);
// const promise2 = 32;
// const promise3 = new Promise((resolve, reject) => {
//   setTimeout(resolve, 100, "foo");
// });

// Promise.all([promise1, promise2, promise3]).then((values) => {
//   console.log(values);
// });

// setTimeout(function (){
//     console.log("Print");
// },10000);

// const array1 = [1, 2, 3, 4, 5];
// const array2 = array1.splice(2,1 , 10)
// console.log(array2);
// console.log(array1);

// const newPromise = new Promise((resolve,reject)=>{
//     console.log("print in promise");
//     resolve("fullfilled")
// })
// newPromise.then((val)=>{
//     console.log("print in then", val);
// })
// .then(() =>{
//     console.log("print in 2nd then");
// })


//async/ await

// const value = 20;
// async function sayHello(){
//     console.log("inside function")
//     const res = await value; 
//     console.log(res)
// }
// console.log("before function");
// sayHello()
// console.log("After function");


// const fruits = ["apple", "banana", "orange"];
// async function iterate(){
// for await(let fruit of fruits){
//     console.log(fruit);
// }
// }
// iterate()
// console.log("After loop");

// const promise1 = new Promise((resolve,reject)=>{
//     setTimeout(()=>{resolve("success")}, 2000);
// })
// const promise2 = new Promise((resolve,reject)=>{
//     setTimeout(()=>{resolve("success from promise2")}, 1501);
// })
// const promise3 = new Promise((resolve,reject)=>{
//     setTimeout(()=>{resolve("success from promise3")}, 1500);
// })
//  Promise.race()
// Promise.race([promise1, promise2, promise3])
// .then((items)=>{
//     console.log(items)
// })
// .catch((error)=>{
//     comsole.log(error)
// })

// Promise.all([promise1, promise2, promise3])
// .then((items)=>{
//     console.log(items);
// })
// .catch((error)=>{
//     console.error(error);
// })

//object to json
// const myObj = {
//     name : "anonymous", 
//     age : 20,
//     sayMyName : function (){
//         console.log(this.name);
//     }
//     };
// console.log(myObj);
// const myString = JSON.stringify(myObj);
// console.log(myString);

// //json to object 

// const myJSON = '{"name":"dinesh","age":20,"place":"chennai"}'
// const myObj = JSON.parse(myJSON);
// console.log(myObj);
// console.log(myJSON);

// import jsonData from './package.json' with {type: 'json'}
// const jsonData = require('./package.json')
// const myJson = {"name": "Dinesh", "age": 20};
// console.log(jsonData.age);

// const { createServer } = require('node:http');

// const hostname = '127.0.0.1';
// const port = 3000;
// const server = createServer((req, res) => {
//   res.writeHead(200, { 'Content-Type': 'text/plain' });
//   res.end('Hello World!\n');
// });
// // starts a simple http server locally on port 3000
// server.listen(port, hostname, () => {
//   console.log('Listening on 127.0.0.1:3000');
// });

// const {addTwo, subTwo} = require('./forModule.js');
// console.log(addTwo(10,20));
// console.log(subTwo(30,10));


// function outerFunction(){
//     const val = 100;
//     function innerFunction(){
//         const val;
//         console.log(val);
//     }
//     console.log(val);
//     innerFunction()
// }

// outerFunction(); // throws error

