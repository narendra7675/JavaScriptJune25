// /**
//  *
//  * @param {string} empName
//  * @returns employee devices
//  */
// function getEmpDevices(empName) {
//   switch (empName.trim().toLowerCase()) {
//     case 'devi':
//       console.log('devi');

//       return ['macbook', 'ipad', 'iphone'];

//     case 'naren':
//       console.log('naren');

//       return ['lenovo', 'xiaomi pad7', 'samsung s23 ultra'];

//     default:
//       return false;
//   }
// }

// let empDevices = getEmpDevices('naren');
// console.log(empDevices);

// function getEmpDevices(empName) {
//   let devices = [];
//   switch (empName.trim().toLowerCase()) {
//     case 'devi':
//       devices.push('macbook', 'iphone', 'ipad');
//       break;
//     case 'tom':
//       devices.push('macbook');
//       devices.push('samsung s23 ultra');
//       break;
//     default:
//       console.log('plz pass the valid employee name');
//       break;
//   }
//   return devices;
// }

// let empDevices = getEmpDevices('tom');
// console.log(empDevices);

// let openBrowser = (browserName = 'chrome') => {
//   switch (browserName.trim()) {
//     case 'chrome':
//       console.log('launch chrome browser');
//       break;

//     default:
//       console.log('invalid browser, hence running tests on chrome browser');
//       break;
//   }
// };

// openBrowser('chrome');

// let even = num => num%2 === 0;
// let e1 = even(20);
// console.log(e1);

// (function (empName) {
//   switch (empName) {
//     case 'saritha':
//       console.log('saritha');
//       break;

//     default:
//       console.log('pass valid em name');
//       break;
//   }
// })('saritha');
