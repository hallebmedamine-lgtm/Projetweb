<?php
require("coonexion.php");
$m=$_POST["m"];
$ds=$_POST["ds"];
$ms=$_POST["ms"];
$req="SELECT * FROM `assure` WHERE `Matricule`='$m'";
$rs=mysqli_query($cnx,$req);
if (mysqli_num_rows($rs)==0) {//3malna ==0 5ater el sql yabda men 0 moch men -1
    echo("verifier le matricule !!!!");
}
else {
$req="SELECT * FROM `soin` WHERE `Matricule`='$m' and `DateSoin`='$ds'";
$rs=mysqli_query($cnx,$req);
if (mysqli_num_rows($rs)!=0) {
    echo("un seule soin par  jour");
}
else {
    $ins="INSERT INTO `soin`(`Matricule`, `DateSoin`, `MontantSoin`)
    VALUES ('$m','$ds','$ms')";
    mysqli_query($cnx,$ins);
    if (mysqli_affected_rows($cnx)>0) {
        echo("ajout avec succee !!");
    }
}
}



?>