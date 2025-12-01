//can we call a function by passing the objects?
function getProductDetails(productData) {
  //productData=product
  console.log(productData); //{ name: 'macbook pro', brand: 'apple', stock: 'in-stock', price: 1000 }
  productData.price = 2000;
}

let product = {
  name: 'macbook pro',
  brand: 'apple',
  stock: 'in-stock',
  price: 1000,
};

getProductDetails(product); //call by reference
console.log(product.price);
