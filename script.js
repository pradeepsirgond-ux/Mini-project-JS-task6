//Mini Project
// task1: Employee Attendance System
// let employee = {
//     empId: "EMP1001",
//     name: "Pradeep",
//     department: "Frontend"
// };

// let today = new Date();

// console.log("===== Employee Attendance System =====");
// console.log("Employee ID :", employee.empId);
// console.log("Employee Name :", employee.name);
// console.log("Department :", employee.department);
// console.log("Date :", today.toLocaleDateString());
// console.log("Time :", today.toLocaleTimeString());

// let hour = today.getHours();

// if(hour < 11){

//     console.log("Attendance : Present");

// }
// else{

//     console.log("Attendance : Late");
// }

// let days = [
//     "Sunday",
//     "Monday",
//     "Tuesday",
//     "Wednesday",
//     "Thursday",
//     "Friday",
//     "Saturday"
// ];

// console.log("Day :", days[today.getDay()]);


//task2: Birthday Checker

// let today = new Date();

// let birthday = new Date("September 18, 2026");

// console.log("Today's Date :", today.toDateString());
// console.log("Birthday :", birthday.toDateString());

// if(
//     today.getDate() == birthday.getDate() &&
//     today.getMonth() == birthday.getMonth()
// ){

//     console.log("🎉 Happy Birthday!");

// }
// else{

//     console.log("Today is not your birthday.");
// }

// task3: Project: Digital Clock
// let now = new Date();

// console.log("Current Time");

// console.log("Hour :", now.getHours());

// console.log("Minute :", now.getMinutes());

// console.log("Second :", now.getSeconds());

// console.log("millisecond :", now.getMilliseconds());

// console.log("Day :", now.getDay());


// task4:Event Countdown Timer
// let today = new Date();

// let eventDate = new Date("September 18, 2026");

// let difference = eventDate - today;

// let days = Math.floor(difference / (1000 * 60 * 60 * 24));

// console.log("Today's Date :", today.toDateString());
// console.log("Event Date :", eventDate.toDateString());
// console.log("Days Remaining :", days);

// if(days > 0){
//     console.log("Countdown Started");
// }
// else{
//     console.log("Event Completed");
// }

// task5: Subscription Expiry Checker
// let today = new Date();

// let expiryDate = new Date("September 10, 2026");

// console.log("Today's Date :", today.toDateString());
// console.log("Expiry Date :", expiryDate.toDateString());

// if(today < expiryDate){

//     let remaining = Math.floor((expiryDate - today)/(1000*60*60*24));

//     console.log("Netflix Subscription");
//     console.log("Remaining Days :", remaining);

// }
// else{

//     console.log("Subscription Expired");

// }

// task6: Online Order Delivery Tracker
let orderDate = new Date("August 5, 2026");

let deliveryDate = new Date("August 10, 2026");

let today = new Date();

console.log("Order Date :", orderDate.toDateString());
console.log("Expected Delivery :", deliveryDate.toDateString());
console.log("Today's Date :", today.toDateString());

if(today < deliveryDate){

    let remaining = Math.floor((deliveryDate - today)/(1000*60*60*24));

    console.log("Order is on the way");
    console.log("Delivery in", remaining, "days");

}
else{

    console.log("Order Delivered");

}

