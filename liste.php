<?php
require("coonexion.php");
$m=$_POST['m'];
$db=$_POST['db'];
$df=$_POST['df'];
$req="SELECT * FROM `assure` WHERE `Matricule`='$m'";
$rs=mysqli_query($cnx,$req);
if(mysqli_num_rows($rs)==0){
    echo("verifier le matricule");
}
else{
    $req="SELECT * FROM `soin` 
    WHERE `Matricule`='$m' AND `DateSoin` BETWEEN '$db' AND '$df'";
    $res=mysqli_query($cnx,$req);
    if(mysqli_num_rows($res)==0){
        echo("Aucun soin enregistré pour cette période");
    }
    else{
        $req="SELECT  `DateSoin`, `MontantSoin` FROM `soin` 
        WHERE `Matricule`='$m' AND `DateSoin` BETWEEN '$db' AND '$df'";
        $res=mysqli_query($cnx,$req);
        echo"<table border='2'>
        <tr>
            <td>N°</td>
            <td>Date de soin</td>
            <td>Montant de soin</td>
        </tr>";
        $i=1;
        while($t=mysqli_fetch_array($res)){
            echo"<tr>
            <td>$i</td>
            <td>$t[0]</td>
            <td>$t[1]</td>
        </tr>";
        $i+=1;
        }
    echo"</table>";
    }
        
    }
  
?>