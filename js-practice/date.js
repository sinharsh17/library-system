var today = new Date();
console.log(today);

var date = new Date();
var day = date.getDate();
var month = date.getMonth() + 1; // Months are zero-based
var year = date.getFullYear();
console.log("Today's date is: " + day + "/" + month + "/" + year);
var time = date.getHours() + ":" + date.getMinutes() + ":" + date.getSeconds();
console.log("Current time is: " + time);