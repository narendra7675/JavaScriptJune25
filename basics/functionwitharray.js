//Write a function(WAF):
//name: getEmpDevices(empName)
//empName: string
//return: Array --> collection of all the devices for an employee

/**
 *
 * @param {string} empName
 */
function getEmpDevices(empName) {
  console.log('emp name: ' + empName); //emp name: pradeep
  let devices = [];
  switch (empName.trim().toLowerCase()) {
    case 'pradeep':
      devices.push('macbook pro');
      devices.push('ipad');
      devices.push('airtel sim');
      break;
    case 'ashu':
      devices.push('HP windows laptop');
      devices.push('samsung S23 ultra');
      break;
    case 'anu':
      devices.push('mouse');
      break;

    default:
      console.log('invalid emp name: ' + empName);
      break;
  }
  return devices;
}

let devicesValue = getEmpDevices('pradeep');
console.log(devicesValue);

console.log('---------------------');

//if-else condition:
/**
 *
 * @param {string} userName
 */
function getUserDevices(userName) {
  let name = userName.trim().toLowerCase();
  console.log('user name is: ' + name);
  let deviceNames = [];

  if (name === ' pradeep') {
    deviceNames.push('macbook pro', 'ipad', 'airtel sim');
  } else if (name === ' anshu') {
    deviceNames.push('HP windows laptop', 'samsung s23 ultra');
  } else if (name === 'narendra') {
    deviceNames.push('Lenovo windows laptop', 'charger');
  } else {
    console.log(`no record found for ${userName}`);
  }
  return deviceNames;
}

let devValues = getUserDevices('Narendra');
console.log(devValues); //[ 'Lenovo windows laptop', 'charger' ]
