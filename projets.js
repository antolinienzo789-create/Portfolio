import { showToast } from "./toast.js";

import { db, auth } from "./firebase.js";

import {
    collection,
    addDoc,
    getDocs,
    query,
    where
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";



// =======================
// ELEMENTS
// =======================


const openButton = document.querySelector("#open-project-modal");

const modal = document.querySelector("#project-modal");

const overlay = document.querySelector("#project-overlay");


const saveButton = document.querySelector("#save-project");

const cancelButton = document.querySelector("#cancel-project");


const titleInput = document.querySelector("#project-title");

const techInput = document.querySelector("#project-tech");

const descriptionInput = document.querySelector("#project-description");

const linkInput = document.querySelector("#project-link");


const projectsGrid = document.querySelector("#projects-grid");




// =======================
// POPUP
// =======================


openButton.addEventListener("click", ()=>{


    modal.classList.add("active");

    overlay.classList.add("active");


});




function closeModal(){


    modal.classList.remove("active");

    overlay.classList.remove("active");


}



cancelButton.addEventListener("click", closeModal);

overlay.addEventListener("click", closeModal);




// =======================
// AJOUT PROJET
// =======================


saveButton.addEventListener("click", async ()=>{


    const title = titleInput.value.trim();

    const tech = techInput.value.trim();

    const description = descriptionInput.value.trim();

    const link = linkInput.value.trim();



    if(!title || !tech || !description){

        showToast("Veuillez remplir tous les champs.");

        return;

    }




    try{


        const docRef = await addDoc(collection(db, "projets"), {

    titre: title,

    technologies: tech,

    description: description,

    lien: link,

    date: new Date(),

    userId: auth.currentUser.uid

});



        createProjectCard(
    docRef.id,
    title,
    tech,
    description,
    link
);



        titleInput.value="";

        techInput.value="";

        descriptionInput.value="";

        linkInput.value="";


        closeModal();



        console.log("Projet enregistré !");



    }catch(error){


        console.error(
            "Erreur Firebase :",
            error
        );


    }


});




// =======================
// CREATION CARTE
// =======================


function createProjectCard(id, title, tech, description, link){


    const card = document.createElement("div");


    card.className="project-card";


    card.innerHTML = `

        <h2>${title}</h2>

        <p class="project-tech">
            ${tech}
        </p>

        <p>
            ${description.length > 120 
? description.substring(0,120) + "..." 
: description}
        </p>

    `;


    card.addEventListener("click", ()=>{

        window.location.href = `projet-view.html?id=${id}`;

    });


    projectsGrid.appendChild(card);


}




// =======================
// CHARGER PROJETS
// =======================


async function loadProjects(){

    const q = query(

        collection(db, "projets"),

        where("userId", "==", auth.currentUser.uid)

    );

    const snapshot = await getDocs(q);

    snapshot.forEach((doc)=>{

        const project = doc.data();

        createProjectCard(

            doc.id,

            project.titre,

            project.technologies,

            project.description,

            project.lien

        );

    });

}

onAuthStateChanged(auth, (user) => {

    if(user){

        loadProjects();

    }

});