window.onload = () => {
  setTimeout(() => {
    document.getElementById("preloader").style.display = "none";
  }, 2500);
};

const messages = ["Tratare de llevarte un dulce al dia", "Ahi lees todas las tarjetas o te pellizco"];
const bubble = document.getElementById("message-bubble");
let msgIndex = 0;
function showNextMessage() {
  bubble.style.opacity = 0;
  setTimeout(() => {
    bubble.textContent = messages[msgIndex];
    bubble.style.opacity = 1;
    msgIndex = (msgIndex + 1) % messages.length;
  }, 600);
}
setInterval(showNextMessage, 3000);
showNextMessage();

const cards = document.querySelectorAll(".card");
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modal-title");
const modalComments = document.getElementById("modal-comments");
const closeBtn = document.querySelector(".close");

const commentsData = {
  "Agosto": ["🌹 Se me ocurre podemos hacer un mini picnic en el receso", "✨ Ver alguna pelicula si tenes libre un dia", "🎂 Quiero comprate un pastelito por tu cumple (ultra mega atrasado jaja)", "🎁 Darte un regalo pero bonito (tambien por tu cumple ultra atrasado)", "🏠 Salir a pasear o puedo llegar ahi a tu casita o llevarte luego de la u (te pido algo rico ahi)"],
  "Septiembre": ["🚗 Llevarte a un nose, a un mini parque de juegos o un arcade", "🎹 Tocarte unas canciones del piano", "🐶 Conozcas a los perritos", "🏀 Jugar un deporte, tipo basket jeje si perdes hay penitencia", "🎬 Ir a ver la pelicula esa de los demonios jeje"],
  "Octubre": ["📚 Estudiar para los examenes", "🛒 Ir de shopping jejej", "🎨 Hacer unas pinturas con acuarelas jeje", "🎃 Disfrazarnos pero bieeen asi un disfraz bonito", "🎮 Juguemos algo en el wii, tipo el mario"],
  "Noviembre": ["🍬 Quiero invitarte a una fiesta de un familiar", "🌼 Darte unas florecitas", "📖 Otra vez estudiar...", "🍕 Ir a comer algo cuando acaben todas las clases"],
  "Diciembre": ["🧁 Hacer unos cupcakes o galletas", "🍭 Invitarte a mi cumple :3", "🎄 Hacer un intercambio de regalitos de navidad", "🎊 Una despedida de fin de año"]
  ,
  "23": ["Me tarde algo mas modificando el coso este :))"],
  "24": ["🍿 Noche de pelis con palomitas", "🧩 Resolver un rompecabezas juntos", "📱 Crear una playlist compartida", "🌙 Paseo nocturno corto"],
  "25": ["Tenemos el periodo del receso o antes de la clase de analisis para hacer algo, te llevo un dulce"],
  "26": ["Demos un tour jaja, ahh noo es el examen ya me acorde"],
  "27": ["Es sabado pero aca si me vas a decir que no"],
  "28": ["Y el domingo menos me vas aceptar algo "],
  "29": ["Puchis este es el examen del lunes, un bombon de llevo del rojo 🍬"],
  "30": ["JSJSAJ es tu examen de etica, puedo llegar a darte un desayuno del mac o te quedas y estudimos el del miercoles" ]
};

