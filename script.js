window.addEventListener("scroll",()=>{
  document.getElementById("mainNav").style.display =
    window.scrollY > 200 ? "block" : "none";
});

function toggleDark(){
  document.body.classList.toggle("dark");
}

document.getElementById("searchInput").addEventListener("keyup",function(){
  let val=this.value.toLowerCase();
  document.querySelectorAll(".option-card-wrap").forEach(card=>{
    card.style.display =
      card.innerText.toLowerCase().includes(val) ? "block":"none";
  });
});
