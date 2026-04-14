<?php
require("coonexion.php");
$m=$_POST["m"];
$c=$_POST["cin"];
$n=$_POST["nom"];
$p=$_POST["pren"];
$e=$_POST["a"];
$nb=$_POST["Nb"];
$s=$_POST["s"];
$req="SELECT * FROM `assure` WHERE `Matricule`='$m'";
$res=mysqli_query($cnx,$req);
if(mysqli_num_rows($res)!=0){
    echo "Assuré déjà inscrit";
}
else{
    $ri="INSERT INTO `assure`(`Matricule`, `NCIN`, `Nom`, `Prenom`, `EtatCivil`, `NbrEnfant`, `NumType`)
     VALUES ('$m','$c','$n','$p','$e','$nb','$s')";
        mysqli_query($cnx,$ri);
        if(mysqli_affected_rows($cnx)>0){
            echo"Inscription faite avec succès";
        }
    
}
?>