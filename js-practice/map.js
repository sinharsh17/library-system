const a = [1,2,3,4,5];
const double = a.map(i=>i*2);
console.log(double);

const data = [
    {name: "John",
    age: 30,
    city: "New York"
},
{
    name: "Jane",
    age: 25,
    city: "Los Angeles"
}]

const names = data.map(i=>i.name);
console.log(names);

const arr = [1,2,3,4,5];
//const result = arr.map(i=>i*2);
const result = arr.map((e)=>{
    return e>2;
})
console.log(result);