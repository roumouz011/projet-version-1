function inscriptionPatient() {

    let mdp = document.getElementById("mdpP").value;
    let cmdp = document.getElementById("cmdpP").value;

    if (mdp !== cmdp) {
        alert("Les mots de passe ne correspondent pas !");
        return false;
    }

    alert("Inscription patient réussie !");
    return true;
}
function inscriptionMedecin() {

    let mdp = document.getElementById("mdp").value;
    let cmdp = document.getElementById("cmdp").value;

    if (mdp !== cmdp) {
        alert("Les mots de passe ne correspondent pas !");
        return false;
    }

    alert("Inscription réussie !");
    return true;
}



function selectDoctor(name){

document.getElementById("medecin").value = name;

alert("Médecin choisi : " + name);

}


function selectTime(time){

document.getElementById("heure").value = time;

alert("Heure choisie : " + time);

}