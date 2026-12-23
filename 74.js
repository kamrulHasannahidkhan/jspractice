function createValidator(target, validator) {
  return new Proxy(target, {
    set(obj, prop, value) {
      if (validator[prop] && !validator[prop](value)) {
        throw new Error(`Invalid type for property ${prop}`);
      }
      obj[prop] = value;
      return true;
    }
  });
}

const person = createValidator({}, { age: val => typeof val === 'number' });
person.age = 25; // Success
// person.age = "25"; // Throws Error
