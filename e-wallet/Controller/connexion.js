// ILISI Wallet - page de connexion
import {verifier} from "../model/data.js";

let input_email=document.querySelector("#email"); 
let input_mdp=document.querySelector("#mdp"); 
let btn_connexion=document.querySelector("#btn-connexion");
let button_afficher=document.querySelector("#btn-afficher-mdp");


btn_connexion.addEventListener("click",callback1); 

button_afficher.addEventListener("click",()=>{
    if(input_mdp.type=="password"){
        input_mdp.type="text";
        button_afficher.innerHTML="Masquer";
    }else{
        input_mdp.type="password";
        button_afficher.innerHTML="Afficher"
    }
});

function callback1(){
  let email=input_email.value;
  let mdp =input_mdp.value;
  let currentUser = verifier(email,mdp);

  if(currentUser){
      sessionStorage.setItem("currentUser",JSON.stringify(currentUser));
      window.location.href="accueil.html";
  }
  else{
       document.querySelector("#message-erreur").textContent="email or password incorrect";
      }}

