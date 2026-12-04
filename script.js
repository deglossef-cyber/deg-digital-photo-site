document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("orderForm").addEventListener("submit",function(e){
  e.preventDefault();
  const name=document.getElementById("customer").value.trim();
  const service=document.getElementById("service").value;
  const quantity=document.getElementById("quantity").value;
  const details=document.getElementById("details").value.trim();
  const message=`Bonjour DEG DIGITAL PHOTO !\nNom : ${name}\nService : ${service}\nQuantité : ${quantity}\nPrécisions : ${details || "Aucune précision pour le moment."}`;
  window.open("https://wa.me/237657937224?text="+encodeURIComponent(message),"_blank");
});