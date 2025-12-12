//the this keyword
const student = {
    name: "ritwik dubey ",
    age: 20,
    city: "khargone ",
    eng: 95,
    math: 93,
    phi: 90,
    getavg: function() {
        console.log(this);
        console.log((this.eng + this.phi + this.math) / 3); // without the this    keyword object ko ACEES KRNA POSSIBLE NHI HHH 


    }
}
student.getavg();


// try and catch  keyword
let a = 0;
console.log(a);
try {
    console.log(a);
} catch (err) {
    console.log(" here a is not defined ");
    console.log(err);
}