console.log(window);
console.log(window.document);
console.log(document);
console.log(document.head);
console.log(document.body);
console.log(document.title);
document.title="Document object Model";
console.log(document.title);
document.title = new Date().toLocaleTimeString()
console.log(document.title);
document.title = `current time is ${new Date().toLocaleTimeString()}`;
console.log(document.title);