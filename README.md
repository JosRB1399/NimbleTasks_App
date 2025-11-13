# ✅ NimbleTasks_App — Gestión Moderna de Tareas en Angular

**Autor:** Josué Rubio Bravo  
**Curso:** Frontend Developer — Angular (Consumo de API y Componentes Dinámicos)  
📅 **Entrega:** 12 de noviembre de 2025  

## 🌟 **Resumen Ejecutivo**

**NimbleTasks_App** es una aplicación desarrollada en **Angular 18** que gestiona un tablero dinámico de tareas, simulando un entorno de trabajo colaborativo tipo *Kanban*. 

La aplicación integra **componentes reutilizables**, **servicios HTTP simulados** con `json-server`, y un **flujo reactivo de datos**.

El enfoque del desarrollo combina **estructura modular**, **renderizado condicional con directivas Angular** y **diseño responsive**, alcanzando un estándar profesional en UX/UI y buenas prácticas de desarrollo.

## ⚙️ **Arquitectura del Proyecto**

**NimbleTasks_App** se construyó bajo los principios de separación de responsabilidades y reutilización de componentes.  

El flujo de datos sigue el patrón **unidireccional**, optimizando el control de estados en la UI mediante directivas estructurales (`*ngFor`, `*ngIf`) y visuales (`[ngClass]`).

### Estructura general

NimbleTasks_App/
│
├── .angular/
├── node_modules/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── header/
│   │   │   ├── sidebar/
│   │   │   ├── task-add/
│   │   │   ├── task-board/
│   │   │   ├── task-card/
│   │   │   └── task-list/
│   │   ├── models/
│   │   ├── services/
│   │   ├── app-routing.module.ts
│   │   ├── app.component.css
│   │   ├── app.component.html
│   │   ├── app.component.ts
│   │   ├── app.config.ts
│   │   └── app.routes.ts
│   ├── assets/
│   ├── index.html
│   ├── main.ts
│   ├── polyfills.ts
│   └── styles.css
│
├── db.json
├── package.json
├── proxy.conf.json
├── tsconfig.app.json
├── tsconfig.spec.json
├── tsconfig.json
├── angular.json
├── README.md
└── .gitignore


## 🧠 **Características Técnicas Clave**

| Funcionalidad | Descripción |
|---------------|-------------|
| **Directivas estructurales** | Uso de `*ngFor` y `*ngIf` para renderizado dinámico de listas y condiciones |
| **Estilos condicionales**    | Aplicación de `[ngClass]` según el estado de cada tarea (`To Do`, `In Progress`, `Completed`, `Live`) |
| **Pipe de formato de fecha** | Implementación de `DatePipe` para mostrar la fecha en formato legible |
| **Servicio de datos** | `TaskService` maneja la comunicación con la API simulada (`db.json`) |
| **Simulación de API REST**     | Integración con `json-server` para operaciones CRUD locales |
| **Indicador de carga (Bonus)** | Variable `isLoading` para mostrar un *spinner* mientras se cargan los datos |
| **Diseño modular** | Componentes reutilizables y separados por responsabilidad |
| **Estilo visual profesional** | Uso de tipografía clara, colores suaves y layout adaptable   |

## 💾 **Simulación de Datos (db.json)**

El archivo **db.json** actúa como una API local que contiene 16 tareas distribuidas entre 4 usuarios, cada una con su respectivo estado y fecha de creación.

## 🧩 **Análisis del Código Fuente**

| Archivo / Carpeta  | Descripción |
|--------------------|-------------|
| **app.component.ts** | Contenedor principal de la aplicación. Gestiona el estado general y renderiza la vista. |
| **task-list.component.ts** | Muestra la lista de tareas mediante `*ngFor`. Aplica `[ngClass]` para diferenciar estados visualmente. |
| **task-card.component.ts** | Tarjeta individual de tarea, con formato y fecha usando `DatePipe`. |
| **task.service.ts** | Realiza peticiones HTTP simuladas (GET/POST/PUT/DELETE). |
| **loader.component.ts** | Indicador visual que se muestra mientras `isLoading` es `true`. |
| **app.config.ts**   | Define la configuración global y `provideHttpClient` para la inyección de servicios HTTP. |

## 🧱 **Stack Tecnológico**

| Categoría  | Herramienta / Tecnología  |
|------------|---------------------------|
| **Framework principal** | Angular 18 |
| **Lenguaje** | TypeScript (ES2023) |
| **Estilos** | CSS3 / Flexbox / Grid |
| **Simulación de API** | JSON Server |
| **Formato de fechas** | DatePipe (Angular Common) |
| **Diseño de componentes** | Angular Components (modulares) |
| **Gestión HTTP** | `provideHttpClient` (Angular moderno sin módulo) |
| **Control de estado visual** | `isLoading` y `[ngClass]` |

## 💼 **Calidad del Código y Buenas Prácticas**

- Separación clara entre lógica, vista y datos.  
- Nombres descriptivos en componentes y servicios.  
- Modularización del código para facilitar mantenimiento.  
- Implementación de directivas nativas sin librerías externas.  
- Aplicación de estilos consistentes y legibles.  

## 🧩 **Conclusión**

NimbleTasks_App representa un dominio completo de las herramientas modernas de Angular 18 aplicadas a la gestión dinámica de tareas y consumo de APIs simuladas.

El proyecto integra todos los requisitos solicitados por el profesor, demostrando dominio en la estructura modular, el uso de directivas y la comunicación con servicios HTTP.

**Se demuestra:**

- Correcta implementación de *ngFor, *ngIf y [ngClass] para renderizado condicional,
- Uso profesional de DatePipe para el formateo de fechas,
- Integración del servicio TaskService con json-server como API REST local,
- Manejo de estados visuales con la variable isLoading (bonus),
- Organización limpia y escalable de componentes y servicios.

El resultado es una aplicación modular, mantenible y visualmente profesional, con una arquitectura moderna alineada a las buenas prácticas de Angular.

## 🖼️ **Vista General del Proyecto**

| 💡 **Característica**            | ✨ **Descripción**                                         |
| -------------------------------- | --------------------------------------------------------- |
| **Renderizado dinámico**         | Uso de `*ngFor` y `*ngIf` para mostrar tareas activamente |
| **Formato de fecha profesional** | Implementación de `DatePipe` en la vista de cada tarea    |
| **Estilos condicionales**        | `[ngClass]` aplicado según el estado de cada tarea        |
| **Simulación de API REST**       | Comunicación real con `db.json` mediante `json-server`    |
| **Indicador de carga (Bonus)**   | Variable `isLoading` para mostrar un *spinner* de carga   |
| **Diseño modular y limpio**      | Separación clara entre componentes, servicios y vistas    |
| **Interfaz profesional**         | Layout responsive con colores y tipografía moderna        |

## 📜 **Licencia y Créditos**

Proyecto desarrollado con fines académicos para el curso
Frontend Developer – DS-202502-115V (Consumo de API y Componentes Dinámicos en Angular).

Todo el desarrollo fue realizado por Josué Rubio Bravo, aplicando las mejores prácticas de desarrollo moderno en Angular.

💻 NimbleTasks_App — una aplicación profesional para la gestión moderna de tareas.

## 👨‍💻 **Autor**

Josué Rubio Bravo
📧 Correo: josuerubiobravo@gmail.com
💼 Rol: Desarrollador Front-End
🌍 Ubicación: Perú

“La verdadera elegancia de Angular está en su estructura: orden, modularidad y fluidez visual.”