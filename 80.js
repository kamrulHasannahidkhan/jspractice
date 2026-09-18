function hasCircularReference(obj) {
  const seen = new WeakSet();
  function detect(curr) {
    if (curr && typeof curr === 'object') {
      if (seen.has(curr)) return true;
      seen.add(curr);
      for (let key in curr) {
        if (detect(curr[key])) return true;
      }
    }
    return false;
  }
  return detect(obj);
}

const a = {}; a.self = a;
console.log(hasCircularReference(a)); // true
