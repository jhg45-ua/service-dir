# Detección de Conexión Tailscale

Esta aplicación incluye una característica que detecta automáticamente el tipo de conexión del usuario y muestra información relevante.

## ¿Cómo Funciona?

### 1. Detección por URL/Hostname
- **Utilidad**: `/src/utils/clientInfo.js`
- **Método**: Detecta según la URL desde la que se accede (window.location.hostname)
- **Ventaja**: Funciona perfectamente desde la misma red física
- **Precisión**: 100% precisa ya que se basa en la URL de acceso

### 2. IPs Configuradas
La utilidad reconoce estas IPs específicas:

#### Tailscale:
- `100.109.21.11` (Servidor principal)
- `100.93.159.95` (Servidor secundario)
- Cualquier IP en el rango 100.64.0.0/10

#### Red Local:
- `192.168.1.39` (Servidor local principal)
- `192.168.1.90` (Servidor local secundario)
- `localhost`, `127.0.0.1`
- Cualquier IP en rangos privados

### 3. Tipos de Conexión Detectados

#### 🔗 Tailscale (100.64.0.0/10)
- **Rango**: 100.64.0.0 - 100.127.255.255
- **Mensaje**: "Conectado vía Tailscale - Usando enlaces privados seguros"
- **Color**: Púrpura (gradiente)
- **Comportamiento**: Prioriza enlaces Tailscale en las tarjetas de servicio

#### 🏠 Red Local
- **Rangos**: 
  - 127.0.0.0/8 (localhost)
  - 10.0.0.0/8 (privada)
  - 172.16.0.0/12 (privada)
  - 192.168.0.0/16 (privada)
- **Mensaje**: "Conexión local - Accediendo desde la red local"
- **Color**: Verde (gradiente)

#### 🌐 Conexión Externa
- **Cualquier otra IP**
- **Mensaje**: "Conexión externa - Considera usar Tailscale para mayor seguridad"
- **Color**: Rojo (gradiente)

### 4. Componentes

#### TailscaleStatus.astro
- Muestra la notificación en la esquina superior derecha
- Se actualiza automáticamente al cargar la página
- Responsive para móviles
- Manejo de errores con fallback

#### ServiceCard.astro (Mejorado)
- Enlaces automáticos basados en el tipo de conexión
- Prioriza Tailscale cuando está disponible
- Interfaz adaptativa

#### clientInfo.js
- Clase utilitaria para detección de IP
- Manejo de múltiples servicios de IP
- Cache de resultados
- Manejo robusto de errores

### 5. Ejemplo de Uso

```javascript
import { clientInfo } from './utils/clientInfo.js';

const info = await clientInfo.getConnectionInfo();
console.log(info);
// Accediendo desde 100.109.21.11:
// {
//   hostname: "100.109.21.11",
//   isTailscale: true,
//   isLocal: false,
//   connectionType: "tailscale",
//   timestamp: "2025-06-03T22:52:00.000Z"
// }

// Accediendo desde 192.168.1.39:
// {
//   hostname: "192.168.1.39",
//   isTailscale: false,
//   isLocal: true,
//   connectionType: "local",
//   timestamp: "2025-06-03T22:52:00.000Z"
// }
```

## Ventajas de la Nueva Implementación

✅ **Detección Precisa**: Basada en URL de acceso, no en IP externa
✅ **Compatible con Build Estático**: No requiere servidor para funcionar
✅ **Sin Dependencias Externas**: No requiere APIs de terceros
✅ **Instantáneo**: Sin delays de red o timeouts
✅ **100% Confiable**: Funciona desde la misma red física
✅ **Sin Warnings**: Elimina los warnings de `Astro.request.headers`
✅ **Mejor UX**: Detección inmediata sin esperas

## Instalación y Uso

1. Los archivos ya están configurados en tu proyecto
2. La detección ocurre automáticamente del lado del cliente
3. La interfaz se actualiza dinámicamente
4. Funciona tanto en desarrollo como en producción

## Personalización

Puedes modificar:
- **IPs de Tailscale**: En `/src/utils/clientInfo.js` - array `tailscaleIPs`
- **IPs Locales**: En `/src/utils/clientInfo.js` - array `localIPs`
- **Mensajes**: En `/src/components/TailscaleStatus.astro`
- **Estilos**: CSS en el mismo componente
- **Comportamiento**: Scripts en los componentes

### Añadir Nuevas IPs

Para añadir nuevas IPs de Tailscale o locales, edita las arrays en `clientInfo.js`:

```javascript
const tailscaleIPs = [
  '100.109.21.11',  // Tu servidor principal
  '100.93.159.95',  // Tu servidor secundario
  '100.xxx.xxx.xxx' // Nueva IP Tailscale
];

const localIPs = [
  '192.168.1.39',   // Tu servidor local principal
  '192.168.1.90',   // Tu servidor local secundario
  '192.168.1.xxx'   // Nueva IP local
];
```

## Seguridad y Privacidad

- ✅ No se almacena información personal
- ✅ Solo se detecta la URL de acceso
- ✅ No usa cookies ni tracking
- ✅ No requiere APIs externas
- ✅ Funciona completamente offline
- ✅ Sin timeouts ni esperas de red
- ✅ Detección instantánea y precisa
