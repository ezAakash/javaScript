console.log("script_loaded");

let sel_div = document.querySelector(".parent");

sel_div.addEventListener("mouseover", ()=>{
    sel_div.style.backgroundColor = "yellow";
});

sel_div.addEventListener("mouseout", ()=>{
    sel_div.style.backgroundColor = "skyblue";
});


window.addEventListener("mousemove", (details)=>{
    sel_div.style.top = details.clientY + "px";
    sel_div.style.left= details.clientX + "px";
});
