//   //  chapter:21

//ques:1 Create a variable containing your name and convert it into uppercase.
var name = "Maaz";

var result = name.toUpperCase();

console.log(result);

//ques:2 Create a variable containing "HELLO WORLD" and convert it into lowercase.
var message = "HELLO WORLD";

var result = message.toLowerCase();

console.log(result);

//ques:3 Create a variable containing "javascript programming" and convert it into uppercase.
var subject = "javascript programming";

var result = subject.toUpperCase();

console.log(result);

//ques:4 Create two variables. Convert the first into uppercase and the second into lowercase.
var firstName = "maaz";
var city = "KARACHI";

var result1 = firstName.toUpperCase();
var result2 = city.toLowerCase();

console.log(result1);
console.log(result2);

//  //  chapter:22

//ques:1 Create a variable containing your name and find its total length.
var name = "Maaz";

var result = name.length;

console.log(result);

//ques:2 Create a variable containing "JavaScript" and extract the first four characters.
var language = "JavaScript";

var result = language.slice(0, 4);

console.log(result);

//ques:3 Create a variable containing "Programming" and extract the last four characters.
var word = "Programming";

var result = word.slice(7, 11);

console.log(result);

//ques:4 Create a variable containing "Modern Web Development". Find its length and extract "Web".
var course = "Modern Web Development";

var totalLength = course.length;
var result = course.slice(7, 10);

console.log(totalLength);
console.log(result);

//    // chapter:23

//ques:1 Create a variable containing "JavaScript Programming". Find the position of the word "Programming".
var text = "JavaScript Programming";

var result = text.indexOf("Programming");

console.log(result);

//ques:2  Create a variable containing "I Love JavaScript". Find the position of "Love".
var message = "I Love JavaScript";

var result = message.indexOf("Love");

console.log(result);

//ques:3 Create a variable containing "Hello World". Find the position of "World".
var text = "Hello World";

var result = text.indexOf("World");

console.log(result);

//ques:4
var sentence = "Learning JavaScript is easy";

var result = sentence.indexOf("JavaScript");

console.log(result);

//   // chapter:24

//ques:1 Create a variable containing "JavaScript" and find the character at position 0.
var language = "JavaScript";

var result = language.charAt(0);

console.log(result);

//ques:2 Create a variable containing "Programming" and find the character at position 5.
var word = "Programming";

var result = word.charAt(5);

console.log(result);

//ques:3 Create a variable containing "Computer" and find the character at position 3.
var device = "Computer";

var result = device.charAt(3);

console.log(result);

//ques:4 Create a variable containing "Development". Find the characters at positions 0 and 4.
var word = "Development";

var result1 = word.charAt(0);
var result2 = word.charAt(4);

console.log(result1);
console.log(result2);

//  // chapter:5

//ques:1 Create a variable containing "Hello World". Replace "World" with "Maaz".
var message = "Hello World";

var result = message.replace("World", "Maaz");

console.log(result);

//ques:2 Create a variable containing "I like HTML". Replace "HTML" with "JavaScript".
var subject = "I like HTML";

var result = subject.replace("HTML", "JavaScript");

console.log(result);

//ques:3 Create a variable containing "I love programming". Replace "love" with "like".
var sentence = "I love programming";

var result = sentence.replace("love", "like");

console.log(result);

//ques:4 Create a variable containing "Pakistan is beautiful". Replace "beautiful" with "amazing".
var country = "Pakistan is beautiful";

var result = country.replace("beautiful", "amazing");

console.log(result);