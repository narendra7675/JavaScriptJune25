function print1(name = 'narendra') {
  console.log('hi ' + name);
}
print1(); //hi narendra
print1('pooja'); //hi pooja

function openBrowser(browserName = 'chrome') {
  switch (browserName.trim().toLowerCase()) {
    case 'chrome':
      console.log('open chrome');
      break;
    case 'firefox':
      console.log('open firefox');
      break;
    case 'safari':
      console.log('open safari');
      break;

    default:
      console.log('invalid browser, hence running tests on chrome browser');
      break;
  }
}

// openBrowser('firefox'); //open firefox
// openBrowser('ie'); //invalid browser, hence running tests on chrome browser
openBrowser('chrome');

//env: QA, dev, stage, uat, prod:
/**
 *
 * @param {string} envName
 */
function runTest(envName = 'qa') {
  switch (envName) {
    case 'qa':
      console.log('run tests on qa env');
      break;
    case 'dev':
      console.log('run tests on dev env');
      break;
    case 'stage':
      console.log('run tests on stage env');
      break;
    case 'uat':
      console.log('run tests on uat env');
      break;
    case 'prod':
      console.log('run tests on prod env');
      break;

    default:
      console.log('invalid env name: ' + envName);
      console.log('hence running tests on default: QA env');
      break;
  }
}
runTest('stage');
