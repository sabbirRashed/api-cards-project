
const person = {
    name : "kobir",
    profession: "pati neta",
    year: 32,
    isGood: false,
}

const personJson = JSON.stringify(person);
console.log(personJson, typeof personJson);


const jsonToObj = JSON.parse(personJson);
console.log(jsonToObj);