import { db } from "./firebase.js";

import {
    doc,
    getDoc,
    updateDoc,
    deleteDoc
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";


// =======================
// Récupération éléments
// =======================

const titleElement = document.querySelector("#view-title");
const categoryElement = document.querySelector("#view-category");
const contentElement = document.querySelector("#view-content");

const backButton = document.querySelector(".back-button");

const manageButton = document.querySelector(".manage-button");


// Popups

const overlay = document.querySelector("#overlay");

const actionModal = document.querySelector("#action-modal");

const editModal = document.querySelector("#edit-modal");

const deleteModal = document.querySelector("#delete-modal");


// Boutons

const editButton = document.querySelector("#edit-course");

const deleteButton = document.querySelector("#delete-course");

const saveEditButton = document.querySelector("#save-edit");

const confirmDeleteButton = document.querySelector("#confirm-delete");

const cancelDeleteButton = document.querySelector("#cancel-delete");


// Champs modification

const editTitle = document.querySelector("#edit-title");

const editCategory = document.querySelector("#edit-category");

const editContent = document.querySelector("#edit-content");



// =======================
// ID du cours
// =======================

const params = new URLSearchParams(window.location.search);

const courseId = params.get("id");



// =======================
// Gestion popup
// =======================

function openModal(modal){

    modal.classList.add("active");

    overlay.classList.add("active");

}


function closeModal(){

    document.querySelectorAll(".course-modal")
    .forEach(modal=>{

        modal.classList.remove("active");

    });


    overlay.classList.remove("active");

}



overlay.addEventListener("click", closeModal);



// =======================
// Retour
// =======================

backButton.addEventListener("click", ()=>{

    window.location.href="cours.html";

});



// =======================
// Ouvrir menu gestion
// =======================

manageButton.addEventListener("click", ()=>{

    openModal(actionModal);

});



// =======================
// Modifier
// =======================

editButton.addEventListener("click", ()=>{


    closeModal();


    editModal.classList.add("active");

    overlay.classList.add("active");


});




// =======================
// Sauvegarder modification
// =======================

saveEditButton.addEventListener("click", async ()=>{


    await updateDoc(
        doc(db,"cours",courseId),
        {

            titre: editTitle.value,

            categorie: editCategory.value,

            contenu: editContent.value

        }

    );


    location.reload();


});



// =======================
// Supprimer
// =======================

deleteButton.addEventListener("click", ()=>{


    closeModal();


    deleteModal.classList.add("active");

    overlay.classList.add("active");


});



confirmDeleteButton.addEventListener("click", async ()=>{


    await deleteDoc(
        doc(db,"cours",courseId)
    );


    window.location.href="cours.html";


});



cancelDeleteButton.addEventListener("click", closeModal);



// =======================
// Charger cours
// =======================

async function loadCourse(){


    const courseRef = doc(db,"cours",courseId);


    const snapshot = await getDoc(courseRef);



    if(snapshot.exists()){


        const course = snapshot.data();



        titleElement.textContent = course.titre;


        categoryElement.textContent = course.categorie;


        contentElement.textContent = course.contenu;



        // remplir formulaire modification

        editTitle.value = course.titre;

        editCategory.value = course.categorie;

        editContent.value = course.contenu;



    }


}


loadCourse();