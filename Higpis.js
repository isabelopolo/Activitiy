const sectionA = ["Anna", "Brian", "Charlie"];
const sectionB = ["Diana", "Ethan"];

const allstudent =[ sectionA,sectionB];
allstudent.push("Faith");
console.log("allstudent",allstudent);

const car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2020,
  owner: {
    name: "Alex",
    age: 30,
  }

};
const {brand,model,year} = car;
const{name, age} = car.owner;
console.log ("car", brand, model,year);
console.log("owner",name, age )



const grades = [75, 80, 90];
const squared = grades.map( (g) => g + 5);
console.log(squared);
