interface Employee {
    name: string;
    baseSalary: number;
    experience: number;
    rating: number;
}
//Employee records
let employees: Employee[] = [
    { name:"Alice Johnson", baseSalary: 75000, experience: 5.1, rating: 4.2 },
    { name:"Bob Smith", baseSalary: 68000, experience: 3.2, rating: 3.8 },
    { name:"Carol Davis", baseSalary: 82000, experience: 7.1, rating: 4.5 },
    { name:"David Brown", baseSalary: 90000, experience: 10.2, rating: 2.5 },
    { name:"Eva Green", baseSalary: 60000, experience: 2.4, rating: 3.5 }
];
//create an empty Map
let hikeMap = new Map<string, number>();
//Loop through employees
for (let i=0; i < employees.length; i++) {
    let variablePay: number;
    let bonus: number;
    let reward: number = 0;

    //Check employee rating
    if (employees[i]!.rating >= 4.0) {
        variablePay = 15;
        bonus = 1500;
    }
    else if (employees[i]!.rating >= 3.0 && employees[i]!.rating < 4.0) {
    variablePay = 10;
    bonus = 1200;
    }
    else {
        variablePay = 3;
        bonus = 300;
    }
    //check employee experience
    if (employees[i]!.experience >= 5) {
        reward = 5000;
    }
    else {
        reward = 0;
    }
    //calculate hike amount
    let hike = (employees[i]!.baseSalary * variablePay / 100) + bonus + reward;
//calculate hike percentage
let hikePercentage = (hike / employees[i]!.baseSalary) * 100;
//store employee name and hike percentage in Map
hikeMap.set(employees[i]!.name, hikePercentage);
}
//print Map values using loop
for (let [name, percentage] of hikeMap) {
    console.log(name + " : " + percentage.toFixed(2) + "%");
}