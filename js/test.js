function tesztesetek(){

statusz(
    "1900-03-19",
    "2026-03-19",
    true

)
console.log("ha a multban van az esemény") 
statusz(
    "1900-03-19",
    "2026-02-30",
    true
) 
console.log("nem létező dátum")  
statusz(
    "2200-03-19",
    "2026-03-19",
    true
) 
console.log("nagyon távoli adattal")
statusz(
    "2026-03-20",
    "2026-03-19",
    true
) 
console.log("kevesebb mint 3 nap van hátra")
statusz(
    "2026-03-24",
    "2026-03-19",
    true
) 
console.log("kevesebb mint 7 nap van hátra")
statusz(
    "2026-03-18",
    "2026-03-19",
    true
) 
console.log("már lezárult esemény")
}