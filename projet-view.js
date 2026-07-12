import { db } from "./firebase.js";

import {
    doc,
    getDoc,
    updateDoc,
    deleteDoc
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";


// =======================
// ELEMENTS
// =======================

const titleElement = document.querySelector("#project-title");

const techElement = document.querySelector("#project-tech");

const descriptionElement = document.querySelector("#project-description");

const linkElement = document.querySelector("#project-link");

const backButton = document.querySelector(".back-button");

const manageButton = document.querySelector(".manage-button");

const overlay = document.querySelector("#overlay");

const actionModal = document.querySelector("#action-modal");

const editModal = document.querySelector("#edit-modal");

const deleteModal = document.querySelector("#delete-modal");


const editProjectButton = document.querySelector("#edit-project");

const deleteProjectButton = document.querySelector("#delete-project");

const saveEditButton = document.querySelector("#save-edit");

const confirmDeleteButton = document.querySelector("#confirm-delete");

const cancelDeleteButton = document.querySelector("#cancel-delete");


const editTitle = document.querySelector("#edit-title");

const editTech = document.querySelector("#edit-tech");

const editDescription = document.querySelector("#edit-description");

const editLink = document.querySelector("#edit-link");


// =======================
// ID DU PROJET
// =======================

const params = new URLSearchParams(window.location.search);

const projectId = params.get("id");


console.log("ID projet :", projectId);


// =======================
// CHARGEMENT PROJET
// =======================

async function loadProject(){


    const projectRef = doc(db,"projets",projectId);


    const snapshot = await getDoc(projectRef);



    if(snapshot.exists()){


        const project = snapshot.data();



        editTitle.value = project.titre;

        editTech.value = project.technologies;

        editDescription.value = project.description;

        editLink.value = project.lien;

        titleElement.textContent = project.titre;


        techElement.textContent = project.technologies;


        descriptionElement.textContent = project.description;


        linkElement.href = project.lien;


    }
    else{

        console.log("Projet introuvable");

    }


}

backButton.addEventListener("click", ()=>{

    window.location.href = "projets.html";

});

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

manageButton.addEventListener("click", ()=>{

    openModal(actionModal);

});

editProjectButton.addEventListener("click", ()=>{

    closeModal();

    editModal.classList.add("active");

    overlay.classList.add("active");

});

deleteProjectButton.addEventListener("click", ()=>{

    closeModal();

    deleteModal.classList.add("active");

    overlay.classList.add("active");

});

saveEditButton.addEventListener("click", async ()=>{


    await updateDoc(
        doc(db,"projets",projectId),
        {

            titre: editTitle.value,

            technologies: editTech.value,

            description: editDescription.value,

            lien: editLink.value

        }
    );


    location.reload();


});

confirmDeleteButton.addEventListener("click", async ()=>{


    await deleteDoc(
        doc(db,"projets",projectId)
    );


    window.location.href="projets.html";


});

cancelDeleteButton.addEventListener("click", closeModal);



loadProject();