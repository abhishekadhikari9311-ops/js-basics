// js strings

// js string templates || js template string || js template literal

// js string methods

// let firstName="Abhishek"
// let lastName="Adhikari"

// let fullName=firstName.concat(` ${lastName}`)

// console.log(fullName.length);

// console.log(fullName[0]);
// console.log(fullName.at(0));
// console.log(fullName.charAt(0));
// console.log(fullName.charAt(fullName.length-1));
// console.log(fullName.charAt(3));
// console.log(fullName.charCodeAt(0));
// console.log(fullName.codePointAt(0));
// console.log(fullName.at(0));
// console.log(fullName.at(fullName.length-1));
// console.log(fullName.at(44),'hi');
// console.log(fullName.toUpperCase());
// console.log(fullName.toLowerCase());
// console.log(fullName.slice(0,5));
// console.log(fullName.slice(-5));

// let sent = "Extract a particular word from a sentence."
// console.log(sent.length);

// console.log(sent.slice(-21,-8));
// console.log(sent.substring(2,9));
// console.log(sent.slice(-42));
// console.log(sent.substring(42,1));
// console.log(sent.substr(0,4));
// console.log(sent.substr(-4,4));
// let email = "abhi@gmail.com"
// console.log(email.indexOf('gmail'));
// console.log(email.indexOf('abhi',0));

// let username = "    abhishek123    ";
// let productId = "45";
// console.log(productId.padEnd(5,"x"));
// console.log(productId.padStart(5,"0"));
// console.log(username.trimEnd());
// console.log(username.trimStart())
// console.log(productId.slice(0,1).repeat(10));
// let tot=productId.slice(0,1).concat(`*`).repeat(5).slice(productId.slice(0,1).concat(`*`).repeat(5))
// console.log(tot);

// let lastdig=tot[tot.length-1]
// console.log(lastdig);
// let final=tot.slice(0,(tot.length)-1)
// console.log(final);
// let text = "I love JavaScript. JavaScript is powerful.";
// console.log(text.replace("love","hate"));

// console.log(text.replaceAll('JavaScript','react'));

// console.log(text.replaceAll(" ","-"));

// let sentence = "Learn JavaScript Programming";
// console.log(sentence.split(" "));

// console.log(fullName.toUpperCase(),fullName.toLowerCase());

// string search methods
// let text = "JavaScript is great. JavaScript  is powerful.";
// console.log(text.indexOf("JavaScript"));
// console.log(text.lastIndexOf("JavaScript",5));

// let text = "cat dog cat dog cat";
// let iter=text.matchAll(/cat/gi)

// console.log(Array.from(iter));

