const aiButton = document.querySelector("#ai-button");

const aiModal = document.querySelector("#ai-modal");

const aiOverlay = document.querySelector("#ai-overlay");

const input = document.querySelector("#ai-input");

const sendButton = document.querySelector("#send-ai");

const messages = document.querySelector("#ai-messages");

aiButton.addEventListener("click", () => {

    aiModal.classList.add("active");

    aiOverlay.classList.add("active");

});

function closeAI(){

    aiModal.classList.remove("active");

    aiOverlay.classList.remove("active");

}

aiOverlay.addEventListener("click", closeAI);

function addMessage(text, sender){

    const message = document.createElement("div");

    message.className = `ai-message ${sender}`;

    message.textContent = text;

    messages.appendChild(message);

    messages.scrollTop = messages.scrollHeight;

}

async function sendMessage(){

    const text = input.value.trim();

    if(!text) return;

    addMessage(text, "user");

    input.value = "";

    try{

        const response = await fetch("http://localhost:3000/chat",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({

                message:text

            })

        });

        const data = await response.json();

        addMessage(data.reply,"ai");

    }

    catch(error){

        console.error(error);

        addMessage("Impossible de contacter le serveur.","ai");

    }

}

sendButton.addEventListener("click", sendMessage);

input.addEventListener("keydown",(event)=>{

    if(event.key==="Enter"){

        sendMessage();

    }

});