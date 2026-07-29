const filtro = document.getElementById("filtro");


filtro.addEventListener("change",function(){


let valor=this.value;


let carros=document.querySelectorAll(".card");



carros.forEach(function(carro){


if(valor=="todos" ||
carro.dataset.marca==valor){


carro.style.display="block";


}

else{


carro.style.display="none";


}


});


});



// animação ao carregar

window.onload=function(){

console.log(
"AutoPrime Motors carregado"
);

};