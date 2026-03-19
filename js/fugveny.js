import { adatok } from "./adat.js";
import { megjelenit } from "./megjelenit.js";

export function szures() {
  const buttonElemek = document.getElementsByClassName("button");

  buttonElemek[0].addEventListener("click", () => szur("resztvett"));
  buttonElemek[1].addEventListener("click", () => szur("nemvettreszt"));
  buttonElemek[2].addEventListener("click", () => szur("összes"));

  function szur(rendMod) {
    adatok.forEach(element => {
     const szurt = adatok.filter(function (element) {
      if (rendMod == "resztvett") {
        return true;
      } else {
        return false;
      }
    });   
    });
    
  }
  megjelenit(szurt)
}
