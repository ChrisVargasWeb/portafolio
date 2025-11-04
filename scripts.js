// EXplicación para codigo java script


// creee una constante para boton envio de la secciòn formulario de contacto  asi el buscara  todos los botones que digan enviar (sendBtn)

const sendBtn = document.getElementById("sendBtn");      

//______________________________________________________________________________________________________________

//  Cuando el puntero entra al botón → lo agranda (scale(1.1)) y le agrega una sombra negra

  sendBtn.addEventListener("mouseenter", () => {
  sendBtn.style.transform = "scale(1.1)";
  sendBtn.style.boxShadow = "0 10px 10px rgba(23, 23, 23, 0.4)";
});
//______________________________________________________________________________________________________________

//  Cuando el puntero sale al botón → lo devuelve a su tamaño  (scale(1))  y le quite la sombra

sendBtn.addEventListener("mouseleave", () => {
  sendBtn.style.transform = "scale(1)";
  sendBtn.style.boxShadow = "none";
});

//______________________________________________________________________________________________________________

// Cuando el cliente de click en enviar formulario e boton se pondra en color rojo como alerta de envio

sendBtn.addEventListener("click", () => {        
  sendBtn.innerText = "Enviando...";                 // se cambia el text de d botin enviarmensaje a enviando
  sendBtn.style.background = "#c7002bff";
});

//______________________________________________________________________________________________________________


// Partículas simples en el footer pie pagina

const footer = document.querySelector(".footer");  //con esta constante busca el elemento con la clase footer

for (let i = 0; i < 400; i++) {     //creo 400 particulas el nuemro puede variar
  let circle = document.createElement("span"); // se crean la forma de las particulas en el document crear.
  circle.classList.add("particle");
  circle.style.left = Math.random() * 100 + "%";  //direccion donde se coloca la particula
  circle.style.animationDuration = 1 + Math.random() * 10 + "s"; //tiempo de ainmacion rapido a lento
  circle.style.opacity = Math.random();  //opacidad 
  footer.appendChild(circle);
};



//______________________________________________________________________________________________________________

//HABILIDADES SKILL


const skillButtons = document.querySelectorAll(".skill.info-btn"); //Selecciona todos los elementos que tengan las clases .skill.info-btn 
// (por ejemplo, botones o tarjetas de habilidades).

skillButtons.forEach(skill => {
  skill.addEventListener("click", () => {           // Acada uno le agrego un evento al hacer click
    const title = skill.getAttribute("data-title"); // toma los valores de cada evento al hacer click titulo
    const desc = skill.getAttribute("data-desc");// Descripcion
    const img = skill.getAttribute("data-img");//  imagen

    //  aqui tomo el enlace de la sweealert que esta en el html con el atributo swal.fire para mostar el alert con los datos
    //    imagen titulo y texto incluidos en mi html y le coloco botn cerrar en color azul  fondo blanco letras  gris .


    Swal.fire({
      title: title,
      text: desc,
      imageUrl: img,
      imageWidth: 80,
      imageHeight: 80,
      imageAlt: title,
      confirmButtonText: "Cerrar",
      confirmButtonColor: "#00c3ff",
      background: "#f9f9f9",
      color: "#333"
    });
  });
});
