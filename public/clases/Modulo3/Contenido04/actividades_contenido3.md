# Actividades — Contenido 3: Consultas en Microsoft Access

---

## Actividad 1 — Consultas de selección con criterios

**Tema:** Consultas básicas, criterios de texto y operadores  
**Dificultad:** ⭐ Básica

### Escenario
Tenés la base de datos de una empresa con la tabla **Empleados** que contiene los campos:  
`id_empleado`, `nombre`, `apellido`, `ciudad`, `departamento`, `salario`, `fecha_ingreso`

Cargá los siguientes registros de ejemplo antes de comenzar:

| id | nombre | apellido | ciudad | departamento | salario | fecha_ingreso |
|---|---|---|---|---|---|---|
| 1 | Ana | García | Madrid | Ventas | 2500 | 15/03/2022 |
| 2 | Carlos | López | Buenos Aires | Sistemas | 3200 | 01/07/2021 |
| 3 | Marta | Ruiz | Madrid | Marketing | 2800 | 10/01/2023 |
| 4 | Miguel | Torres | Lima | Ventas | 2200 | 05/09/2020 |
| 5 | Sofía | Díaz | Madrid | Sistemas | 3000 | 20/11/2022 |
| 6 | Andrés | Mora | Buenos Aires | Ventas | 2600 | 14/02/2021 |

### Consignas

Creá una consulta de selección separada para cada caso y guardala con el nombre indicado:

1. **`con_EmpleadosMadrid`** — Mostrá nombre, apellido y departamento de todos los empleados que vivan en Madrid.
2. **`con_SalarioAlto`** — Mostrá todos los campos de empleados con salario mayor a $2700.
3. **`con_VentasOMarketing`** — Mostrá nombre y ciudad de los empleados que trabajen en Ventas **o** Marketing.
4. **`con_NombreConM`** — Usá el operador `Like` para encontrar empleados cuyo nombre empiece con la letra "M".
5. Para cada consulta, capturá el resultado en Vista Hoja de Datos.

---

## Actividad 2 — Consultas con fechas y parámetros

**Tema:** Criterios de fecha, funciones de fecha y consultas con parámetros  
**Dificultad:** ⭐⭐ Intermedia

### Escenario
Continuando con la tabla **Empleados** de la actividad anterior.

### Consignas

1. **`con_IngresadosEn2022`** — Creá una consulta que muestre nombre, apellido y fecha de ingreso de los empleados que ingresaron durante el año 2022.  
   *Pista: usá el criterio* `Entre #01/01/2022# Y #12/31/2022#`

2. **`con_Antiguedad`** — Creá una consulta que muestre nombre, apellido, fecha de ingreso y un campo calculado llamado `AñosAntiguedad` que calcule cuántos años lleva cada empleado en la empresa.  
   *Pista: usá la función* `DateDiff("yyyy", fecha_ingreso, Date())`

3. **`con_PorCiudad`** — Creá una consulta con **parámetro** que le pregunte al usuario:  
   `[¿Qué ciudad desea consultar?]`  
   La consulta debe mostrar nombre, apellido, departamento y salario de los empleados de esa ciudad.

4. Probá la consulta con parámetro ingresando "Madrid" y luego "Buenos Aires". Capturá ambos resultados.

5. **Reflexión escrita:** ¿Qué ventaja tiene usar una consulta con parámetro en lugar de modificar el criterio manualmente cada vez? Respondé en 2 o 3 oraciones.

---

## Actividad 3 — Consultas avanzadas: JOIN y duplicados

**Tema:** Combinación de tablas (JOIN), registros duplicados y buenas prácticas  
**Dificultad:** ⭐⭐⭐ Avanzada

### Escenario
Trabajás con dos tablas relacionadas:

**Tabla Clientes:** `id_cliente`, `nombre`, `ciudad`, `correo`  
**Tabla Pedidos:** `id_pedido`, `id_cliente`, `fecha_pedido`, `total`

Cargá estos datos de ejemplo:

**Clientes:**
| id_cliente | nombre | ciudad | correo |
|---|---|---|---|
| 1 | Laura Gómez | Barcelona | laura@mail.com |
| 2 | Pedro Sanz | Madrid | pedro@mail.com |
| 3 | Elena Vidal | Sevilla | elena@mail.com |
| 4 | Roberto Gil | Madrid | roberto@mail.com |

**Pedidos:**
| id_pedido | id_cliente | fecha_pedido | total |
|---|---|---|---|
| 101 | 1 | 10/01/2024 | 150 |
| 102 | 1 | 25/02/2024 | 320 |
| 103 | 2 | 14/03/2024 | 80 |
| 104 | 2 | 14/03/2024 | 80 |

### Consignas

1. **Definí la relación** entre ambas tablas en la ventana de Relaciones de Access (pestaña Herramientas de base de datos → Relaciones). Capturá el diagrama de relaciones.

2. **`con_ClientesConPedidos`** — Creá una consulta con **INNER JOIN** que muestre: nombre del cliente, ciudad, fecha del pedido y total. Solo deben aparecer clientes que tengan al menos un pedido.

3. **`con_TodosLosClientes`** — Creá una consulta con **LEFT JOIN** (combinación externa izquierda) que muestre todos los clientes, incluyendo los que no tienen pedidos. Para los que no tienen pedido, el campo total debe aparecer vacío.

4. **`con_PedidosDuplicados`** — Usá el **Asistente para buscar duplicados** (Crear → Asistente para consultas → Buscar duplicados) para encontrar pedidos con el mismo `id_cliente`, `fecha_pedido` y `total`. ¿Qué registros aparecen duplicados?

5. **Análisis final:** Respondé por escrito:
   - ¿Qué diferencia notaste entre los resultados del INNER JOIN y el LEFT JOIN?
   - ¿Por qué es importante detectar duplicados antes de generar un informe?
