function szamol() {
    let szeles = document.getElementById("szeles").value;
    let magas = document.getElementById("magas").value;
    let ar = document.getElementById("ar").value;

    let terulet = szeles * magas / 10000;
    let vegso = terulet * ar;

    document.getElementById("terulet").innerHTML = "Terület: " + terulet + " dm2";
    document.getElementById("koltseg").innerHTML = "Egységár: " + ar + " Ft/dm2";
    document.getElementById("vegso").innerHTML = "Összköltség: " + vegso + " Ft";
}