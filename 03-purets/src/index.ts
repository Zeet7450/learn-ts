// class User {
//     public email: string
//     private  name: string
//     readonly city: string = "jakarta"
//     constructor(email: string, name: string){
//         this.email = email;
//         this.name = name
//     }
// }

class User {

    protected _courseCount = 1
    readonly city: string = "jakarta"
    constructor(
        public email: string, 
        private name: string,
        // private userId: string 
        ){
    }

    private deleteToken() {
        console.log("Token deleted")
    }

    get getAppleEmail(): string{
        return `apple${this.email}`
    }

    get courseCount(): number {
        return this._courseCount
    }

    set courseCount(courseNum) {
        if (courseNum < 1){
            throw new Error("Course count should be at least 1")
        }
        this._courseCount = courseNum
    }
    
}

class subUser extends User {
    isFamily: boolean = true
    changeCourseCount(){
        this._courseCount = 4 // Accessing the setter from the parent class
    }
}

const verrel = new User( "verrel@gmail.com","verrel")
// verrel.city = "Jakarta" 