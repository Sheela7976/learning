const Input=document.querySelector(".input");
// const Name=document.querySelector(".Naam");

// Name.innerText=localStorage.myNaam

Input.addEventListener("input",(e)=>{
    localStorage.myNaam= e.target.value;
})
