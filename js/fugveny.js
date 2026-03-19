export function szures(){
const buttonElemek = document.getElementsByClassName("button");

buttonElemek[0].addEventListener("click", () => rendez("resztvett"));
buttonElemek[1].addEventListener("click", () => rendez("nemvettreszt"));
buttonElemek[2].addEventListener("click", () => rendez("összes"));

}