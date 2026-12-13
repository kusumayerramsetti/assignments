let paragraph: string = "Java is a popular programming language. Java is used for web developemnt, mobile applications, and more.";
let searchWord = "Java";
let count = 0;
let indexes: number[] = [];
let regex = /\bJava\b/g;
let match;
while((match = regex.exec(paragraph)) !== null) {
    count++;
    indexes.push(match.index);
}
console.log("Total occurrences:", count);
console.log("Indexes:", indexes);
