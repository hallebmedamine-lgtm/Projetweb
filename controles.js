// Cette fonction permet de vérifier si le paramètre ch est composé uniquement par des chiffres
function chiffres(ch) {
  let i = 1;
  while (ch[i] >= "0" && ch[i] <= "9" && i < ch.length) {
    i++;
  }
  return i == ch.length;
}
function alpha(ch) {
  let i = 0;
  ch = ch.toUpperCase();
  while ((ch[i] >= "A" && ch[i] <= "Z") || (ch[i] == " " && i < ch.length)) {
    i++;
  }
  return i == ch.length;
}

function verif1()
{
    let resultat=true
    let matricule=document.getElementById('matricule').value 
    let cin=document.getElementById('cin').value
    let nom=document.getElementById("z3").value
    let pr=document.getElementById("z4").value
    let e1=document.getElementById("z5").checked
    let e2=document.getElementById("z6").checked 
    let e3=document.getElementById("z7").checked
    let nb=document.getElementById("z8").value
    let s= document.getElementById("s").selectedIndex
    
    // Variables pour les checkboxes
    let parent = document.getElementById("z").checked
    let enfant = document.getElementById("m").checked
    let responsable = document.getElementById("h").checked
    let etudiant = document.getElementById("e").checked
    let travailleur = document.getElementById("t").checked
    let sansTravail = document.getElementById("l").checked
    
    // Vérification du matricule
    if(matricule.length!=10 || !chiffres(matricule) || matricule[0]=='0')
    {
        alert("Le matricule n'est pas conforme")
        resultat=false
    }
    
    // Vérification du CIN
    if(cin.length!=8 || !chiffres(cin) || (cin[0]!='0' && cin[0]!='1'))
    {
        alert("Le numéro de CIN n'est pas conforme")
        resultat=false
    }
    
    // Vérification du nom
    if(!(3<=nom.length && nom.length<=30)|| !alpha(nom)){
        alert("vérifier le nom")
        resultat=false
    }
    
    // Vérification du prénom
    if(!(3<=pr.length&&pr.length<=30)|| !alpha(pr)){
        alert("vérifier le prénom")
        resultat=false
    }
    
    // Vérification de l'état civil (un seul radio peut être coché - déjà géré par HTML)
    if(!e1 && !e2 && !e3){
        alert("choix obligatoire pour l'état civil")
        resultat=false
    }
    
    // Vérification du nombre d'enfants
    if((e1 && nb!=0) || nb<0){
        alert("vérifier le nb d'enfants")
        resultat=false
    }
    
    // Appliquer la même contrainte que les radio boutons pour "Etat sociale"
    // Un seul checkbox doit être coché comme un radio button
    let socialCheckedCount = 0
    if(parent) socialCheckedCount++
    if(enfant) socialCheckedCount++
    if(responsable) socialCheckedCount++
    
    if(socialCheckedCount === 0){
        alert("Veuillez choisir une option dans Etat sociale (Parent, Enfant ou Responsable)")
        resultat=false
    } else if(socialCheckedCount > 1){
        alert("Vous ne pouvez choisir qu'une seule option dans Etat sociale (comme pour les radio boutons)")
        resultat=false
    }
    
    // Appliquer la même contrainte que les radio boutons pour "Metier"
    // Un seul checkbox doit être coché comme un radio button
    let metierCheckedCount = 0
    if(etudiant) metierCheckedCount++
    if(travailleur) metierCheckedCount++
    if(sansTravail) metierCheckedCount++
    
    if(metierCheckedCount === 0){
        alert("Veuillez choisir une option dans Metier (Etudiant, Travailleur ou Sans Travail)")
        resultat=false
    } else if(metierCheckedCount > 1){
        alert("Vous ne pouvez choisir qu'une seule option dans Metier (comme pour les radio boutons)")
        resultat=false
    }
    
    // Vérification : si Enfant est coché, alors Etudiant doit être coché
    if(enfant && !etudiant){
        alert("Si vous êtes Enfant, vous devez être Etudiant")
        resultat=false
    }
    // Vérification du type d'assurance
    if(s==0){
        alert("choisir un type d'assurrance")
        resultat=false
    }
    
    
    
    return resultat
}function verif2() {
  let resultat = true;
  let matricule = document.getElementById("matricule").value;
  if (matricule.length != 10 || !chiffres(matricule) || matricule[0] == "0") {
    alert("Le matricule n'est pas conforme");
    resultat = false;
  }
  let ds = document.getElementById("dsoin").value;
  let d = new Date();
  if (ds == "" || new Date(ds) > d) {
    alert("verifier date !!!!!");
    resultat = false;
  }
  let m = document.getElementById("msoin").value;
  if (Number(m) < 0) {
    alert("verifier montant !!!!!");
    resultat = false;
  }
  return resultat;
}
function verif3() {
  let resultat = true;
  let nom = document.getElementById("z3").value;
  let pr = document.getElementById("z4").value;
  let matricule = document.getElementById("matricule").value;
  if (matricule.length != 10 || !chiffres(matricule) || matricule[0] == "0") {
    alert("Le matricule n'est pas conforme");
    resultat = false;
  }
  if (!(3 <= nom.length && nom.length <= 30) || !alpha(nom)) {
    alert("vérifier le nom");
    resultat = false;
  }
  if (!(3 <= pr.length && pr.length <= 30) || !alpha(pr)) {
    alert("vérifier le prénom");
    resultat = false;
  }
  let dd = document.getElementById("ddebut").value;
  let d = new Date();
  if (dd == "" || new Date(dd) > d) {
    alert("verifier date debut!!!!!");
    resultat = false;
  }
  let df = document.getElementById("dfin").value;
  if (df == "" || new Date(df) < new Date(dd) || new Date(df) > d) {
    alert("verifier date fin!!!");
    resultat = false;
  }
  return resultat;
}
