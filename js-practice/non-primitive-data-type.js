let obj = {
    name: "Harshit",
    surname: "Singh",
    age: 21
};
console.log(obj.name);

let a = [10,20,30,40];
console.log(a[0]);

function f1(){
    console.log("Hello from f1!");
}
f1();
console.log(5>4>1);
console.log(false == 0);

let x="hello";
let y="5";
console.log(x + y);

const z= 5 & 1;
console.log(z);

let n1,n2,n3
const res = (n1=5,n2=4,n3=1,n1+n2+n3);
console.log(res);

const s = "Hello" + " " + "World!";
console.log(s);

const obj2 = {name: {fname: "Alice", Sname: "Smith"}, age: 30};
console.log(obj2.name?.fname);

function greet(name,callback){
    console.log("Hello"+" "+ name);
    callback();
}

function callme(){
    console.log("callback function called!");
}

greet("Harshit",callme);