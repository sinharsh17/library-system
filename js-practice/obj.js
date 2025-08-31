emp = {name: "Harshit", age: 21, city: "Delhi"};

var emp2 = new Object();
emp2.name = "Alice";
emp2.age = 30;
emp2.city = "New York";

function emp3(name, age, city){
    this.name = name;
    this.age = age;
    this.city = city;
}
e= new emp3("Bob", 25, "Los Angeles");

console.log(emp.name);