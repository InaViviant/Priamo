
# Priamo Design - Página de Prueba

Esta es una página web de prueba para **Priamo Design**, una pequeña empresa dedicada a la fabricación artesanal de mesas canadienses. Actualmente se muestran **dos modelos** de mesas y la página está diseñada con fines de prueba y demostración de funcionalidades web, no como un sitio oficial.

## 🌐 Descripción del Proyecto

El sitio busca representar una pequeña pyme con diseño moderno, uso de animaciones suaves, integración básica con redes sociales y un botón de contacto vía WhatsApp. El contenido está completamente en español y orientado a clientes de Argentina (envíos a Buenos Aires).

## 🛠️ Tecnologías Usadas

- **HTML5**: estructura semántica de la página.
- **CSS3**: diseño personalizado, animaciones, estilo responsivo.
- **JavaScript (vanilla)**: efectos interactivos, scroll suave, integración con WhatsApp.

## 📁 Estructura de Archivos

```
/
├── index.html         # Estructura principal de la página
├── style.css          # Estilos personalizados y animaciones
└── scripts.js         # Funciones JavaScript (interacciones, animaciones, contacto)
```

## 🪵 Modelos de Mesas

1. **Mesa Canadiense Pequeña**
   - Madera de pino canadiense
   - Capacidad: 6–8 personas
   - Acabado: barniz natural mate
   - Precio: $95.000 ARS

2. **Mesa Canadiense Grande**
   - Madera de roble canadiense
   - Capacidad: 8–10 personas
   - Acabado: laca brillante
   - Precio: $125.000 ARS

## 📞 Funcionalidad de Contacto

Cada producto tiene un botón **"Consultar Disponibilidad"** que redirige a WhatsApp con un mensaje prearmado.

```js
function contactar(modelo) {
  const mensaje = `Hola! Me interesa consultar sobre la ${modelo}...`;
  window.open(`https://wa.me/5491123456789?text=${mensaje}`, '_blank');
}
```

## 🎨 Estilo Visual

- Diseño minimalista con fondo degradado.
- Hero con logo flotante.
- Sección de productos con tarjetas animadas.
- Íconos interactivos para redes sociales.
- Responsive para dispositivos móviles.

## 🚀 Funciones JavaScript

- **Scroll suave** al hacer clic en los enlaces internos.
- **Animación de entrada** para las tarjetas de productos.
- **Animación y hover** en los íconos sociales.
- **Carga condicional del logo** (aunque en entorno de prueba puede no aplicarse).

## 📸 Logo

El logo se carga desde `./Imagenes/Priamo Design.jpg`. En entornos que lo soporten, se intenta cargar dinámicamente como recurso binario (opcional).

## ⚠️ Nota Importante

Este sitio **no está en producción**, es solamente un proyecto de prueba para simular un sitio de pyme. No representa una tienda real ni contiene integraciones comerciales activas.

---

Desarrollado como prototipo de sitio para prácticas o presentación de funcionalidades web básicas.
