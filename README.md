# CompuMarket

Tienda de computación desarrollada como trabajo integrador de React. Permite explorar computadoras, componentes y periféricos, elegir cantidades y armar un carrito de compra.

## Funcionalidades

- Catálogo y detalle de productos consultados desde Cloud Firestore; Inicio muestra los productos marcados como oferta.
- Gestión de productos: crear, listar, editar y eliminar, con validaciones y carga de imágenes mediante URL, ruta local o ImgBB.
- Gestión de cupones: crear, listar y eliminar códigos con un porcentaje de descuento.
- Presentación del equipo con datos de Firestore y mensajes de carga y error.
- Registro, inicio y cierre de sesión con Firebase Authentication; Gestión está reservada a administradores.
- Carrito con Context API: agregar, cambiar cantidades, eliminar y vaciar, respetando el stock disponible.
- Favoritos guardados en el navegador mediante `localStorage` y estilos adaptables a distintos tamaños de pantalla.

## Tecnologías

React 19 · Vite 8 · React Router 7 · Firebase Authentication / Cloud Firestore · CSS Modules · ESLint

## Instalación y ejecución

Necesitás Git, Node.js compatible con Vite 8 (20.19+ o 22.12+) y npm.

```bash
git clone https://github.com/lisernia/preentregaReact.git
cd preentregaReact
npm ci
```

Configurá los servicios indicados debajo y luego iniciá la aplicación:

```bash
npm run dev
```

Abrí la dirección que muestra Vite en la terminal.

## Configuración

### Firebase / Cloud Firestore

La aplicación usa Firebase Authentication y Cloud Firestore. Para conectarla a otro proyecto:

1. En Firebase Console, creá un proyecto y registrá una aplicación web.
2. Copiá la configuración de esa aplicación en `src/fileStore/config.js`.
3. Habilitá **Firestore Database** y el proveedor **Correo electrónico/contraseña** en Authentication.
4. Publicá las reglas de `firestore.rules` desde **Firestore Database → Reglas**.
5. Cargá los productos y los integrantes en las colecciones `productos` y `equipo`. Los archivos JSON en `public/data/` son ejemplos; la aplicación lee los datos desde Firestore y no los importa automáticamente.

Cada documento de `productos` representa un artículo. Su ID se utiliza como identificador y debe incluir estos campos:

| Campo | Tipo | Descripción |
| --- | --- | --- |
| `nombre` | string | Nombre del producto |
| `detalles` | string | Descripción opcional que aparece en el detalle del producto |
| `precio` | number | Precio en pesos argentinos |
| `stock` | number | Cantidad disponible |
| `imagen` | string | URL o ruta local de la imagen |
| `oferta` | boolean | Si es `true`, se muestra en la sección de ofertas de Inicio |

Los productos se pueden crear, editar y eliminar desde **Gestión de productos**. El ID debe ser único. Para leer el catálogo, las reglas permiten acceso público; para escribir, se requiere una cuenta administradora.

### Autenticación

En Firebase Console, abrí **Authentication → Sign-in method** y habilitá el proveedor **Correo electrónico/contraseña**. Desde `/registro` se crea una cuenta y desde `/login` se inicia sesión. Las cuentas pertenecen al proyecto Firebase donde fueron creadas: al cambiar de proyecto hay que registrarlas de nuevo. La ruta `/gestion` requiere iniciar sesión y tener permisos de administrador.

Para dar acceso a Gestión a una cuenta:

1. En Firebase Console → **Authentication → Users**, copiá el UID de la cuenta registrada.
2. En **Firestore Database → Datos**, creá la colección `administradores` y un documento cuyo ID sea exactamente ese UID. Agregá, por ejemplo, el campo `activo` de tipo booleano con valor `true`. La autorización se basa en la existencia del documento.
3. En **Firestore Database → Reglas**, revisá y publicá el contenido de `firestore.rules` de este repositorio. Estas reglas permiten leer productos y equipo públicamente y reservan sus escrituras y el acceso a cupones a administradores. También permiten que cada cuenta compruebe solo su propio documento de administrador. Las demás colecciones quedan sin acceso desde la aplicación salvo que se agreguen reglas explícitas.
4. Iniciá sesión con esa cuenta y entrá a `/gestion`. Una cuenta sin documento de administrador verá un mensaje de acceso restringido. Comprobá también que una cuenta sin permisos no pueda escribir productos directamente en Firestore.

Las reglas se publican en Firebase Console: agregar `firestore.rules` al proyecto local no las publica automáticamente. Revisá las reglas actuales antes de reemplazarlas si Firebase se comparte con otras aplicaciones. Para quitar el acceso a un administrador, eliminá su documento desde la consola de Firebase.

### Equipo

La página Nosotros lee la colección `equipo` de Firestore. Creá un documento por integrante con los campos `nombre`, `email`, `puesto`, `foto` y `descripcion`. Los datos de ejemplo están en `public/data/equipo.json`; copiarlos a Firestore es un paso manual. Las fotos pueden usar URL o rutas de imágenes locales. Las reglas permiten lectura pública y reservan la escritura a administradores.

### ImgBB (opcional)

El formulario permite pegar una URL o ruta local sin configurar ImgBB. Para habilitar la subida de imágenes, obtené una API key desde [api.imgbb.com](https://api.imgbb.com/) y guardala en un archivo `.env` en la raíz del proyecto:

```dotenv
VITE_API_KEY=tu_clave_de_imgbb
```

Reiniciá el servidor de desarrollo después de modificar este archivo. `.env` está excluido de Git mediante `.gitignore`; no lo publiques ni compartas la clave. Como la subida se realiza desde el navegador, la variable `VITE_API_KEY` queda visible para los usuarios de la aplicación: usala solo para este proyecto de demostración, no como secreto de producción.

Si se selecciona un archivo, este se sube a ImgBB y se usa en lugar de la URL ingresada.

## Rutas

| Ruta | Contenido |
| --- | --- |
| `/` | Portada, productos en oferta y equipo |
| `/productos` | Catálogo de computadoras, componentes y periféricos |
| `/productos/:id` | Detalle de un producto |
| `/nosotros` | Presentación del equipo |
| `/gestion` | Gestión de productos y cupones (requiere cuenta administradora) |
| `/login` | Inicio de sesión |
| `/registro` | Creación de cuenta |
| `/carrito` | Artículos seleccionados y total |

## Estructura del proyecto

```text
public/
├── data/                 # Datos JSON de productos y equipo
└── images/               # Imágenes locales
src/
├── componentes/          # Catálogo, detalle, carrito, equipo y formulario
├── context/              # Estado del carrito y de autenticación
├── fileStore/            # Configuración de Firebase
├── services/             # Operaciones de productos y cupones en Firestore
├── Header/               # Navegación principal
├── layout/               # Estructura común de las páginas
├── App.jsx               # Rutas de la aplicación
└── main.jsx              # Punto de entrada
```

## Comandos disponibles

| Comando | Acción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Permite revisar localmente la compilación |
| `npm run lint` | Ejecuta ESLint |

Para publicar la aplicación, generá la compilación y configurá el hosting para redirigir las rutas de la aplicación a `index.html`.

## Estado actual y próximos pasos

- El carrito se mantiene en memoria y se reinicia al recargar la página.
- Los cupones se administran en Gestión, pero todavía no se aplican al total del carrito.
- El checkout, la creación de órdenes y el procesamiento de pagos no están implementados.

## Autora

[lisernia](https://github.com/lisernia)
