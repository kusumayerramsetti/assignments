let sentence: string = "Java programming is fun and challenging";
//1.Count total number of words
let words = sentence.split(" ");
console.log("Total number of words:", words.length);
//2.Print words in reverse order
let reverseSentence = "";
for (let i= words.length -1; i >=0; i--) {
    reverseSentence = reverseSentence + words[i] + " ";
}
console.log("Reverse order:", reverseSentence);
//3.convert first character of each word to uppercase
let capitalizedSentence: string = "";
for (let i = 0; i < words.length; i++) {
    let word = words[i];
    if (word !== undefined && word.length > 0) {
    capitalizedSentence +=
        word.charAt(0).toUpperCase() +
        word.slice(1) + " ";
}
}
console.log("First letter uppercase:", capitalizedSentence.trim());