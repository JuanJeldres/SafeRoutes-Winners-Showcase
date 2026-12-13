# SafeRoutes — Panel de Operaciones Unificado (Frontend Showcase)

**SafeRoutes** es una solución enfocada en la trazabilidad, monitoreo y coordinación ante reportes de incidentes o emergencias en contextos de baja conectividad (2G), ya sea dentro de parques nacionales o zonas turísticas alejadas, a través de un panel unificado. Este repositorio corresponde a la **vitrina pública del frontend** (interfaz web y modo demostración local), diseñada para mostrar la experiencia del operador forestal sin exponer credenciales, *endpoints* privados ni detalles sensibles de la arquitectura backend.

> *"Protegiendo vidas donde no llega internet."*

---

## Características Incluidas en esta Vitrina

* **Modo Demo Local (`DEMO_MODE = true`):** Permite explorar el centro de operaciones en el navegador con incidentes, hitos y simulaciones de ejemplo sin necesidad de conectarse a servicios en la nube ni configurar secretos.
* **Monitoreo Geoespacial con Respaldo:** Visualización de reportes activos por severidad, capa de hitos del parque y conmutación automática de respaldo entre **Leaflet** y **MapLibre GL JS** ante fallos de carga de *tiles*.
* **Panel Operativo en Pestañas:**
  * **Reportes:** Priorización de alertas, asignación de brigadas/rescatistas, consulta climática por incidente y resolución de casos.
  * **Clima:** Consulta meteorológica por zonas/hitos registrados.
  * **Manual:** Registro manual de incidentes reportados desde terreno o radio.
* **Central Telefónica SOS (Dock Flotante):** Panel lateral plegable preparado para integrarse con telefonía/mensajería en entornos reales, con simulación de llamada entrante en modo demo.

---

## Alcance del Repositorio Público

Este repositorio contiene únicamente la capa de presentación (`index.html`, `app.js`, `style.css` y recursos visuales de interfaz). La lógica serverless del backend (procesamiento de reportes y riesgo, consulta de hitos y clima, asignación de brigadas, autenticación, mensajería y programación de eventos) se mantiene resguardada fuera del repositorio público por seguridad y buenas prácticas.

---
## Video de Presentación

Revisa la demostración del panel en funcionamiento (acelerada a 1.5x):

[Ver demo en video (`assets/video_demo_rapido.mp4`)](assets/video_demo_rapido.mp4)

---
## Cómo Probar la Demo Localmente

1. Clona este repositorio:
   ```bash
   git clone [https://github.com/JuanJeldres/SafeRoutes-Winners-Showcase.git](https://github.com/JuanJeldres/SafeRoutes-Winners-Showcase.git)
   cd SafeRoutes-Winners-Showcase
2. Abre `index.html` directamente en tu navegador o sírvelo con un servidor estático local (por ejemplo, *Live Server* en VS Code o `python -m http.server`).
3. Ingresa desde la pantalla de inicio de sesión para acceder al dashboard en modo demostración.

---

## Equipo

Proyecto desarrollado en equipo por:
* **Juan Jeldres** — [LinkedIn](https://www.linkedin.com/in/juanjeldresorg) — [GitHub](https://github.com/JuanJeldres)
* **Nicolás Murcia** — [LinkedIn](https://www.linkedin.com/in/n1c0l45mu2c14) — [GitHub](https://github.com/K42m4)
* **Jennifer Tapia** — [LinkedIn](https://www.linkedin.com/in/jennifer-tapia-teare) — [GitHub](https://github.com/jennifertapiat-svg)

---

## Agradecimientos y Aprendizaje

Queremos expresar nuestra gratitud a **Morris & Opazo** y al programa **AWS re/Start** por la formación, la exigencia técnica y el espacio de crecimiento brindado durante este proceso. Agradecemos de manera especial a **Roberto Landa**, quien tuvo la iniciativa de generar esta instancia y llevar adelante su organización, brindandonos la oportunidad de participar.

Más allá del resultado, esta experiencia nos dejó aprendizajes clave en diseño de arquitecturas en la nube, pensamiento *serverless* y *FinOps*, manejo de casos borde en terreno y comunicación clara de soluciones técnicas. Agradecemos también al jurado, evaluadores y a **todos los compañeros que compitieron**, que con su participación y propuestas interesantes hicieron que el proceso fuera enriquecedor y motivador para toda la cohorte.
ALo
