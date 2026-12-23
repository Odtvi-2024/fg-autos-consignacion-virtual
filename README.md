# FG Autos — Plataforma de Consignación Virtual de Automóviles

Prototipo interactivo de plataforma 100% virtual de consignación automotriz desarrollado para **Francisco González**.

## Características principales

- **Consignación 100% Virtual:** sin local físico ni comisión para el propietario (`0%`), con **Valor Asegurado** por escrito y contrato de 60 días.
- **Catálogo de 29 marcas y versiones reales de Chile:** incluye **13 marcas chinas** (Chery, MG, Haval, Changan, BYD, Omoda, Jaecoo, JAC, Jetour, GWM, Geely, Maxus, DFSK) y **16 marcas tradicionales y premium**, con filtros encadenados `Marca → Modelo → Versión`.
- **Agente Tasador Híbrido (Mercado Chile + IA):** curva de depreciación calibrada por origen, comparables de mercado, ajuste por versión/año/kilometraje/mantenciones y soporte opcional de API Key de Gemini.
- **Flujo sin registro previo:** el dueño cotiza gratis, recibe su tasación estimativa y **solo si la acepta** sube las fotos de su auto (con compresión automática y selección de portada).
- **Portal del Propietario:** seguimiento en tiempo real mediante código de ficha con galería de fotos, métricas y línea de tiempo.
- **Panel de Gestión (Francisco González):** KPIs en vivo, revisión de fotos, cambio de estados (`Por Evaluar` → `Publicado` → `Vendido`), agenda de visitas y configuración de márgenes por tramo.

## Uso local

1. **Directo en navegador:** abre `index.html`.
2. **Con servidor Node.js:**
   ```bash
   node server.js
   ```
   Luego abre `http://localhost:3000`.
