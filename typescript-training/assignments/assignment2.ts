let data: (string | number)[][][] = [
    [["Mathematics I","Physics","Chemistry","Computer Programing","Engineering Drawing","Basic Electrical Eng."],
[78,85,91,74,88,79]], //sem 1

[["Mathematics II","Mechanics","Environmental Sci.","Basics Electronics","Engineering Physics","Engineering Graphics"],
[82,77,93,69,84,90]],//sem 2

[["Data Structures","Discrete Mathematics","Digital Electronics", "Operating Systems","Signals and Syatems","Object-Oriented Prog."],
[88,81,76,92,85,78]],//sem 3

[["Algorithms","Computer Networks","Database Systems","Microprocessors","Communication Eng.","Software Engineering"],
[91,73,89,80,76,87]],//sem 4

[["Probability & Stats","Machine Learning","Complier Design","Theory of Computation","Embedded Systems","Computer Graphics"],
[86,88,84,95,73,90]]//sem 5
];

console.log("Sem 3 Subject 4:", data[2]![0]![3]);
console.log("Sem 3 Subject 5:", data[2]![0]![4]);

console.log("Sem 5 Subject 3 marks:", data[4]![1]![2]);
console.log("Sem 5 Subject 6 marks:", data[4]![1]![5]);
