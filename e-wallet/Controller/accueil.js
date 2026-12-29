// ILISI Wallet - page d'accueil

const tauxDevise={MAD:1,EUR:10.88,USD:10.24 };

const user= JSON.parse(sessionStorage.getItem("currentUser"));

if (!user) window.location.href="index.html";
// recuperation des elements dom 
const userName=document.querySelector("#titulaire");
const solde=document.querySelector("#solde");
const titulaire=document.querySelector(".title");
const userlogo=document.querySelector(".avatar");
const selectDevise=document.querySelector("#devise");
const deviseDefault=document.querySelector("#devise-affichee");
const depottype=document.querySelector(".total-depots");

//deconnexion
const deconnect=document.querySelector("#btn-deconnexion");
deconnect.addEventListener("click",()=>{
    sessionStorage.clear();
    window.location.href="index.html";
})

userName.textContent=user.nom +" " +user.prenom;
solde.textContent=user.solde.toFixed(2);
deviseDefault.textContent="MAD";
titulaire.textContent=user.nom+" "+user.prenom;
userlogo.textContent=user.nom.charAt(0)+" "+user.prenom.charAt(0);


selectDevise.addEventListener("change",()=>{
    const devise=selectDevise.value;
    const solde=user.solde;
    const converti=solde/tauxDevise[devise];

    document.querySelector("#devise-affichee").textContent=devise;
    document.querySelector("#solde").textContent=converti.toFixed(2);
    
})







