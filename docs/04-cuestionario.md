# 04 - Cuestionario Semana 11

Responde el cuestionario en este mismo archivo. Algunas preguntas son de seleccion multiple y otras son abiertas.

## Preguntas de seleccion multiple

### 1. Que es un error de sintaxis en JavaScript?

A. Un error que ocurre cuando el codigo esta mal escrito.  
B. Un error que ocurre cuando el resultado no coincide con lo esperado, pero el programa corre.  
C. Un error de conexion a internet.  
D. Un error exclusivo de CSS.

Respuesta:
a


### 2. Que herramienta del navegador permite revisar errores de JavaScript?

A. Historial.  
B. Consola.  
C. Marcadores.  
D. Descargas.

Respuesta:
b


### 3. Que significa que `document.getElementById("btnEnviar")` devuelva `null`?

A. Que el boton tiene demasiados estilos.  
B. Que no existe un elemento con ese ID o no esta disponible en ese momento.  
C. Que JavaScript no permite botones.  
D. Que el navegador no soporta HTML.

Respuesta:
b


### 4. Que hace `event.preventDefault()` en un formulario?

A. Evita que el formulario recargue o envie la pagina automaticamente.  
B. Borra todos los datos del navegador.  
C. Cierra la consola.  
D. Cambia el color del formulario.

Respuesta:
a


### 5. Cual es una buena practica al depurar?

A. Cambiar muchas cosas al tiempo.  
B. Ignorar los mensajes de consola.  
C. Corregir una cosa, probar y documentar.  
D. Borrar todo el archivo.

Respuesta:
c



### 6. Que estructura permite tomar decisiones?

A. `if`.  
B. `table`.  
C. `body`.  
D. `src`.

Respuesta:
a



### 7. Que estructura permite recorrer varios registros?

A. `for`.  
B. `alert`.  
C. `placeholder`.  
D. `href`.

Respuesta:
a


### 8. Que problema puede causar este codigo?

```js
let nota = document.getElementById("nota").value;
let suma = nota + 1;
```

A. Que `nota` se trate como texto y no como numero.  
B. Que el HTML se borre.  
C. Que el CSS no cargue.  
D. Ningun problema posible.

Respuesta:
a



### 9. Que operador debe usarse para comparar igualdad estricta en JavaScript?

A. `=`  
B. `==`  
C. `===`  
D. `=>`

Respuesta:
c


### 10. Que error hay en este fragmento?

```js
if (edad >= 18 {
  console.log("Mayor de edad");
}
```

A. Falta un parentesis de cierre.  
B. Falta una etiqueta HTML.  
C. Sobra la palabra edad.  
D. No se puede usar `if`.

Respuesta:
a


## Preguntas abiertas

### 11. Explica con tus palabras que es depurar codigo.

Respuesta:
Depurar codigo es revisar y corregir errores en un programa para que funcione correctamente. En el trabajo realizado se revisaron errores de sintaxis, validaciones y problemas logicos usando VS Code y la consola del navegador.


### 12. Cual es la diferencia entre un error de sintaxis y un error logico?

Respuesta:
El error de sintaxis ocurre cuando el codigo esta mal escrito y el programa no puede ejecutarse. El error logico ocurre cuando el programa funciona pero hace algo incorrecto, como validar mal la edad o las notas


### 13. Por que es importante documentar los errores encontrados?

Respuesta:
Porque ayuda a entender que problemas tenia el sistema, como se solucionaron y evita cometer los mismos errores en el futuro. Tambien facilita el trabajo en equipo y el aprendizaje.


### 14. Describe una prueba que realizaste para comprobar que el sistema funcionaba.

Respuesta:
Se realizo una prueba llenando el formulario con datos validos y datos incorrectos. Se verifico que aparecieran mensajes de error cuando la edad era menor de 12 años o cuando la nota estaba fuera del rango permitido. Tambien se reviso que los registros se agregaran correctamente a la tabla.

### 15. Que relacion tiene el control de flujos con la validacion de formularios?

Respuesta:
El control de flujos permite tomar decisiones usando estructuras como if y recorrer datos con for. En la validacion de formularios se utiliza para comprobar condiciones, mostrar mensajes de error y decidir si los datos son aceptados o no.