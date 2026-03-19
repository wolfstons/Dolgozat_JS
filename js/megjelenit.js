
export function megjelenit(adatok) {
  const ulELEM = document.getElementById("ul");
  ulELEM.innerHTML=""

  console.log(adatok);
  adatok.forEach((elem) => {
    console.log(adatok);
 ulELEM.innerHTML += "<li>"
    ulELEM.innerHTML += `
        <span>${elem.nev}</span>
        <span>${elem.nemzetiseg}</span>`;

    if (elem.resztvett == true) {
      ulELEM.innerHTML += `
            <span class="jo">✔️</span>`;
    } else {
      ulELEM.innerHTML += `
           <span class="nemjo"> ❗</span>`;
    }
    ulELEM.innerHTML+="</li>";
  });
}
