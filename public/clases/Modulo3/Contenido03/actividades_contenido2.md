# Actividades — Contenido 2: Objetos de la Base de Datos en Access

---

## Actividad 1 — Creá tu primera base de datos con tablas

**Tema:** Tablas, campos y claves primarias  
**Dificultad:** ⭐ Básica

### Escenario
Vas a crear la base de datos de una **tienda de ropa**. La tienda necesita registrar sus productos y proveedores.

### Consignas

1. Abrí Microsoft Access y creá una base de datos nueva llamada `TiendaRopa.accdb`.
2. Creá la tabla **Proveedores** en Vista Diseño con los siguientes campos:

   | Campo | Tipo de dato | Descripción |
   |---|---|---|
   | id_proveedor | Autonumeración | Clave primaria |
   | nombre_empresa | Texto corto | Nombre del proveedor |
   | telefono | Texto corto | Teléfono de contacto |
   | ciudad | Texto corto | Ciudad del proveedor |

3. Creá la tabla **Productos** con estos campos:

   | Campo | Tipo de dato | Descripción |
   |---|---|---|
   | id_producto | Autonumeración | Clave primaria |
   | nombre_producto | Texto corto | Nombre del artículo |
   | categoria | Texto corto | Ej: Remeras, Pantalones |
   | precio | Moneda | Precio de venta |
   | stock | Número | Unidades disponibles |
   | id_proveedor | Número | Clave foránea → Proveedores |

4. Definí la **clave primaria** en cada tabla.
5. Cargá al menos **3 registros** en cada tabla desde la Vista Hoja de Datos.
6. Capturá una pantalla de cada tabla con los datos cargados.

---

## Actividad 2 — Creá un formulario para ingresar datos

**Tema:** Formularios en Access  
**Dificultad:** ⭐⭐ Intermedia

### Escenario
Continuando con la base de datos `TiendaRopa.accdb`, el dueño de la tienda quiere que su empleado pueda cargar productos sin ver las tablas directamente.

### Consignas

1. Usando el **Asistente para formularios** (pestaña Crear → Formulario), creá un formulario basado en la tabla **Productos**.
2. Incluí todos los campos en el formulario.
3. Aplicá el diseño que prefieras desde las opciones del asistente.
4. Una vez creado el formulario, cambiá a **Vista Diseño** y realizá las siguientes modificaciones:
   - Cambiá el título del formulario a `"Alta de Producto"`
   - Agrandá el campo `nombre_producto` para que sea más visible
5. Usá el formulario para cargar **2 productos nuevos** (no los cargues directamente en la tabla).
6. Verificá en la tabla Productos que los nuevos registros aparecen correctamente.
7. Capturá el formulario en uso y la tabla con los nuevos registros.

---

## Actividad 3 — Generá un informe profesional

**Tema:** Informes en Access  
**Dificultad:** ⭐⭐⭐ Avanzada

### Escenario
El dueño de la tienda necesita un reporte imprimible con el listado de productos agrupados por categoría, mostrando el stock y el precio de cada uno.

### Consignas

1. Usando el **Asistente para informes** (pestaña Crear → Asistente para informes), creá un informe basado en la tabla **Productos**.
2. Incluí los campos: `nombre_producto`, `categoria`, `precio`, `stock`.
3. Agrupá el informe por el campo **categoría**.
4. Ordená los productos por `nombre_producto` de forma ascendente.
5. En el paso de resumen del asistente, agregá la función **Suma** para el campo `stock` (para ver el total de unidades por categoría).
6. Aplicá un diseño formal y orientación horizontal si es necesario.
7. Una vez generado, cambiá a **Vista Diseño** y:
   - Modificá el título del informe a `"Listado de Productos por Categoría"`
   - Verificá que el pie de grupo muestre el subtotal de stock
8. Capturá el informe en Vista Preliminar listo para imprimir.
