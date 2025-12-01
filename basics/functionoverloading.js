//function overloading is not possible practically in latest JS.

// function login(){
//     console.log('login to app1');
// }
// function login(){
//     console.log('login to app2');
// }

// login();//SyntaxError: Identifier 'login' has already been declared
//JS ES6 - 2015

//SyntaxError: Identifier 'rest' has already been declared
// function rest(){
//     console.log('login to app1');
// }
// function rest (a){
//     console.log('login to app2' + a);
// }

//login with:
//1. nothing
//2. username and password
//3. username, password and otp

// function login(){
//     console.log('login to app');
// }
// function loginwithUsernamePassword(un, pwd){
//     console.log('login with: ' + un + pwd);
// }
// function loginwithUsernamePassowrdOtp(un, pwd, otp){
//     console.log('login wwith: ' + un + pwd + otp);
// }

// login();
// loginwithUsernamePassword('admin', 'admin@123');
// loginwithUsernamePassowrdOtp('admin', 'admin@456', 8786)

//OR
//hack of overloading:
function login() {
  if (arguments.length === 0) {
    console.log('default login to app');
  } else if (arguments.length === 2) {
    console.log(`login with ${arguments[0]} and ${arguments[1]}`);
  } else if (arguments.length === 3) {
    console.log(
      `login with ${arguments[0]} and ${arguments[1]} and ${arguments[2]}`
    );
  }
}

login();
login('admin', 'admin@123');
login('admin', 'admin@456', 7070);
