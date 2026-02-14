const addTogether = function (a, b) {
    if (typeof a !== "number") return undefined;
  
    if (arguments.length === 2) {
      if (typeof b !== "number") return undefined;
      return a + b;
    }
  
    return function (c) {
      if (typeof c !== "number") return undefined;
      return a + c;
    };
  };
  
  const sum = addTogether(4);
  
  console.log(sum(5)); // 9
  console.log(addTogether(4, 5)); // 9
  console.log(addTogether(4)(5)); // 9
  