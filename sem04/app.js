const $item = document.getElementById("item");
const $btn = document.getElementById("btnAgregar");
const $lista = document.getElementById("lista");

const compras = []

function render(){
    $lista.innerHTML ="";
    
    compras.forEach((texto, idx)=>{
        const li = document.createElement("li");
        li.textContent = texto;
        const bntDel = document.createElement("button");
        bntDel.textContent= "Quitar"
        bntDel.addEventListener("click",()=>{
            compras.splice(idx,1);
            render();
        });
        li.appendChild(bntDel);
        $lista.appendChild(li);
    });
}

$btn.addEventListener("click",()=>{
    const valor = $item.value.trim();
    if (!valor) return;
    compras.push(valor);
    $item.value=""
    render();
});