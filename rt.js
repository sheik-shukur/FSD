const submitBtn = document.getElementById("submitBtn");
const output =document.getElementById("output");
console.log(userName)

submitBtn.addEventListener("click",(e)=>{
    const userName = document.getElementById("userName").value;
     e.preventDefault();
     output.innerHTML=userName
})