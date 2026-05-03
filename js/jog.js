const playBtn = document.getElementById("playBtn");
const transition = document.getElementById("transition");
const container = document.querySelector(".container");

const ambient = new Audio("ambient.mp3");
ambient.loop = true;
ambient.volume = 0.4;

const thunder = new Audio("thunder.mp3");

// Inicia som ambiente no primeiro clique
window.addEventListener("click", () => {
    ambient.play();
}, { once: true });

playBtn.addEventListener("click", () => {

    thunder.play();

    // Energia no botão
    playBtn.classList.add("energy");

    // Zoom na tela
    container.classList.add("zoom-out");

    // Abre portal
    transition.classList.add("show-transition");

setTimeout(() => {
    window.location.href = "jog.html";
}, 800);
let kills = 0;

function updateKills(){
    const el = document.getElementById("killNumber");

    el.innerText = kills;

    // 🔥 efeito quando aumenta
    el.style.transform = "scale(1.4)";
    setTimeout(()=> el.style.transform = "scale(1)", 150);
    fetch("voznome.mp3", {
  method: "POST",
  headers: {
    "xi-api-key": "SUA_API_KEY",
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    text: `Acesso autorizado. Bem-vindo, ${nome}`
  })
})
.then(res => res.blob())
.then(audio => {
    const url = URL.createObjectURL(audio);
    new Audio(url).play();
});
}

});

