// ILISI Wallet - page d'accueil

let btn_deconnexion=document.querySelector("#btn-deconnexion");
let btn_affichermdp=document.querySelector("#btn-afficher-mdp");

btn_deconnexion.addEventListener("click",signOut);
btn_affichermdp.addEventListener("click",show_Hide);
function signOut(){
    window.location.href="index.html";
}
function show_Hide(){
  

}