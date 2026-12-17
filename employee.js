const employee = [
    {
       id: 1,
       name: "Adil",
       department: "IT",
       salary: 20000
    },
    {
       id: 2,
       name: "Amin",
       department: "HR",
       salary: 50000
    },
    {
       id: 3,
       name: "Asif",
       department: "Sales",
       salary: 28000
    },
    {
       id: 4,
       name: "Abid",
       department: "IT",
       salary: 40000
    }
];
console.log(employee);


// const itEmployees = employee.filter((emp) => {
//     return emp.department === "IT";
// });

// console.log(itEmployees);


// const totalSalary = employee.reduce((total, emp) => {
//     return total + emp.salary;
// }, 0);

// console.log("Total Salary:", totalSalary);


const highestPaid = employee.reduce((highest, emp) => {
    if (emp.salary > highest.salary) {
        return emp;
    }

    return highest;
});

console.log("Highest Paid Employee:", highestPaid);

