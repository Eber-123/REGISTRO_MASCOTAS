<!-- BADGES DE CABECERA - COLORES INTENSOS -->
<p align="center">
  <img src="https://img.shields.io/badge/Grupo-4-red?style=for-the-badge&logo=github">
  <img src="https://img.shields.io/badge/Universidad-UPCH-blue?style=for-the-badge&logo=google-scholar">
  <img src="https://img.shields.io/badge/Curso-Proyecto_Integrador-00BFFF?style=for-the-badge&logo=academia">
  <img src="https://img.shields.io/badge/Status-En_Desarrollo-FF8C00?style=for-the-badge&logo=statuspage">
  <img src="https://img.shields.io/badge/Version-1.0.0-8A2BE2?style=for-the-badge">
</p>

---

# 🐟 NOMBRE DEL PROYECTO: FISHMON 365

## ⚡ EQUIPO N° IV - Proyecto Integrador 2026-2

**Carrera de Ingeniería Industrial / Informática**  
**Universidad Peruana Cayetano Heredia**

---

## ♻️ ¿Quiénes somos?

Somos participantes del curso Proyecto Integrador 2026-2, integrados por estudiantes de Ingeniería Industrial e Informática de la Universidad Peruana Cayetano Heredia. Nuestra misión es utilizar la metodología de diseño para desarrollar soluciones creativas y técnicamente fundamentadas que aporten valor social, tecnológico y ambiental.

---

## ♻️ Justificación Técnica y Fundamento Biológico

Para validar técnicamente el desarrollo de FISHMON 365, nos basamos en la normativa e investigación oficial del Fondo Nacional de Desarrollo Pesquero (FONDEPES - PRODUCE, Perú):

### 1. Especie Cultivada y Taxonomía

- **Especie de crianza:** Trucha Arco Iris.
- **Nombre científico oficial:** *Oncorhynchus mykiss* (denominada anteriormente *Salmo gairdneri irideus*).
- **Ambiente de cultivo:** Agua dulce continental (recursos hídricos lóticos como ríos, arroyos y manantiales, y lénticos como lagunas).

### 2. Sistemas de Acuicultura en el Perú y Diagnóstico de Mortalidad

| Criterio Técnico | Sistema Convencional (Estanquería) | Sistema No Convencional (Jaulas Flotantes) |
|------------------|------------------------------------|---------------------------------------------|
| **Infraestructura principal** | Estanques de concreto, mampostería de piedra y tierra. | Jaulas flotantes en lagos y lagunas. |
| **Distribución Regional** | Mayor prevalencia en la Región Junín. | Predominante en la Región Puno (concentra el 98% de esta modalidad). |
| **Aporte a la Producción Nacional (2012)** | Junín: 3,412.53 TM/Año (13.78%). | Puno: 18,471.02 TM/Año (74.59%). |
| **Variabilidad del Medio** | Altamente vulnerable a fluctuaciones de caudal, temperatura y arrastre de sólidos por lluvias. | Vulnerable a eventos de anoxia global en la columna de agua y ecorregiones lénticas. |

### 3. Causa Principal de Mortalidad: Asfixia e Hipoxia por Deficiencia de Oxígeno Disuelto (O₂)

La mayor tasa de mortandad o pérdida de rendimiento biológico-económico en los cultivos de trucha se debe a la pérdida del equilibrio entre el Hospedador, el Patógeno y el Ambiente (H + P + A = E).

Específicamente, el factor crítico es la asfixia e hipoxia por baja concentración de oxígeno disuelto (O₂). De acuerdo con FONDEPES:

> *"Como la crianza se realiza a grandes densidades es recomendable que la cantidad de oxígeno no sea menor a 5.5 mg/l (60% de saturación de oxígeno) en los momentos de máximo consumo en el cultivo, ya que de lo contrario los peces van a presentar signos de asfixia".*
>
> *"Pueden presentarse peces con hipoxia, aunque haya suficiente oxígeno en el medio de cultivo por la presencia de nitritos".*

---

## ♻️ ¿En qué va a consistir el proyecto?

**FISHMON 365** es un dispositivo portátil y autónomo diseñado para monitorear en tiempo real la calidad del agua dulce en sistemas de cultivo de trucha arco iris (*Oncorhynchus mykiss*). Funciona mediante una sección sumergible equipada con sensores y una sección flotante con electrónica blindada, la cual procesa los parámetros clave, los muestra en una pantalla integrada y los transmite a una plataforma IoT.

Su propósito central es mitigar la mortandad por asfixia y estrés térmico/químico, alertando en tiempo real al productor cuando el oxígeno disuelto o la temperatura salgan de los rangos críticos oficiales.

---

## ♻️ Contexto de Aplicación y Validación de Campo: Santa Eulalia

Para validar el prototipo en condiciones reales de campo de la sierra de Lima, el dispositivo se probará en las piscigranjas de agua dulce del distrito de Santa Eulalia (Provincia de Huarochirí, Lima):

- **Ubicación de prueba:** Valle del río Santa Eulalia (Afluente del río Rímac).
- **Altitud de evaluación:** Entre 1,036 m.s.n.m. y 1,400 m.s.n.m. (zona de cuenca media).
- **Características hídricas:** Aguas continentales dulceacuícolas lóticas (río y arroyos de deshielo/manantial).
- **Impacto ambiental local:** Permite monitorear la variación de temperatura y oxígeno disuelto en temporadas de estiaje vs. avenidas (lluvias), previniendo el estrés branquial y mortandades masivas.

---

## ♻️ ¿Qué problemáticas soluciona?

