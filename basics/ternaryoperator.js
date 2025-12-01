//condition? expressionIfTrue: expressionIfFalse;

let age =20;
let results = age>=18? 'Major':'Minor';
console.log(results);//major

let age1 = 5;
let results1 = age1>=18?'Major':'Minor';
console.log(results1);//Minor

let browser = 'chrome';
browser === 'chrome'? console.log('run chrome'): console.log('run firefox');//run chrome

let browser1 = 'firefox';
browser1 === 'chrome'? console.log('run chrome'):browser1=== 'firefox'? console.log('run firefox'): console.log('no browser found');//run firefox

let browser2 = 'safari';
browser2 === 'chrome'? console.log('run chrome'): browser2 ==='firefox'? console.log('run firefox'):browser2 ==='safari'? console.log('run safari'): console.log('no supporting browsers found');//run safari

let isLoggedIn = true;
isLoggedIn ? showDashboard() : redirectToLogin();

function showDashboard() {
    console.log('Welcome to Dashboard'); //Welcome to Dashboard
}
function redirectToLogin(){
    console.log('go to login page');
}


process.stdout.write('hello coding');
process.stdout.write('bye coding');
//output: hello codingbye coding
//stdout.write will not generate a new line when we execute it.
//Only applicable for the string based values. Not for the numberic values.


// process.stdout.write(123);//TypeError [ERR_INVALID_ARG_TYPE]: The "chunk" argument must be of type string or an instance of Buffer, TypedArray, or DataView.

process.stdout.write(123+'');
process.stdout.write(String(123));
//output: 123123
//to generate a new line, we can use \n
process.stdout.write(123+''+'\n');
process.stdout.write(String(123));
//output:
//123
//123
process.stdout.write((123).toString());

console.log('-------------');
let path1 = 'C:\\Users\\Documents\\file.text';
let path2 = `C:\Users\Documents\file.text`;

console.log(path1);//C:\Users\Documents\file.text
console.log(path2);//C:UsersDocumentsile.text

let path3 = String.raw`C:\Users\Documents\file.text`;
console.log(path3);//C:\Users\Documents\file.text
//String.raw property = considers entire string as raw string.   



/**
 * \U becomes just U (invalid escape, treated as literal)
 * \D becomes just D (invalid escape, treated as literal)
 * \f becomes a form feed character (valid escape sequence)
 * \t becomes a tab character (valid escape sequence)
 */