=====================================================================================
                            Prueba de Performance - K6 
                      Ejercicio 1 - Script de Pruebas de Carga
=====================================================================================

---------------------------------------------------------------------------------------
Descripción:
---------------------------------------------------------------------------------------
Esta prueba esta enfocada en pruebas de Performance/carga sobre un endPoint que realiza
Login ingresando usuario y contraseña para poder obtener como respuesta un token:
Utiliza una Arquitectura modular:
1. Lógica del API o endPoint (Request y Json)
2. Configuración de carga (Escenarios y Umbrales y Generación de reporte)
3. Datos externos (Archivo .csv)
4. Librerias (libreria papaparse.js)

---------------------------------------------------------------------------------------
Estructura de Archivos:
---------------------------------------------------------------------------------------
/Datos
   └── usuario.csv                  --> Datos de Pruebas (usuario y contraseña).
/Librerias
   └── papaparse.js                 --> Libreria para trabajar con archvos .csv
/Modulos
   └── login-API.js                 --> Petición HTTP, Post y Manejo de Json.
/script
   └── login-pruebas-performance.js --> configuración de VUs, TPS, Thresholds y Checks.
/Reportes
   └── reporte_login.html           --> Archivo .html

---------------------------------------------------------------------------------------
Detalle de componentes:
---------------------------------------------------------------------------------------
- Datos/usuarios.csv:
  Fuentes de datos externa para obtener Credenciales.

- Librerias/papaparse.js:
  Libreria utilizada para trabajar con archivo .csv (Valores separados por comas).

- modulos/login-API.js:
  Contiene la petición HTTP (Post). Realiza el llamado del API y convierte la respuesta
  o información en formato JSON. 

- script/login-pruebas-performance.js:
  Es el orquestador, aqui se define:
  * Toma información generada en el archivo login-API.js.
  * TPS, VUs y duración (Configuración de la carga).
  * Thresholds (Tiempo maximo permitido y porcentaje minimo de error).
  * Checks (Validaciones de exito o error).
  * Generación de reporte con la libreria htmlReport.

- Reportes/reporte_login.html:
  Contiene el resultado generado de manera visual en archivo .html 

---------------------------------------------------------------------------------------
Requisitos de instalación:
---------------------------------------------------------------------------------------
Instalar k6 en Windows (Powershell):
> winget install k6

o descargar desde: https://k6.ingresando

Verificar si se instalo de manera correcta consultando la versión en la terminal:
k6 --versión

---------------------------------------------------------------------------------------
Como ejecutar pruebas:
---------------------------------------------------------------------------------------
1. Abrir la terminar y dirigirse a la carpeta raiz del proyecto.
2. Ejecutar el archivo donde se encuentran definida la carga (Orquestador).

> k6 run scripts\login-pruebas-performance.js

---------------------------------------------------------------------------------------
Notas:
---------------------------------------------------------------------------------------
1. Si la carpeta Reportes no existe se debera crear ya que si no se encuentra 
la carpeta no se creara el archivo reporte_login.html.
2. No utilizar o importar "import papaparse from 'http://k6.io'" para obtener datos 
de prueba desde el archivo .csv, dara un error ya que espera un archivo .js y 
encuentra etiqueta <HTML>.