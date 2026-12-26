🔐 Generador de Contraseñas Seguras
Aplicación web ligera y 100% local que genera contraseñas seguras de forma ilimitada. Todo el procesamiento ocurre en tu navegador: ningún dato se envía a ningún servidor.

https://img.shields.io/badge/estado-activo-brightgreen
https://img.shields.io/badge/licencia-libre-blue
https://img.shields.io/badge/dependencias-0-success

✨ Características
🔒 100% local: usa la API crypto.getRandomValues() del navegador para generar aleatoriedad criptográficamente segura.

⚡ Sin límites: genera tantas contraseñas como quieras, sin registro ni cuotas.

🎛️ Totalmente configurable:

Longitud de 8 a 128 caracteres.

Inclusión de minúsculas, mayúsculas, números y símbolos.

Excluir caracteres parecidos (i, l, 1, o, 0, O) para evitar confusiones.

Evitar triples repetidos (p. ej. aaa).

📊 Medidor de fuerza en tiempo real basado en la entropía real (bits) de la contraseña.

📋 Copiar al portapapeles con un clic.

⌨️ Atajo de teclado: Ctrl + Enter (o ⌘ + Enter en Mac) para generar al instante.

📱 Diseño responsive: funciona en escritorio y móvil.

🪶 Cero dependencias externas: HTML, CSS y JavaScript puros.

🌐 Funciona sin conexión: puedes guardarlo y usarlo offline.

🚀 Uso rápido
Descarga o clona este repositorio.

Abre el archivo index.html en tu navegador (no requiere servidor).

Ajusta las opciones a tu gusto y pulsa Generar contraseña.

💡 También puedes usar el atajo Ctrl + Enter (Windows/Linux) o ⌘ + Enter (Mac).

🗂️ Estructura del proyecto
text
.
├── index.html          # Estructura de la interfaz
├── css/
│   └── style.css       # Estilos y tema visual
└── js/
    └── app.js          # Lógica de generación y manejo de UI
index.html
Contiene la interfaz: cabecera con título, panel de salida con medidor de fuerza, y panel de configuración de opciones.

css/style.css
Define el tema oscuro con variables CSS (--bg, --card, --accent, etc.), layout responsive con grid y estilos para botones, etiquetas, medidor y campos de entrada.

js/app.js
Conjuntos de caracteres: LOWER, UPPER, DIGITS, SYMBOLS.

Utilidades seguras:

cryptoRandInt(maxExclusive): entero aleatorio sin sesgo mediante rechazo, usando crypto.getRandomValues.

sampleChar(set): extrae un carácter aleatorio de un conjunto.

shuffleArray(arr): mezcla aleatoria segura (Fisher–Yates).

removeSimilar(str): elimina caracteres visualmente confundibles.

calcEntropyBits(poolSize, length): calcula la entropía en bits (length * log2(poolSize)).

strengthFromEntropy(bits): clasifica la fuerza en Muy débil, Débil, Aceptable, Fuerte, Muy fuerte o Excelente.

generatePassword(opts):

Construye los conjuntos activos y el pool total.
Garantiza al menos un carácter de cada conjunto seleccionado.
Completa la longitud con caracteres del pool (opcionalmente evitando triples).
Mezcla el resultado para que las posiciones no sean predecibles.
UI bindings: se conectan los botones, checkboxes y campo de longitud para regenerar automáticamente al cambiar cualquier opción.

🔬 Cómo se calcula la fuerza
La entropía se calcula como:

text
entropía (bits) = longitud × log₂(tamaño del pool)
Clasificación:

Bits	Fuerza	Indicador
< 40	Muy débil	10%
40 – 59	Débil	25%
60 – 79	Aceptable	45%
80 – 99	Fuerte	70%
100 – 127	Muy fuerte	85%
≥ 128	Excelente	100%
🛡️ Seguridad
Se usa crypto.getRandomValues() con rechazo de muestras para evitar sesgo estadístico.

Cada contraseña se baraja con Fisher–Yates usando el mismo generador seguro.

No se almacena nada: ni en localStorage, ni en cookies, ni en servidores.

No hay peticiones de red: la app funciona íntegramente en local.

El botón de copiar usa navigator.clipboard cuando está disponible.

🌐 Compatibilidad
Navegador	Versión mínima recomendada
Chrome	60+
Firefox	55+
Edge	79+
Safari	11+
Requiere soporte para 
crypto.getRandomValues
 (todos los navegadores modernos lo tienen).

🧩 Personalización
Puedes modificar fácilmente:

Conjunto de símbolos: edita SYMBOLS en js/app.js.

Rango de longitud: ajusta min y max en el <input id="length"> de index.html y en getOpts().

Umbrales de fuerza: edita strengthFromEntropy() en js/app.js.

Tema visual: cambia las variables :root en css/style.css.

🤝 Contribuir
Las contribuciones son bienvenidas:

Haz un fork del proyecto.

Crea una rama para tu mejora (git checkout -b feature/nueva-funcion).

Realiza tus cambios y haz commit.

Envía un pull request.

📄 Licencia
Código libre. Puedes usarlo, modificarlo y distribuirlo sin restricciones.

❤️ Créditos
Hecho con cariño y foco en la seguridad. Si te sirve, ¡compártelo!

