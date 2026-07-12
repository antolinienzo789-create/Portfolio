export function showToast(message, type="error"){


    let toast = document.querySelector(".toast");


    if(!toast){

        toast = document.createElement("div");

        toast.className="toast";

        document.body.appendChild(toast);

    }


    toast.textContent = message;


    toast.className = `toast ${type}`;


    setTimeout(()=>{

        toast.classList.add("active");

    },10);



    setTimeout(()=>{

        toast.classList.remove("active");

    },3000);


}