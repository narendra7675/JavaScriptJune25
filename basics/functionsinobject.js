//object: every object will have object reference name.
//every object will have certain properties also. In the form of key-value format.
//every object will have functions as well. functions means behaviour that how exactly that object will behave.

//object: object reference name
//properties: key-value
//function (behaviour) - action

//this keyword - it'll point to the current object.
let user = {
  name: 'subosh',
  age: 30,
  salary: 34.55,

  coding: function code() {
    console.log(`${user.name} is writing the code using JS`);
  },
  printing(ctc) {
    console.log('your current ctc is: ' + ctc);
    let finalSalary = ctc + this.salary;
    return finalSalary;
  },
  /**
   *
   * @param {string} sportName
   */
  playing: function (sportName) {
    console.log(`${this.name} is playing ${sportName}`); //subosh is playing cricket
  },
  /**
   *
   * @param {number} speed
   */
  walking: (speed) => {
    console.log(`${user.name} is walking with ${speed} km/hr`);
  },

  //in the arrow function this keyword will not work. we have to use object reference name in arrow function.
  //In the anonymous/normal function it will work.
};

console.log(user.name); //subosh
console.log(user['name']); //subosh
console.log(user.salary); //34.55
user.coding(); //subosh is writing the code using JS
user['coding'](); //subosh is writing the code using JS
let sal = user.printing(20);
console.log(sal); //54.55
user.playing('cricket');
user.walking(20);

console.log('==================');

let loginPage = {
  emailIdXpath: `//input[@id='username']`,
  passwordXpath: `//input[@id='password']`,
  loginBtnXpath: `//input[@id = 'login']`,

  /**
   *
   * @param {string} username
   * @param {string} password
   */
  loginToApp(username, password) {
    console.log(`entering ${username} into element: ${this.emailIdXpath} `);
    console.log(`entering ${password} into element: ${this.passwordXpath}`);
    console.log(`click on login button using element: ${this.loginBtnXpath}`);
    console.log(`login is done using: ${username} and ${password}`);
  },
};
loginPage.loginToApp('narendra@yopmail.com', 'narendra@12345');

//output:
// entering narendra@yopmail.com into element: //input[@id='username']
// entering narendra@12345 into element: //input[@id='password']
// click on login button using element: //input[@id = 'login']
// login is done using: narendra@yopmail.com and narendra@12345
