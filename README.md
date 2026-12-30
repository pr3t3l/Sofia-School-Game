# Wildstar y las estrellas perdidas

[Abrir el juego](https://alfredopretelvargas.com/wildstar/aventura/) · [Guía de desarrollo y pruebas](LEEME.md)

Aventura bilingüe con voz, pensada para jugar en familia. Las primeras catorce etapas enseñan conteo, signos, manos, monedas y sonidos del inglés. A partir de la etapa 15, la ruta sigue por mundos de seis niveles. Se vuelven a practicar las destrezas anteriores junto con nuevos desafíos y un repaso adaptado a las respuestas.

- **Continuar** muestra el siguiente nivel. Cada nivel superado por primera vez suma una insignia. En **Mis premios** se puede elegir un compañero de viaje.
- **Practicar** abre 60 actividades con corrección automática. Las primeras tres trabajan dedos, valor de la moneda de cinco y pago exacto. Hay también 40 propuestas para hacer en familia y 15 lecturas originales con preguntas.
- **ES / EN** cambia el idioma de las instrucciones. Las palabras que se estudian en inglés conservan su pronunciación en inglés.
- Para ver el informe, mantén pulsado el engranaje de la portada durante 1,5 segundos. Permite descargar métricas en CSV y guardar o restaurar una partida completa en JSON.

El juego guarda los datos en el dispositivo. Para viajar, espera el aviso de que ambos idiomas están listos sin conexión. Antes de cambiar de aparato o borrar los datos del sitio, descarga una copia JSON. Las carpetas públicas del juego contienen código, ilustraciones y audios. Los documentos escolares permanecen en privado.

Para probar desde esta carpeta, ejecuta `python -m http.server 8767 --bind 127.0.0.1` y abre http://127.0.0.1:8767/.
