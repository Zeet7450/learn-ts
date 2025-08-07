const score: Array<number> = [];
const name: Array<string> = [];

function identityOne(val: boolean | number): boolean | number {
  return val;
}

function identityTwo(val: any): {
  return val;
}

function identityThree<Type>(val: Type): Type {
  return val;
}

// identityThree(true)

function identityFour<T>(val: T): T   {
  return val; 
}

interface Bottle{
  brand: string;
  type: number;
}

// identityFour<Bottle>({})


earchProduct<T> (products: T[]): T{
  //do some database operations
  const myIndex = 3
  return products[myIndex]
}

const getMoreSearchProducts = <T,>(products: T[]): => {
  // do some database operations
  const myIndex = 4;
  return products[myIndex];
}


function anotherFunction <T, U> 