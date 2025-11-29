function createCounter(init) {
  if (init < -1000 || init > 1000) init = 0;
  let val = init;
  return {
    increment: function() {
      if (init >= -1000 && init <= 1000) return ++init;
      return init;
    },
    decrement: function() {
      if (init >= -1000 && init <= 1000) return --init;
      return init;
    },
    reset: function() {
      if (init >= -1000 && init <= 1000) init = val;
      return init;
    }
  };
}

const counter = createCounter(0);
const calls = ["increment","increment","decrement","reset","reset"];
const result = [];

if (calls.length >= 0 && calls.length <= 1000) {
  for (let c of calls) {
    if (["increment","decrement","reset"].includes(c)) {
      result.push(counter[c]());
    }
  }
}

console.log(result);

