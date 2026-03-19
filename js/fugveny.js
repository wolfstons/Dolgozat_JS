import { adatok } from "./adat.js";
import { megjelenit } from "./megjelenit.js";

export function szures() {
  const buttonElemek = document.getElementsByClassName("button");

  buttonElemek[0].addEventListener("click", () => szur("Részt vettem"));
  buttonElemek[1].addEventListener("click", () => szur("nemvettreszt"));
  buttonElemek[2].addEventListener("click", () => szur("összes"));


  

  function szur(rendMod) {
    adatok.forEach(element => {
        const szurtlista = adatok.filter(function (element) {
      if (element.resztvett == true) {
        return true;
      } else {
        return false;
      }
    });
    megjelenit(szurtlista);
    });
    
  }
}

export function statusz(ido, ma, resztvett) {
  const articleELEM = document.getElementById("ar");
  if (resztvett == true) {
    articleELEM.innerHTML += "lezárt";
  } else {
    const h = new Date(ido);
    let kulombseg = h - ma;
    if (h < 0) {
      articleELEM.innerHTML += "lezárt";
    } else if (kulombseg < 259200000) {
      articleELEM.innerHTML += "közelgő";
    } else if (kulombseg < 604800000) {
      articleELEM.innerHTML += "hamarosan";
    } else {
      articleELEM.innerHTML += "ráér";
    }
  }
}
