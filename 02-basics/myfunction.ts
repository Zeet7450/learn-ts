function addTwo(num: number): number {
  return num + 2;
// return "hallo"; 
}

function getUpper(val: string){
    return val.toUpperCase();
}

function signUpUser (name: string, email: string, password: string, isPaid: boolean) {}

let loginUser = (name: string, email: string, password: string, isPaid: boolean) => {}

let myValue = addTwo(5);
getUpper = getUpper("hello");


function tambah(a: number, b: number): number {
    const hasil = a + b;
    return hasil;
}


signUpUser("rai", "rai@example.com", "123456", true); 
 
// Streak array
// const users: string[] = ["rai", "verrel", "dimas", "budi", "dani", "fajar", 1];

// function getValue(myVal: number): boolean{
//     if (myVal > 10) {
//         return true;
//     }
//         return "200 OK ";
// }

const getHello = (name: string): string => {
    return ""
}

const heros = ["thor", "ironman", "hulk", "spiderman"];
// const heros = [1 , 2, 3, 4, 5];


heros.map((heros): string => {
    return 'hero is ${hero}';
})

function consoleError(errmsg: string): void{
    console.log(errmsg);
}
function handleError(errmsg: string): void{
    throw new Error(errmsg);
}



export{}