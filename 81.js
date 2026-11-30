const collection = {
  items: [10, 20, 30],
  [Symbol.iterator]() {
    let index = 0;
    return {
      next: () => {
        return index < this.items.length
          ? { value: this.items[index++], done: false }
          : { done: true };
      }
    };
  }
};

for (let val of collection) console.log(val); // 10, 20, 30