// const User = {
//     name: "Verrel",
//     email: "verrel@example.com",
//     isActive: true
// }

// function createUser({name: string, isPaid: boolean}){}

// createUser({name: "Verrel", isPaid: false})

// function createCourse():{name: string, price: number}{
//     return {name: "Verrel", price: 788}
// } 

// type User = {
//     name: string;
//     email: string;
//     isactive: boolean;
// }

// function createUser(user: User): User{
//     return {name: "", email: "", isactive: true };
// }

// createUser({name: "Verrel", email: "", isactive: true}); 


type User = {
    id: number
    name: string
    email: string
    isActive: boolean
}

type cardNumber = {
    cardNumber: string
}

type cardDate = {
    cardDate: string
}

type cardDetails = cardNumber & cardDate & {
    cvv: number 
};



export { }