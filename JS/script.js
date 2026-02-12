// Esperamos a que todo el contenido HTML esté cargado antes de ejecutar el código
document.addEventListener('DOMContentLoaded', () => {
    
    // --- Preparación de la animación del texto ---
    
    // Seleccionamos el elemento que contiene el mensaje
    const message = document.querySelector('.message');
    // Guardamos el texto original ("Happy Valentine's Day")
    const text = message.innerText;
    // Limpiamos el contenido HTML para insertar las letras individualmente
    message.innerHTML = '';
    
    // Recorremos cada carácter del texto
    [...text].forEach((char, index) => {
        // Creamos un elemento span para cada letra
        const span = document.createElement('span');
        
        // Si el carácter es un espacio, usamos '&nbsp;' para que se respete el espacio vacío
        // Si no, usamos la letra normal
        span.innerHTML = char === ' ' ? '&nbsp;' : char;
        
        // Calculamos el retardo (delay) para la animación
        // Base: 5 segundos (lo que tarda el corazón en dibujarse)
        // Escalado: Aumentamos 0.1s por cada letra para que aparezcan en secuencia (efecto ola)
        const delay = 5 + (index * 0.1); 
        
        // Aplicamos dos retardos de animación separados por coma:
        // 1. Para 'letterEntry': retardo calculado 'delay'
        // 2. Para 'letterFloat': empieza 0.8s después de que entra la letra
        span.style.animationDelay = `${delay}s, ${delay + 0.8}s`;
        
        // Añadimos la letra al contenedor
        message.appendChild(span);
    });

    // --- Control de Animaciones Finales ---

    // Usamos setTimeout para iniciar la lluvia de frases y confeti
    // 6000ms = 6 segundos (5s de dibujo + 1s de margen)
    setTimeout(() => {
        startFallingPhrases();
        startConfetti(); // También iniciamos el confeti
    }, 6000);
});

// Función para generar la lluvia de frases bonitas
function startFallingPhrases() {
    // Lista de frases y palabras bonitas para mostrar
    const phrases = [
        "Te Amo", "Eres especial", "My Love", "Por siempre", "Mi vida", 
        "Juntos", "Cariño", "♥️", "Besos", "Eres genial", 
        "Love You", "Mi persona favorita", "Te quiero", "Always"
    ];

    // Definimos una paleta de colores románticos (rojos, rosas, blancos)
    const colors = ['#ff4d4d', '#ff0040', '#ff80ab', '#ffffff', '#e91e63', '#b71c1c'];
    
    // Creamos una frase nueva cada 300 milisegundos
    setInterval(() => {
        const el = document.createElement('div');
        el.classList.add('falling-phrase'); // Añadimos la clase CSS
        
        // Elegimos una frase al azar
        el.innerText = phrases[Math.floor(Math.random() * phrases.length)];
        
        // --- Propiedades Aleatorias ---
        
        // Color aleatorio
        el.style.color = colors[Math.floor(Math.random() * colors.length)];
        
        // Posición horizontal aleatoria (0 a 100% del ancho de pantalla)
        el.style.left = Math.random() * 95 + 'vw'; // 95 para evitar desbordes a la derecha
        
        // Duración de la caída aleatoria entre 4 y 8 segundos (más lento para poder leer)
        el.style.animationDuration = Math.random() * 4 + 4 + 's';
        
        // Tamaño de letra aleatorio entre 1.2rem y 2rem
        el.style.fontSize = Math.random() * 0.8 + 1.2 + 'rem';
        
        // Añadimos el elemento al cuerpo de la página
        document.body.appendChild(el);
        
        // --- Limpieza ---
        
        // Eliminamos el elemento del DOM después de 10 segundos
        setTimeout(() => {
            el.remove();
        }, 10000);
        
    }, 300); // Frecuencia de creación
}

// Función para generar el efecto de confeti
function startConfetti() {
    // Definimos una paleta de colores rosados y blancos
    const colors = ['#ff4d4d', '#ff9999', '#ffcccc', '#ffffff'];
    
    // Creamos una pieza de confeti cada 200 milisegundos
    setInterval(() => {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti'); // Añadimos la clase CSS base
        
        // --- Propiedades Aleatorias ---
        
        // Tamaño aleatorio entre 5px y 15px
        const size = Math.random() * 10 + 5 + 'px';
        
        // Color aleatorio de nuestra paleta
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        // Posición horizontal aleatoria (0 a 100% del ancho de pantalla)
        const left = Math.random() * 100 + 'vw';
        
        // Duración de la caída aleatoria entre 2 y 5 segundos
        const duration = Math.random() * 3 + 2 + 's';
        
        // Aplicamos los estilos dinámicos al elemento
        confetti.style.width = size;
        confetti.style.height = size;
        confetti.style.backgroundColor = color;
        confetti.style.left = left;
        confetti.style.animationDuration = duration;
        
        // Añadimos el confeti al cuerpo de la página
        document.body.appendChild(confetti);
        
        // --- Limpieza ---
        
        // Eliminamos el elemento del DOM después de 5 segundos para no sobrecargar la memoria
        setTimeout(() => {
            confetti.remove();
        }, 5000);
        
    }, 50); // Frecuencia de creación aumentada para más confeti
}
