// =============================================== 1-Масала =========================================================
// console.log(objUser1[key]);

// const objUser = {
//     name: "Ali",
//     age: 25
// }

// let key = "Foydalanuvchi ismi: " + objUser.name + "," + " Yoshi " + objUser.age

// console.log(key);

// =============================================== 2-Масала =========================================================
// const objuser = {
//     name: "Telefon",
//     price: 1000,
// }
// objuser.priceWithTax = 1120
// console.log(objuser);

// =============================================== 4-Масала =========================================================

// function carInfo(car) {
//     console.log("Bu " + car.color + " rangli " + car.model + ", " + car.year + "-yil");
// }

// const myCar = {
//     model: "Cobalt",
//     year: 2022,
//     color: "oq"
// };

// carInfo(myCar);

// =============================================== 5-Масала =========================================================

// function hasEmail(user) {
//     return user.email || false;
// }

// const user1 = {
//     name: "Ali",
//     email: "ali@gmail.com"
// }

// const user2 = {
//     name: "Ali"
// }

// console.log(hasEmail(user1));
// console.log(hasEmail(user2));


// =============================================== 6-Масала =========================================================

// function calculateSpeed(car) {
//     car.speed = car.distance / car.time
//     return car
// }

// const car = {
//     model: "Cobalt",
//     distance: 150,
//     time: 3
// }

// console.log(calculateSpeed(car));

// =============================================== 7-Масала =========================================================

// function calculateWorkTime(worker) {
//     worker.hoursWorked = worker.end - worker.start;
//     return worker
// }

// const worker = {
//     name: "Ali",
//     start: 9,
//     end: 18
// }

// console.log(calculateWorkTime(worker));

// =============================================== 8-Масала =========================================================

// function calculateVolume(cube) {
//     cube.volume = cube.side ** 3;
//     return cube
// }
// const cube = {
//     side: 4,

// }

// console.log(calculateVolume(cube));

// =============================================== 9-Масала =========================================================

// function isPasswordStrong(user) {
//     isStrong = user.username + user.password == 8, true;
//     return user
// }

// const user = {
//     username: "test",
//     password: "12345678"
// }

// console.log(isPasswordStrong(user));

// =============================================== 10-Масала =========================================================

// function calculateBirthYear(person) {
//     person.birthYear = 2025 - person.age;
//     return person
// }

// const person = {
//     name: "Laylo",
//     age: 20,
// }

// console.log(calculateBirthYear(person));

// =============================================== 11-Масала =========================================================


// function updateUser(user) {
//     Object.isFrozen(user) && console.log("Object is frozen");

// }

// const user = Object.freeze({ name: "Ulug'bek", age: 20 });
// updateUser(user);