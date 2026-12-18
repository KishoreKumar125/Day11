
// Array of 6 Employees
const employees = [
    {
        name: "Arun",
        active: true,
        salary: 30000,
        score: 85
    },
    {
        name: "Bala",
        active: false,
        salary: 25000,
        score: 70
    },
    {
        name: "David",
        active: true,
        salary: 40000,
        score: 95
    },
    {
        name: "Kumar",
        active: true,
        salary: 35000,
        score: 80
    },
    {
        name: "Ravi",
        active: false,
        salary: 20000,
        score: 60
    },
    {
        name: "Siva",
        active: true,
        salary: 45000,
        score: 90
    }
];

// 1. Filter Active Employees
const activeEmployees = employees.filter(
    employee => employee.active === true
);

// 2. Reduce - Calculate Total Salary
const totalSalary = employees.reduce(
    (total, employee) => total + employee.salary,
    0
);

// Calculate Average Salary
const averageSalary = totalSalary / employees.length;

// 3. Find - Top Scorer
const topScorer = employees.find(
    employee => employee.score ===
    Math.max(...employees.map(emp => emp.score))
);

// 4. Optional Chaining
const topName = topScorer?.name;
const topScore = topScorer?.score;

// Display Output
const result = `
EMPLOYEE MANAGEMENT SYSTEM

Active Employees:
${activeEmployees.map(emp => emp.name).join(", ")}

Average Salary:
Rs. ${averageSalary.toFixed(2)}

Top Scorer:
Name: ${topName}
Score: ${topScore}
`;

// Browser Output
document.getElementById("output").textContent = result;

// Console Output
console.log("Active Employees:", activeEmployees);
console.log("Total Salary:", totalSalary);
console.log("Average Salary:", averageSalary);
console.log("Top Scorer:", topScorer);
console.log("Top Name:", topScorer?.name);
console.log("Top Score:", topScorer?.score);
