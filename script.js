
document.getElementById("startBtn").onclick = () => {
  document.getElementById("intro").classList.add("hidden");
  document.getElementById("main").classList.remove("hidden");
};

document.querySelectorAll(".balloon").forEach(balloon => {
  balloon.addEventListener("click", () => {
    let w = balloon.getAttribute("data-word");
    document.getElementById("wordReveal").innerText = w;
    balloon.style.opacity = "0";
    balloon.style.pointerEvents = "none";
  });
});

// floating hearts
setInterval(()=>{
  let h = document.createElement("div");
  h.className = "heart";
  h.innerHTML = "💗";
  h.style.position="fixed";
  h.style.left=Math.random()*100+"vw";
  h.style.top="100vh";
  h.style.fontSize="20px";
  h.style.animation="rise 4s linear forwards";
  document.body.appendChild(h);
  setTimeout(()=>h.remove(),4000);
},500);

let style = document.createElement('style');
style.innerHTML = `
@keyframes rise {
  0%{transform:translateY(0);}
  100%{transform:translateY(-120vh); opacity:0;}
}`;
document.head.appendChild(style);
