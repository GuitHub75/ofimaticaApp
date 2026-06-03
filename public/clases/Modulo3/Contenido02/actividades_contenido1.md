# Actividades — Contenido 1: Entidades, Relaciones y Normalización

---

## Actividad 1 — Investigación: ¿Qué es una base de datos?

**Tema:** Fundamentos de bases de datos  
**Dificultad:** ⭐ Básica

Antes de trabajar con Microsoft Access, es importante entender qué es una base de datos, para qué sirve y cómo se usa en la vida real.

### Consignas

1. **Definición propia:** Investigá qué es una base de datos. Escribí una definición con tus propias palabras (no copies y pegues). Debe tener al menos 3 oraciones.

2. **Ejemplos cotidianos:** Mencioná **5 ejemplos de bases de datos** que uses o que existan en tu vida diaria (pueden ser aplicaciones, sistemas de una empresa, servicios públicos, etc.). Para cada uno explicá brevemente qué tipo de información guardan.

   | Ejemplo | ¿Qué información guarda? |
   |---|---|
   | 1. | |
   | 2. | |
   | 3. | |
   | 4. | |
   | 5. | |

3. **Base de datos vs. planilla de cálculo:** Investigá y explicá en 3 o 4 oraciones cuál es la diferencia entre guardar información en una planilla de Excel y hacerlo en una base de datos como Access. ¿Cuándo conviene usar cada una?

4. **Componentes básicos:** Investigá qué son los siguientes términos y escribí una definición breve para cada uno:
   - Tabla
   - Registro (fila)
   - Campo (columna)
   - Clave primaria

5. **Reflexión final:** ¿Por qué creés que las empresas necesitan bases de datos en lugar de guardar todo en papel o en archivos de texto? Respondé en no más de 5 oraciones.

---

## Actividad 2 — Identificá entidades y atributos

**Tema:** Entidades, Atributos y Relaciones  
**Dificultad:** ⭐ Básica

Leé el siguiente enunciado y respondé las consignas:

> *"Una librería vende libros a sus clientes. Cada venta se registra con una fecha y un total. Un libro puede tener varios autores y pertenecer a una categoría."*

### Consignas

1. Identificá todas las **entidades** que aparecen en el enunciado (buscá los sustantivos).
2. Para cada entidad, listá al menos **3 atributos** posibles. Indicá cuál sería la **clave primaria (PK)** de cada una.
3. Describí las **relaciones** entre las entidades usando el formato:  
   `ENTIDAD A "verbo" ENTIDAD B`  
   Ejemplo: `CLIENTE "realiza" VENTA`
4. Indicá la **cardinalidad** de cada relación (1:1, 1:N o N:M) y justificá brevemente.

---

## Actividad 2 — Normalizá una tabla problemática

**Tema:** Primera, Segunda y Tercera Forma Normal (1FN, 2FN, 3FN)  
**Dificultad:** ⭐⭐ Intermedia

Se tiene la siguiente tabla sin normalizar de un sistema de inscripciones a cursos:

| id_inscripcion | nombre_alumno | telefono_alumno | cursos_inscriptos | profesor | sala |
|---|---|---|---|---|---|
| 1 | Lucía Fernández | 555-1111 | Access, Excel | Prof. Gómez | Sala A |
| 2 | Martín López | 555-2222 | Access | Prof. Gómez | Sala A |
| 3 | Lucía Fernández | 555-1111 | Word | Prof. Ruiz | Sala B |

### Consignas

1. **1FN:** ¿Qué campo viola la Primera Forma Normal? Reescribí la tabla aplicando 1FN.
2. **2FN:** Una vez aplicada la 1FN, ¿existe algún campo que dependa solo de una parte de la clave primaria? Separalo en tablas distintas.
3. **3FN:** ¿Hay alguna dependencia transitiva en tus tablas? Identificala y corregila.
4. Escribí el resultado final mostrando **todas las tablas** con sus campos, indicando PK y FK en cada una.

---

## Actividad 3 — Diseñá un Diagrama Entidad-Relación

**Tema:** Diagramas ER  
**Dificultad:** ⭐⭐⭐ Avanzada

Leé el siguiente escenario y realizá el diagrama:

> *"Una clínica médica necesita gestionar sus turnos. Los pacientes solicitan turnos con médicos de distintas especialidades. Cada turno tiene una fecha, hora y un consultorio asignado. Un médico puede atender en varias especialidades y un paciente puede tener múltiples turnos a lo largo del tiempo."*

### Consignas

1. Identificá todas las entidades y sus atributos principales (indicá PK y FK).
2. Definí las relaciones entre entidades con su cardinalidad (1:1, 1:N, N:M).
3. Realizá el **Diagrama ER** usando draw.io (o papel y foto). Incluí:
   - Rectángulos para entidades
   - Elipses para atributos
   - Rombos para relaciones
   - Líneas con cardinalidad
4. Antes de terminar, verificá que el diseño cumpla con las **3 Formas Normales**. Si encontrás alguna violación, corregila y explicá qué cambió.
