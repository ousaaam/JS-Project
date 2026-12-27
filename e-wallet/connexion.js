// ILISI Wallet - page de connexion


let input_email=document.querySelector("#email"); 
let input_mdp=document.querySelector("#mdp"); 
let btn_connexion=document.querySelector("#btn-connexion"); 


let client=
  {
    email: "zakaria@ilsi.ma",
    mdp:"123456"
  }; 

btn_connexion.addEventListener("click",callback); 

function callback(){
  let email=input_email.value;
  let mdp =input_mdp.value;
  if(email==client.email && mdp==client.mdp){
      window.location.href="accueil.html";
  }
  else{
   
       let errormsg=document.createElement("p"); 
       errormsg.textContent="email or password incorrect"; 
    let papa=document.querySelector("#message-erreur"); 
        papa.appendChild(errormsg);
      }
}

