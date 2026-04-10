// ===================================================
//  PORTADA ACADÉMICA: TECNOLOGÍA DE LA INFORMACIÓN II
//  Funcionalidad para marquesina, fecha dinámica y 
//  mejora de clonado para scroll infinito suave.
// ===================================================

document.addEventListener('DOMContentLoaded', () => {
    // 1. Configuración de fecha actual en el pie
    const fechaSpan = document.getElementById('fechaActual');
    if (fechaSpan) {
        const hoy = new Date();
        const opciones = { year: 'numeric', month: 'long', day: 'numeric' };
        const fechaFormateada = hoy.toLocaleDateString('es-ES', opciones);
        fechaSpan.textContent = fechaFormateada;
    }

    // 2. MEJORA DE LA MARQUESINA: clonado automático para lograr efecto infinito
    //    sin interrupciones, especialmente en resoluciones anchas.
    //    Tomamos el contenedor .marquesina-contenido y duplicamos su contenido
    //    para que el desplazamiento sea continuo y nunca muestre espacios en blanco.
    const marquesinaWrapper = document.querySelector('.marquesina-wrapper');
    const marquesinaContenido = document.getElementById('marquesinaTexto');
    
    if (marquesinaContenido && marquesinaWrapper) {
        // Clonamos el contenido principal y lo añadimos al mismo contenedor
        // así el texto se duplica y la animación CSS con translateX nunca deja hueco.
        const contenidoOriginal = marquesinaContenido.innerHTML;
        // Creamos un nuevo span/clon con el mismo texto
        const cloneSpan = document.createElement('span');
        cloneSpan.className = 'mensaje-movil clone-marquee';
        cloneSpan.innerHTML = contenidoOriginal;
        // Añadimos el clon al contenedor .marquesina-contenido
        marquesinaContenido.appendChild(cloneSpan);
        
        // Agregamos estilos extra para que no haya margen entre elementos
        const estiloClone = document.createElement('style');
        estiloClone.textContent = `
            .marquesina-contenido .clone-marquee {
                margin-left: 2rem;
                display: inline-block;
            }
            /* Ajuste para que el ancho se duplique y la animación sea perfecta */
            .marquesina-contenido {
                white-space: nowrap;
                animation: scrollMarquee 26s linear infinite;
            }
        `;
        document.head.appendChild(estiloClone);
        
        // Para dispositivos táctiles, si la animación es muy rápida, ajustamos según el ancho real
        // detectamos el ancho del texto y wrapper, podemos modificar duración dinámicamente (opcional)
        function ajustarDuracionMarquesina() {
            if (!marquesinaContenido || !marquesinaWrapper) return;
            const contenidoAncho = marquesinaContenido.scrollWidth;
            const wrapperAncho = marquesinaWrapper.clientWidth;
            if (contenidoAncho > wrapperAncho) {
                // La velocidad base será: más ancho = más duración para mantener velocidad legible
                const proporcion = contenidoAncho / wrapperAncho;
                let nuevaDuracion = Math.max(12, proporcion * 5.5);
                nuevaDuracion = Math.min(nuevaDuracion, 40);
                marquesinaContenido.style.animationDuration = `${nuevaDuracion}s`;
            } else {
                marquesinaContenido.style.animationDuration = `22s`;
            }
        }
        
        // Ajustar cuando cambia el tamaño de la ventana
        window.addEventListener('resize', () => {
            ajustarDuracionMarquesina();
        });
        
        // Llamada inicial para sincronizar duración justo después del clonado
        setTimeout(() => {
            ajustarDuracionMarquesina();
        }, 50);
        
        // También añadimos pausa al pasar mouse (opcional para mejor UX)
        marquesinaWrapper.addEventListener('mouseenter', () => {
            marquesinaContenido.style.animationPlayState = 'paused';
        });
        marquesinaWrapper.addEventListener('mouseleave', () => {
            marquesinaContenido.style.animationPlayState = 'running';
        });
    } else {
        // fallback si no existe marquesina, no hacemos nada
        console.log("Marquesina no encontrada, pero el diseño funciona igual");
    }

    // 3. Efecto adicional: dinámica de bienvenida en consola (opcional)
    console.log("%c🏫 PORTADA CAMPUS TEXCOCO | TECNOLOGÍA DE LA INFORMACIÓN II", "color: #ffb347; font-size: 14px; font-weight: bold;");
    console.log("%cDocente: FELIX JONATHAN GASPARIANO REYES | Alumno: FELIX JONATHAN", "color: #1e6f5c; font-size: 12px;");

    // 4. Si la imagen central falla al cargar (por red o bloqueo), se coloca una imagen alternativa local simulada
    const imagenCentral = document.getElementById('mainImage');
    if (imagenCentral) {
        imagenCentral.addEventListener('error', function() {
            // En caso de que placehold.it o la URL no responda, mostramos un respaldo con SVG inline o texto elegante
            this.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 400"%3E%3Crect width="700" height="400" fill="%232c3e50"/%3E%3Ctext x="50%25" y="50%25" font-size="28" font-family="Arial, sans-serif" fill="%23FFC107" text-anchor="middle" dominant-baseline="middle"%3ETECNOLOGÍA DE LA INFORMACIÓN II%3C/text%3E%3Ctext x="50%25" y="65%25" font-size="16" fill="%23ffffff" text-anchor="middle"%3ECAMPUS TEXCOCO%3C/text%3E%3C/svg%3E';
            this.style.objectFit = 'cover';
            this.alt = "Imagen institucional Tecnologías de la Información II";
        });
    }
    
    // 5. Se mejora la accesibilidad: Títulos y roles implícitos (no obligatorio pero bonito)
    const portadaCard = document.querySelector('.portada-card');
    if (portadaCard) {
        portadaCard.setAttribute('aria-label', 'Portada académica - Tecnologías de la Información II');
    }
    
    // 6. Evento para mostrar animación sutil al cargar (ya está en CSS, pero aseguramos clases)
    document.body.classList.add('loaded');
    
    // 7. Extra: Si se desea un efecto dinámico en la marquesina, el clonado garantiza mensaje sin cortes
    //    Además, si el usuario redujo la ventana drásticamente, reajustamos la duración al rotar.
    window.addEventListener('orientationchange', () => {
        setTimeout(() => {
            if (typeof ajustarDuracionMarquesina === 'function') ajustarDuracionMarquesina();
        }, 100);
    });
});