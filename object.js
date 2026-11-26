const store = ["Car", "Bike", "Truck", "Mobile"];
const marks = [58, 95, 87, 23,54]
const elements= [87, 34, 23, 12, 67, 23];


const obj = {
    name: "Rayat",
    age: 50,
    address: "Feni",
    list : [847, 4875, 3846]
}


console.log(obj.age);
console.log(obj.name);
console.log(obj.address);


const student =[
    {
        name: "Rayat",
        age: 50,
        address: "Feni",
        list : [847, 4875, 3846],
        price: 30000
    },
    {
        name: "Shahed",
        age: 25,
        address: "Feni",
        list : [46, 46, 65],
        price: 50000
    },
    {
        name: "Nahid",
        age: 25,
        address: "Chattagram",
        list : [46, 46, 65],
        price: 10000
    },
 ]

 console.log(student[1].address)


 for (item of student)
 {
    console.log(`Student name is ${item.name} and course price is ${item.price}`);
 }


