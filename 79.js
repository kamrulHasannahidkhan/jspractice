function customStringify(obj) {
  if (typeof obj === 'string') return `"${obj}"`;
  if (typeof obj === 'number' || typeof obj === 'boolean' || obj === null) return String(obj);
  if (Array.isArray(obj)) return `[${obj.map(customStringify).join(',')}]`;
  if (typeof obj === 'object') {
    const keys = Object.keys(obj);
    return `{${keys.map(k => `"${k}":${customStringify(obj[k])}`).join(',')}}`;
  }
}

console.log(customStringify({ a: "test", b: 123 })); // '{"a":"test","b":123}'