cards.forEach(card => {
  card.addEventListener("click", () => {
    card.style.animation = "clickBounce 0.5s ease forwards";
    card.querySelector("h2").style.transform = "scale(1.1)";
    cards.forEach(c => { if(c !== card) c.style.opacity = 0; });

    // soporta tarjetas con data-month (meses) o data-day (dias)
    const month = card.dataset.month;
    const day = card.dataset.day;
    modalTitle.textContent = month ? month : (day ? `Día ${day}` : "Detalle");
    modalComments.innerHTML = "";

    const key = month ? month : (day ? day : null);
    // Special case: día 24 -> mostrar imagen y texto específico
    if (day === "24") {
      modalComments.innerHTML = "";
      const imgLi = document.createElement("li");
      const imgEl = document.createElement("img");
      imgEl.src = "./img/manos_snoopy.jpg";
      imgEl.alt = "manos snoopy";
      imgEl.className = "modal-img";
      imgLi.appendChild(imgEl);
      modalComments.appendChild(imgLi);

      const textLi = document.createElement("li");
      textLi.textContent = "jsja este hace rato lo tengo guardado";
      textLi.style.animationDelay = `0s`;
      modalComments.appendChild(textLi);
    } else if (day === "25") {
      // mostrar imagen y texto específico para el día 25
      modalComments.innerHTML = "";
      const imgLi25 = document.createElement("li");
      const imgEl25 = document.createElement("img");
      imgEl25.src = "./img/dibujo.jpeg";
      imgEl25.alt = "dibujo";
      imgEl25.className = "modal-img";
      imgLi25.appendChild(imgEl25);
      modalComments.appendChild(imgLi25);

      const textLi25 = document.createElement("li");
      textLi25.textContent = "Tenemos el periodo del receso o antes de la clase de analisis para hacer algo, te hago este dibujo aunque no apuntas";
      textLi25.style.animationDelay = `0s`;
      modalComments.appendChild(textLi25);
    } else if (day === "30") {
      // mostrar imagen y texto específico para el día 30
      modalComments.innerHTML = "";
      const imgLi30 = document.createElement("li");
      const imgEl30 = document.createElement("img");
      imgEl30.src = "./img/manos-hello.jpg";
      imgEl30.alt = "manos hello";
      imgEl30.className = "modal-img";
      imgLi30.appendChild(imgEl30);
      modalComments.appendChild(imgLi30);

      const textLi30 = document.createElement("li");
      textLi30.textContent = "JSJSAJ es tu examen de etica, puedo llegar a darte un desayuno del mac o te quedas y estudimos el del miercoles";
      textLi30.style.animationDelay = `0s`;
      modalComments.appendChild(textLi30);
    } else if (key && commentsData[key]) {
      commentsData[key].forEach((comment, i) => {
        const li = document.createElement("li");
        li.textContent = "• " + comment;
        li.style.animationDelay = `${i * 0.8}s`;
        modalComments.appendChild(li);
      });
    } else {
      // fallback para dias sin comentarios: mostrar mensaje genérico
      const li = document.createElement("li");
      li.textContent = "• Aquí podrías añadir una nota para este día :)";
      li.style.animationDelay = `0s`;
      modalComments.appendChild(li);
    }

    setTimeout(() => {
      modal.style.display = "flex";
      card.style.animation = "idleMove 4s ease-in-out infinite alternate";
      card.querySelector("h2").style.transform = "scale(1)";
    }, 500);
  });
});

closeBtn.addEventListener("click", () => {
  const cloud = document.querySelector(".cloud-modal");
  cloud.style.animation = "cloudOut 0.6s forwards";

  setTimeout(() => {
    modal.style.display = "none";
    cloud.style.animation = "cloudIn 0.8s ease forwards";
    cards.forEach(c => {
      c.style.opacity = 1;
      c.style.transform = "scale(1)";
      c.querySelector("h2").style.fontSize = "22px";
    });
  }, 600);
});


const floatingContainer = document.getElementById("floating-snoopys");
const snoopyImgs = ["amor.png","apenado.png","gracioso.png","llorando.png","mago.png","muerto.png","quieto.png","sonrojado.png"];
function spawnSnoopy() {
  const img = document.createElement("img");
  img.src = `./img/${snoopyImgs[Math.floor(Math.random() * snoopyImgs.length)]}`;
  img.style.left = Math.random() * window.innerWidth + "px";
  img.style.top = window.innerHeight + "px";
  img.style.animationDuration = (5 + Math.random()*5) + "s";
  floatingContainer.appendChild(img);
  setTimeout(() => floatingContainer.removeChild(img), 10000);
}
setInterval(spawnSnoopy, 2000);

const floatingMessagesContainer = document.getElementById("floating-messages");
const floatingTexts = ["Me va dar algo", "ahi lees bien", "explote la mente aca", "Yosi", "jeje"];
function spawnFloatingMessage() {
  const msgDiv = document.createElement("div");
  msgDiv.classList.add("floating-message");
  msgDiv.textContent = floatingTexts[Math.floor(Math.random() * floatingTexts.length)];
  msgDiv.style.left = Math.random() * window.innerWidth + "px";
  msgDiv.style.top = window.innerHeight + "px";
  msgDiv.style.animationDuration = (5 + Math.random() * 5) + "s";
  floatingMessagesContainer.appendChild(msgDiv);
  setTimeout(() => floatingMessagesContainer.removeChild(msgDiv), 10000);
}
setInterval(spawnFloatingMessage, 2000);
