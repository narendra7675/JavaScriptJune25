let mesg = 'java_javascript_python_ruby';
let m = mesg.split('_');
//split method will return an array.
console.log(m); //[ 'java', 'javascript', 'python', 'ruby' ]
console.log(m[0]); //java
console.log(m[1]); //javascript

let message = 'I Love JavaScript Language';
let m1 = message.split(' ');
console.log(m1); //[ 'I', 'Love', 'JavaScript', 'Language' ]

let test = 'aAPlaywrightAaAwithAAaAJavaScriptAAAaAandTypeScript';
let t = test.split('aA');
console.log(t); //[ '', 'PlaywrightA', 'withAA', 'JavaScriptAAA', 'andTypeScript' ]
console.log(t[0]);//blank/empty string

let data = 'tom;30;12.33;m;India';
let d = data.split(';');
console.log(d); //[ 'tom', '30', '12.33', 'm', 'India' ]

let dt = 'javascript is a funny language';
let dt1 = dt.split('funny');
console.log(dt1); //[ 'javascript is a ', ' language' ]
console.log(dt1[0]); //javascript is a
console.log(dt1[1]); //language
