let browser = ' Chrome';

switch (
  browser.trim().toLowerCase() // Chrome-->chrome
) {
  case 'chrome':
    console.log('launch chrome'); //launch chrome
    break;
  case 'firefox':
    console.log('launch firefox');
    break;
  case 'edge':
    console.log('launch edge');
    break;
  case 'safari':
    console.log('launch safari');
    break;

  default:
    console.log('please pass the right browser:' + browser);
    break;
}

console.log('====browser1===');

let browser1 = 'CHROME';

switch (browser1.toLowerCase()) {
  case 'chrome':
    console.log('launch chrome'); //launch chrome
  //break; since we commented break; here, it'll launch firefox as well.
  case 'firefox':
    console.log('launch firefox'); //launch firefox
    break;
  case 'edge':
    console.log('launch edge');
    break;
  case 'safari':
    console.log('launch safari');
    break;

  default:
    console.log('please pass the right browser:' + browser1);
    break;
}

console.log('===browser2====');

let browser2 = 'chrome';

switch (browser2) {
  case 'chrome':
    console.log('launch chrome'); //launch chrome
    break;
  //since we execute line by line, it'll not print duplicate chrome at below.
  case 'chrome':
    console.log('launch chrome');
    break;
  case 'firefox':
    console.log('launch firefox');
    break;
  case 'edge':
    console.log('launch edge');
    break;
  case 'safari':
    console.log('launch safari');
    break;

  default:
    console.log('please pass the right browser:' + browser2);
    break;
}

console.log('===marks===');
//we can not write ranges & conditional values (marks<=90) in switch case.
//for marks, switch case is not preferable.
let marks = 100;

switch (marks) {
  case 90:
    console.log('hi');
    break;
  case 80:
    console.log('hello');
    break;

  default:
    console.log('bye'); //bye
    break;
}

console.log('===isActive===');

let isActive = true;

switch (isActive) {
  case true:
    console.log('pass'); //pass
    break;
  case true:
    console.log('fail');
    break;

  default:
    console.log('no results found');
    break;
}

console.log('===isEmpPerm===');

let isEmpPerm = 0;

switch (isEmpPerm) {
  case 1:
    console.log('yes');
    break;
  case 0:
    console.log('no'); //no
    break;

  default:
    console.log('no results found');
    break;
}

console.log('===isPerm===');

let isPerm = 0;

switch (isPerm) {
  case true:
    console.log('yes');
    break;
  case false:
    console.log('no');
    break;

  default:
    console.log('no results found'); //no results found
    break;
}

let isPresent = true;

switch (isPresent) {
  case 1:
    console.log('yes');
    break;
  case 0:
    console.log('no');
    break;

  default:
    console.log('no results found'); //no results found
    break;
}

//use cases for switch case:
//1. cross browser logic
//2. cross operating systems/platforms: windows/linux/macBook
//3. cross system: local, remote
//4. cross environment: dev/qa/stage/uat/prod
//5. RBAC: Role Basis Access Control: user permissions: admin, customer, seller, partner, vendor, distributor, guest
//6. locator strategy: id, name, role, text, xpath, css
//7. testing type: smoke, sanity, regression, ui, api, mobile
//8. uber app: booking type: mini, sedan, suv, bike
//9. payment: upi, paypal, cc, debit, wire, stripe, cash
//10. loan type: home:8%, car:10%, education:6%

//if-else:
//one single condition
if (user === 'admin') {
}

//numbering: student marks: 1 to 100

//voting logic: >=18
let age = 20;
if (age >= 18) {
  console.log('eligible for voting');
} else {
  console.log('not eligible for voting');
}
