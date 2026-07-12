import { showToast } from "./toast.js";

import { auth } from "./firebase.js";

import {
    onAuthStateChanged,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut

} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";



// BOUTONS

const loginButton = document.querySelector("#login-button");

const signupButton = document.querySelector("#signup-button");

const logoutButton = document.querySelector("#logout-button");


// POPUPS

const loginModal = document.querySelector("#login-modal");

const signupModal = document.querySelector("#signup-modal");

const overlay = document.querySelector("#auth-overlay");




// INPUTS

const loginEmail = document.querySelector("#login-email");

const loginPassword = document.querySelector("#login-password");

const signupEmail = document.querySelector("#signup-email");

const signupPassword = document.querySelector("#signup-password");

const logoutOverlay = document.getElementById("logout-overlay");
const logoutModal = document.getElementById("logout-modal");

const cancelLogout = document.getElementById("cancel-logout");
const confirmLogout = document.getElementById("confirm-logout");


// ACTIONS

const loginSubmit = document.querySelector("#login-submit");

const signupSubmit = document.querySelector("#signup-submit");




// OUVRIR POPUP

function openModal(modal){

    modal.classList.add("active");

    overlay.classList.add("active");

}



// FERMER POPUP

function closeModal(){

    loginModal.classList.remove("active");

    signupModal.classList.remove("active");

    overlay.classList.remove("active");

}



overlay.addEventListener("click", closeModal);



// OUVERTURE

loginButton.addEventListener("click", ()=>{

    openModal(loginModal);

});



signupButton.addEventListener("click", ()=>{

    openModal(signupModal);

});




// CREATION COMPTE

signupSubmit.addEventListener("click", async ()=>{

    if(!signupEmail.value || !signupPassword.value){

    showToast("Veuillez remplir tous les champs.");

    return;

}


    try{


        await createUserWithEmailAndPassword(

            auth,

            signupEmail.value,

            signupPassword.value

        );


        showToast("Compte créé avec succès !", "success");

        closeModal();


    }

    catch(error){

        showToast(error.message, "error");

    }


});




// CONNEXION

loginSubmit.addEventListener("click", async ()=>{

    if(!loginEmail.value || !loginPassword.value){

    showToast("Veuillez remplir tous les champs.", "error");

    return;

}


    try{


        await signInWithEmailAndPassword(

            auth,

            loginEmail.value,

            loginPassword.value

        );


        showToast("Connexion réussie !", "success");

        closeModal();


    }

    catch(error){

        showToast("Adresse mail ou mot de passe incorrect .", "error");

    }


});




// UTILISATEUR CONNECTE

onAuthStateChanged(auth,(user)=>{


    if(user){

        loginButton.style.display="none";

        signupButton.style.display="none";

        logoutButton.style.display="block";


    }
    else{

        loginButton.style.display="block";

        signupButton.style.display="block";

        logoutButton.style.display="none";

    }


});

logoutButton.addEventListener("click", () => {

    logoutOverlay.classList.add("active");
    logoutModal.classList.add("active");

});

function closeLogoutModal(){

    logoutOverlay.classList.remove("active");
    logoutModal.classList.remove("active");

}

cancelLogout.addEventListener("click", closeLogoutModal);

logoutOverlay.addEventListener("click", closeLogoutModal);

confirmLogout.addEventListener("click", async () => {

    try{

        await signOut(auth);

        closeLogoutModal();

        showToast("Déconnexion réussie !", "success");

    }

    catch(error){

        showToast("Une erreur est survenue.", "error");

        console.error(error);

    }

});