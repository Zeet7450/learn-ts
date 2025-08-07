 interface User {
    readonly dbId: number;
    email: string;
    userId: number;
    googleId?:string;
    // startTrail: () => string
    startTrail(): string;
    getCoupon(coupnname: string, value: number): number;
 }

 interface User {
    githubId?: string
 }

 interface Admin extends User {
    role: "admin" | "ta" | "learner"
 }

 const verrel: Admin = {
    dbId: 1,
    email: "verrel@example.com",
    userId: 123,
    googleId: "google-id-123",
    startTrail: ()   => {
        return "Trail started"
    },
    getCoupon: (coupnname: "verre", ayam: 43) => {
        return 10;
    },
    githubId: "verrel-github",
    role: "ta"
 } 
verrel.email = "ayam@gmail.com"

