//performance issue:
let browser = 'chrome';

if (browser === 'chrome') {
  console.log('launch chrome');
}
if (browser === 'firefox') {
  console.log('launch firefox');
}
if (browser === 'edge') {
  console.log('launch edge');
}
if (browser === 'safari') {
  console.log('launch safaris');
} else {
  console.log('plz pass the right browser:' + browser);
}

console.log('==========');
let browserName = 'chrome';
if (browserName === 'chrome') {
  console.log('launch chrome'); //launch chrome
} else if (browserName === 'firefox') {
  console.log('launch firefox');
} else if (browserName === 'edge') {
  console.log('launch edge');
} else if (browserName === 'safari') {
  console.log('launch safari');
} else {
  console.log('please pass right browser:' + browser);
}

console.log('==========');

let browserName1 = 'opera';
if (browserName1 === 'chrome') {
  console.log('launch chrome'); //launch chrome
} else if (browserName1 === 'firefox') {
  console.log('launch firefox');
} else if (browserName1 === 'edge') {
  console.log('launch edge');
} else if (browserName1 === 'safari') {
  console.log('launch safari');
} else {
  console.log('please pass right browser:' + browser);
}