| Problema Actual en la Truchicultura | Solución Técnica que Aporta FISHMON 365 | Sustento Oficial (FONDEPES) |
|--------------------------------------|------------------------------------------|-----------------------------|
| Altas mortandades por asfixia silenciosa (O₂ < 5.5 mg/L) | Monitoreo continuo de Oxígeno Disuelto con alertas sonoras/visuales inmediatas. | *"A menores niveles de O₂ (0 - 3.0 mg/L), la trucha muere; entre 3.1 - 4.5 mg/L sufre grave estrés".* |
| Elevados costos de equipos comerciales de laboratorio | Diseño portátil de bajo costo con componentes e integración local | Permite acceso a tecnología a productores de subsistencia y menor escala (99.44% del mercado). |
| Mediciones manuales extemporáneas que no previenen crisis | Lectura inmediata en campo con diagnóstico automático en pantalla LCD | Permite ajustar inmediatamente la tasa de recambio de agua por hora (R/A/H). |
| Falta de conectividad en zonas altoandinas/rurales | Funcionamiento en modo offline con almacenamiento SD y sincronización posterior IoT | Asegura el registro histórico sin depender de cobertura celular continua. |
| Falta de estandarización técnica del criador | Configuración de umbrales bajo la NTP y manuales de PRODUCE/FONDEPES | Ajustado a los rangos óptimos del agua para *Oncorhynchus mykiss*. |

---

## ♻️ Alineación con Objetivos de Desarrollo Sostenible (ODS)

Nos comprometemos con la agenda global incorporando metas específicas de capacidad tecnológica e investigación:

### ♻️ ODS 9: Industria, Innovación e Infraestructura

**Meta 9.5:** Aumentar la investigación científica y mejorar la capacidad tecnológica de los sectores industriales de todos los países, en particular los países en desarrollo, entre otras cosas fomentando la innovación e incrementando considerablemente el número de personas que trabajan en investigación y desarrollo...

### ♻️ ODS 12: Producción y Consumo Responsables

**Meta 12.a:** Ayudar a los países en desarrollo a fortalecer su capacidad científica y tecnológica para avanzar hacia modalidades de consumo y producción más sostenibles.

### ♻️ ODS 14: Vida Submarina y Recursos Hídricos

**Meta 14.7:** Aumentar los beneficios económicos que los pequeños Estados insulares en desarrollo y los países menos adelantados obtienen del uso sostenible de los recursos marinos y dulceacuícolas, en particular mediante la gestión sostenible de la acuicultura.

**Meta 14.a:** Aumentar los conocimientos científicos, desarrollar la capacidad de investigación y transferir tecnología... para mejorar la salud de los ecosistemas acuáticos.

---

## ♻️ Matriz de Parámetros Técnicos de Medición (Agua Dulce)

Basado estrictamente en las especificaciones del Manual de Cultivo de Trucha - FONDEPES:

| Parámetro Fisicoquímico | Rango Crítico / Letal | Rango Óptimo de Cultivo | Impacto Biológico en la Trucha Arco Iris |
|--------------------------|------------------------|--------------------------|-------------------------------------------|
| **Oxígeno Disuelto (O₂)** | < 3.0 mg/L (Muerte)<br>3.1 - 4.5 mg/L (Estrés grave) | 6.0 - 8.5 mg/L (Mínimo 5.5 mg/L) | La deficiencia causa asfixia, reducción del consumo de alimento y suspensión del crecimiento. |
| **Temperatura (T°C)** | < 3°C o > 20°C (Muerte / Riesgo severo) | 11 - 16°C (Engorde óptimo: 15 - 16°C)<br>(Incubación: 8 - 10°C) | Condiciona el metabolismo, apetito, velocidad de crecimiento y solubilidad del oxígeno disuelto. |
| **Potencial de Hidrógeno (pH)** | < 6.0 o > 9.0 (Incompatible con la vida) | 7.0 - 8.0 (Ligeramente alcalino) | Niveles < 6.5 producen hemorragias branquiales y mortandades masivas. |
| **Turbidez / Sólidos** | Elevados sólidos en suspensión | Agua cristalina / Filtrada | Los sólidos en suspensión dañan las branquias y sofocan a los alevinos. |
| **Dióxido de Carbono (CO₂)** | > 2.0 ppm | < 2.0 ppm | Concentraciones altas merman el O₂ disuelto y alteran el pH sanguíneo del pez. |

---

## 📷 Fotografía del equipo

### 👫 Integrantes

| Foto | Nombre | Rol | Intereses |
|------|--------|-----|-----------|
| 📷 | **Karita John Kenneth** | Líder / Diseñador | Diseño de prototipos, hardware |
| 📷 | **Cabrera Cermeno Ruben Andre** | Desarrollo de sistemas | Tecnología e implementación de programas |
| 📷 | **Ccatamayo Vasquez Willy Simeon** | Programador / Modelador | Programación, simulación |
| 📷 | **Pauccara Huancara Eber** | Encargado de Documentación | Producción de documentos científicos y técnicos |
| 📷 | **Quispitongo Quispe Verenisse Mary** | Responsable de investigación | Gestión ambiental, desarrollo comunitario |

---

## 📷 Fotografía esperada del producto

*(Espacio reservado para la imagen del producto final)*

---

---

<p align="center">
  <strong>🐟 FISHMON 365 — Monitoreo inteligente para una acuicultura sostenible</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Hecho_con-❤️-red?style=for-the-badge">
  <img src="https://img.shields.io/badge/Open_Source-Yes-brightgreen?style=for-the-badge">
  <img src="https://img.shields.io/badge/Licencia-MIT-blue?style=for-the-badge">
</p>

<p align="center">
  <sub>© 2026 - Universidad Peruana Cayetano Heredia</sub>
</p>
