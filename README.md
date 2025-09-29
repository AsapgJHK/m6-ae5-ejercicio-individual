# 🚀 Task Manager API (Persistencia en Archivos JSON)

Este proyecto es una pequeña API de gestión de tareas (CRUD: Crear, Leer, Actualizar, Eliminar) implementada en Node.js y Express. La característica clave es que **no utiliza base de datos**, sino que almacena todos los datos de las tareas en un archivo local en formato JSON (`tasks.json`).

El código está modularizado para separar la lógica de negocio (Express Routes) de la lógica de persistencia de datos (`fs` module).

## 🛠️ Tecnologías Utilizadas

* **Node.js:** Entorno de ejecución.
* **Express.js:** Framework para construir la API.
* **Módulo `fs` (File System):** Módulo nativo de Node.js para interactuar con archivos (lectura y escritura síncrona).

## 📂 Estructura del Proyecto

```
/task-manager
├── node_modules/
├── package.json
├── server.js          # Configuración del servidor y definición de rutas (API)
├── tasks.json         # Archivo de persistencia de datos (el "almacén" de tareas)
└── fileUtils.js       # Módulo para manejar las operaciones de lectura/escritura en tasks.json
```
---

## ⚙️ Configuración e Instalación

Sigue estos pasos para poner en marcha el proyecto:

1.  **Clonar el repositorio** (si aplica) o crear los archivos según la estructura.
2.  **Instalar dependencias:**
    ```bash
    npm install
    ```
3.  **Asegúrate de que `tasks.json` exista** y tenga un arreglo vacío como contenido inicial:
    ```json
    []
    ```
4.  **Iniciar el servidor:**
    ```bash
    node server.js
    # El servidor se inicia en http://localhost:3000
    ```

---

## 🗺️ Endpoints de la API

La API expone los siguientes endpoints, que deben ser probados usando herramientas como **Postman, Insomnia o Thunder Client** (debido a que Chrome solo permite peticiones `GET`).

| Método | Ruta | Descripción | Cuerpo de Solicitud (Body) |
| :--- | :--- | :--- | :--- |
| **POST** | `/tasks` | **C**rear una nueva tarea. | `{ "title": "Ejemplo de tarea", "completed": false }` |
| **GET** | `/tasks` | **L**eer y obtener todas las tareas. | *Ninguno* |
| **PUT** | `/tasks/:id` | **A**ctualizar una tarea específica por su ID. | `{ "title": "Nuevo título", "completed": true }` |
| **DELETE** | `/tasks/:id` | **E**liminar una tarea por su ID. | *Ninguno* |

### Ejemplo de Prueba (cURL)

Para crear una tarea desde la terminal:

```bash
curl -X POST http://localhost:3000/tasks \
     -H "Content-Type: application/json" \
     -d '{"title": "Terminar el README.md", "completed": true}'
