# 24 días para recordarte cuánto te amo

Calendario de Adviento interactivo de 24 casitas. El sitio es estático: no usa servidor de aplicación, dependencias de instalación ni variables de entorno.

## Probar en local

Desde la raíz, ejecuta:

```sh
python -m http.server 8000 --directory dist
```

Abre `http://localhost:8000/`. Para que funcionen los módulos de JavaScript, usa un servidor HTTP y no abras el HTML directamente como archivo.

## Desplegar en Vercel

Importa el repositorio en Vercel con la raíz del proyecto sin cambiar. `vercel.json` establece el preset **Other**, omite el paso de compilación y sirve la carpeta `dist`. No hace falta registrar variables de entorno.

La música intenta arrancar al cargar la portada. Si el navegador bloquea el sonido automático, se inicia con el primer toque o clic en la página. **Abrir el pergamino** activa la música con ese mismo toque. Si el navegador no la inicia, en el pergamino aparece **Activar música**. El fondo se pausa en las casitas con audio o video y se reanuda al volver al pueblo.

El contenido de `dist` es visible para quien tenga acceso al sitio desplegado. No incluyas fotos, mensajes ni grabaciones personales en un repositorio público sin autorización.
