class Vehicle {
  speed = 50;

  loading() {
    console.log('Vehicle -- loading');
  }
}

class Car extends Vehicle {
  speed = 100;
  start() {
    console.log('car -- start');
  }
  stop() {
    console.log('car -- stop');
  }
  refuel() {
    console.log('car -- refuel');
  }
  loading() {
    console.log('car -- loading');
  }

  static billing() {
    console.log('car -- billing');
  }
}
class BMW extends Car {
  speed = 200;

  //overridden method
  start() {
    super.stop(); //when we overridden parent class function but you still want to call parent class function, we can use super keyword.
    console.log('BMW -- start');
    console.log(this.speed);
    //console.log(super.speed);//undefined //super is not applicable for variable:
  }

  //individual method
  autoParking() {
    console.log('BMW -- autoParking');
  }

  static billing() {
    console.log('BMW -- billing');
  }
}

export { Car, BMW };
