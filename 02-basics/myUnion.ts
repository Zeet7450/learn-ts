let score: number | string = 33
score = 44
score = "55"


type User = {
    name: string
    id: number
}
type Admin = {
    name: string
    id: number
}

let verrel: User | Admin = {name: "Verrel", id: 1}

verrel = {name: "Verrel", id: 100}

// function getDbId(id: nuber | string){
//     //makesome API call
//     console.log('DB id is : ${id}');
// }

getDbId(3)
getDbId("3")

function getDbId(id: number | string){
    if (typeof id === "string"){
        id.toLowerCase();
    }
}

//array
const data: number[] = [1, 2, 3, 4, 5]
const data2: string[] = ["1", "2", "3", "4", "5"]
const data3: (number | string | boolean) [] = [1, 2, 3, "4", "5", true ]

let seatAllotment: "aisle" | "middle" | "window";
seatAllotment = "aisle";
seatAllotment = "middle";
