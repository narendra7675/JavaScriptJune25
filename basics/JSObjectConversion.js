//person js object
let person = {
  name: 'tom',
  age: 40,
  salary: 34.33,
  isActive: true,
  status: 'pending',
};
console.log(typeof person); //object

//js object to JSON string: Marshelling
//JSON: JavaScript Object Notation
//converts a JavaScript value to a JavaScript Object Notation (JSON) string.
let personJson = JSON.stringify(person);
console.log(personJson);
//{"name":"tom","age":40,"salary":34.33,"isActive":true,"status":"pending"}
console.log(typeof personJson); //string

//JSON to JS Object: Unmarshelling

let booksJson = `{
"name": "The pragmatic programmer",
"author":"Andrew Hunt",
"published_year":1999,
"book_summary":"A classic guide to software craftsmanship."
}`;
console.log(typeof booksJson); //string
let books = JSON.parse(booksJson);
//Converts a JavaScript Object Notation (JSON) string into an object.
console.log(books);
console.log(typeof books); //object

let number = [10, 2, 3, 4, 5];
let sum = number.reduce((total, num) => total + num);
console.log(sum);

let number1 = [1, 2, 3, 4, 5];
let sum1 = number1.reduce((total, num) => total * num);
console.log(sum1);

let say = function () {
  console.log('Hi');
};
say();
console.log(say.name);

let compdata = `{
  "company": "Springworks",
  "location": "Permanent remote",
  "employee": [{
    "id": "SV123",
    "name": "narendra",
    "position": "QA Engineer 2",
    "skills": [
      "Manual testing", "API testing", "functional testing"
    ],
    "projects": [
      {
        "name": "SpringVerify",
        "status": "ongoing",
        "technologies": ["HR workflow-automation"]
      },
      {
        "name": "HR tech",
        "status": "completed"
      }
    ]
  }]
}`;

let comp = JSON.parse(compdata);
console.log(comp);
console.log(typeof comp);//object
