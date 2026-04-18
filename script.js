let inp = document.getElementById("inp");
let btn = document.querySelectorAll(".btn");
let eql = document.getElementById("equal");
let clear= document.getElementById("clear");
btn.forEach(elem => {
    elem.addEventListener("click", ()=>{
        inp.value = inp.value + elem.innerText;
        
    });
});

eql.addEventListener("click", ()=>{
    inp.value = eval(inp.value);
});
clear.addEventListener("click", ()=>{
    inp.value = "";
});