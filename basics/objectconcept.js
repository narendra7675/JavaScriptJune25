let u1 = {
  name: 'pradeep',
  age: 30,
  status: 'active',
};

let u2 = {
  name: 'anu',
  age: 40,
  status: 'inactive',
};

let u3 = {
  name: 'monika',
  age: 35,
  status: 'active',
};
console.log(u1); //{ name: 'pradeep', age: 30, status: 'active' }
console.log(u2); //{ name: 'anu', age: 40, status: 'inactive' }
console.log(u3); //{ name: 'monika', age: 35, status: 'active' }

console.log('---u1 = u2;---');

u1 = u2; //u1, you close present reference and start pointing to u2 reference.
console.log(u1); //{ name: 'anu', age: 40, status: 'inactive' }
console.log(u2); //{ name: 'anu', age: 40, status: 'inactive' }
console.log(u3); //{ name: 'monika', age: 35, status: 'active' }

console.log('---u2 = u3;---');

u2 = u3; //u2, you close present reference, start pointing to u3 reference.
console.log(u1); //{ name: 'anu', age: 40, status: 'inactive' }
console.log(u2); //{ name: 'monika', age: 35, status: 'active' }
console.log(u3); //{ name: 'monika', age: 35, status: 'active' }

console.log('---u3 = u1;---');

u3 = u1; //u3, you close the present reference and start pointing to current position of u1 reference.
console.log(u1); //{ name: 'anu', age: 40, status: 'inactive' }
console.log(u2); //{ name: 'monika', age: 35, status: 'active' }
console.log(u3); ////{ name: 'anu', age: 40, status: 'inactive' }

console.log('-----uv1 = uv2 = uv3;-----');

let uv1 = {
  name: 'pradeep',
  age: 30,
  status: 'active',
};

let uv2 = {
  name: 'anu',
  age: 40,
  status: 'inactive',
};

let uv3 = {
  name: 'monika',
  age: 35,
  status: 'active',
};

uv1 = uv2 = uv3;
//to solve this, first we need to consider uv2 = uv3; then uv1 = uv2;
console.log(uv1); //{ name: 'monika', age: 35, status: 'active' }
console.log(uv2); //{ name: 'monika', age: 35, status: 'active' }
console.log(uv3); //{ name: 'monika', age: 35, status: 'active' }
