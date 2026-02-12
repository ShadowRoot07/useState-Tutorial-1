# React useState.

## ¿Qué es useState?

En términos sencillos, useState es un Hook que le permite a tus componentes de React "recordar" cosas. A diferencia de una variable normal que se reinicia cada vez que la función del componente se ejecuta (se renderiza), una variable de estado preserva su valor entre renders. Si cambias ese valor, React se da cuenta automáticamente y vuelve a pintar la interfaz para reflejar el cambio.

**Definición Técnica**

useState es una función que añade el estado local de React a un componente funcional. Al invocarlo, devuelve un array con exactamente dos elementos:

1. El valor actual del estado: La fotografía del dato en ese momento.
2. Una función despachadora (setter): Que permite actualizar el valor y desencadena un *re-render* del componente.

Su firma en TypeScript/JS se ve así:
`const [state, setState] = useState(initialValue);`

Usos Principales

    * Interactividad: Manejar inputs de formularios, toggles (on/off) o contadores.
    * Datos Dinámicos: Almacenar resultados de una API (como los que envías desde tu backend en FastAPI).
    * UI Condicional: Mostrar u ocultar modales, menús desplegables o cambiar clases de CSS.

## Ejemplos de Código
1. El Contador Clásico (Básico)

    * Es el ejemplo perfecto para entender la estructura del array destructurado.

```jsx
import { useState } from 'react';

function Contador() {
  // 0 es el valor inicial
  const [cuenta, setCuenta] = useState(0);

  return (
    <div>
      <p>Has hecho clic {cuenta} veces</p>
      <button onClick={() => setCuenta(cuenta + 1)}>
        Aumentar
      </button>
    </div>
  );
}
```

2. Manejo de un Input (Strings)

    * Ideal para cuando empieces a conectar tus formularios con tus endpoints de FastAPI.

```jsx
const FormularioSimple = () => {
  const [nombre, setNombre] = useState("");

  return (
    <input 
      type="text" 
      value={nombre} 
      onChange={(e) => setNombre(e.target.value)} 
      placeholder="Escribe tu alias..."
    />
  );
};
```

3. Toggle Booleano (Lógica simple)

    * Muy común para interfaces tipo "Modo Oscuro" o mostrar/ocultar contenido.

```jsx
const Interruptor = () => {
  const [encendido, setEncendido] = useState(false);

  return (
    <button onClick={() => setEncendido(!encendido)}>
      {encendido ? "ON" : "OFF"}
    </button>
  );
};
```

## Reglas de Oro
1. **No lo llames dentro de loops o condiciones:** Siempre debe estar en el nivel superior de tu función.
2. **Inmutabilidad:** Nunca modifiques la variable de estado directamente (ej: estado = 5). Usa siempre la función setEstado.
3. **Asincronía:** Ten en cuenta que llamar a la función de actualización no cambia el valor inmediatamente en la línea siguiente, sino que programa un nuevo render.

*Eso es todo aqui con este Hook*

### Hecho con carino @ShadowRoot07.
