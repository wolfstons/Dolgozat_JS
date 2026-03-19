import { adatok } from "./adat.js";
import {  statusz, szures } from "./fugveny.js";
import { megjelenit } from "./megjelenit.js";


megjelenit(adatok)
szures()
statusz(adatok.datum,"2026-03-19",adatok.resztvett)