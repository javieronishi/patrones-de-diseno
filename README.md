# Patrones de diseño en TypeScript

El proyecto reúne 22 ejemplos independientes. Cada archivo define las clases del patrón y muestra cómo usarlas en un caso práctico. Puedes ejecutar cualquier ejemplo y observar el resultado en la consola.

## Ejecución

Con Node.js y npm instalados, ejecuta el archivo que quieras desde la raíz del proyecto con `npx tsx`.

```bash
npx tsx 03-comportamiento/07-state.ts
```

En este ejemplo, cada llamada a `change()` hace que el semáforo pase al siguiente estado. Las tres llamadas completan un ciclo.

```text
ROJO -> VERDE
VERDE -> AMARILLO
AMARILLO -> ROJO
```

Si ya tienes `tsx` instalado globalmente, también puedes ejecutar `tsx 03-comportamiento/07-state.ts`.

## Creacionales

Estos patrones organizan la creación de objetos.

| Patrón | Ejemplo |
| --- | --- |
| [Singleton](01-creacionales/01-singleton.ts) | Tres consultas usan la misma conexión a la base de datos. |
| [Simple Factory](01-creacionales/02-factory.ts) | Una fábrica elige el tipo de notificación según el canal solicitado. |
| [Abstract Factory](01-creacionales/03-abstract-factory.ts) | Cada fábrica crea botones y casillas de verificación para Windows o Mac. |
| [Builder](01-creacionales/04-builder.ts) | Se construye un usuario paso a paso mediante llamadas encadenadas. |
| [Prototype](01-creacionales/05-prototype.ts) | Se clona un zombi y se modifica la salud de la copia sin afectar al original. |

## Estructurales

Estos patrones combinan clases y objetos para formar estructuras más complejas.

| Patrón | Ejemplo |
| --- | --- |
| [Adapter](02-estructurales/01-adapter.ts) | Un adaptador permite usar un enchufe europeo mediante una interfaz americana. |
| [Bridge](02-estructurales/02-bridge.ts) | El mismo tipo de control remoto funciona con televisores de distintas marcas. |
| [Composite](02-estructurales/03-composite.ts) | Archivos y carpetas comparten el método `show()` para mostrar un árbol de directorios. |
| [Decorator](02-estructurales/04-decorator.ts) | La leche y el azúcar modifican la descripción y el precio del café. |
| [Facade](02-estructurales/05-facade.ts) | Una llamada a `watchMovie()` coordina el televisor, el sonido y el reproductor de DVD. |
| [Flyweight](02-estructurales/06-flyweight.ts) | Varios árboles comparten el tipo y el color, y cada uno conserva sus coordenadas. |
| [Proxy](02-estructurales/07-proxy.ts) | Un intermediario comprueba el dominio antes de delegar la conexión. |

## De comportamiento

Estos patrones organizan la comunicación y el reparto de responsabilidades entre objetos.

| Patrón | Ejemplo |
| --- | --- |
| [Chain of Responsibility](03-comportamiento/01-chain-responsabilty.ts) | Cada responsable aprueba la compra si está dentro de su límite o la pasa al siguiente. El director puede rechazarla. |
| [Command](03-comportamiento/02-command.ts) | Un control remoto ejecuta órdenes para encender y apagar una luz. |
| [Iterator](03-comportamiento/03-iterator.ts) | Un iterador recorre los títulos de una colección de libros. |
| [Mediator](03-comportamiento/04-mediator.ts) | Una sala de chat distribuye cada mensaje a los demás participantes. |
| [Memento](03-comportamiento/05-memento.ts) | Un editor guarda una versión del texto y la recupera para deshacer un cambio. |
| [Observer](03-comportamiento/06-observer.ts) | Un canal avisa a sus suscriptores cuando publica un video. |
| [State](03-comportamiento/07-state.ts) | Cada estado del semáforo decide cuál será el siguiente. |
| [Strategy](03-comportamiento/08-strategy.ts) | Cada carrito recibe una estrategia de pago con tarjeta, PayPal o criptomonedas. |
| [Template Method](03-comportamiento/09-template-method.ts) | El café y el té comparten los pasos de preparación y cada subclase define qué ingrediente agregar. |
| [Visitor](03-comportamiento/10-visitor.ts) | Un visitante calcula el precio con impuestos según se trate de un libro o un mueble. |
