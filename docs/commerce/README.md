# SEOscar Commerce

Sistema de configuración, presupuesto y contratación de servicios dentro de seoscar.com. Primer servicio: auditoría SEO y GEO para ecommerce.

Rama de trabajo: `feature/seoscar-commerce`. Nada se fusiona con `master` (que publica en producción) sin aprobación del propietario.

## Diagnóstico técnico (21-dic-2026)

| Pieza | Estado | Decisión |
|---|---|---|
| Framework | Next.js 16.2.1, App Router, rutas `(es)` y `(ca)`, React 19, TypeScript | Rutas del configurador dentro de cada idioma |
| UI | MUI v9 con tokens de `lib/mui/theme.ts` | Sin librería nueva de UI |
| Formularios | EmailJS desde el navegador (diagnóstico, contacto) | No vale para pedidos: emails desde servidor con Resend |
| API | Solo `app/api/chat` | Nuevas rutas para presupuesto, checkout y webhook |
| Base de datos | No había | Neon (Postgres) vía integración de Vercel |
| Autenticación | No hay | No necesaria en el MVP |
| Stripe | No había | Desde cero, primero en modo prueba |
| Analítica | GA4 con `gtagEvent()` tras consentimiento | Se reutiliza; eventos sin datos personales |
| Tests | No había | Vitest (solo desarrollo), `npm test` |
| Validación | No había | zod en servidor |
| Despliegue | Vercel, push a `master` = producción | Claves por entorno en Vercel |

## Decisiones del propietario

- Persistencia: Neon vía Vercel.
- Emails de pedidos y solicitudes: Resend.
- Precio público y botón de contratar solo dentro del configurador de auditoría. El resto de la web mantiene el CTA único "Reserva tu diagnóstico".
- Precios sin IVA, con 21 % de IVA aparte en resumen y pago.
- Magento no se ofrece como plataforma.

## Pendiente de decidir (el código lo deja desactivado)

- Importes de los tramos de catálogo, plataforma extra e idioma extra (hoy `null`: el motor responde "requiere presupuesto personalizado").
- Límites de los tramos de catálogo (propuesta: hasta 500, 500 a 5.000, 5.000 a 30.000, más de 30.000 productos; el último siempre se revisa a mano).
- Aprobar la tarifa (`status: "approved"`) y activar el pago online (`checkoutEnabled`).
- Plazo de entrega que se compromete en el pedido (la web dice "unos 14 días desde los accesos").
- Vídeos, muestras de entregables y casos para los bloques de confianza.

## Arquitectura

```
lib/commerce/
  types.ts                 tipos de catálogo, tarifas y resultado del presupuesto
  services/auditoria-seo.ts  definición del servicio y tarifa versionada (borrador)
  pricing/engine.ts        motor puro: configuración validada + tarifa → presupuesto
  validation.ts            normalización del dominio y validación con zod
```

Reglas clave:

- Importes en céntimos, enteros. IVA en puntos básicos (2100 = 21 %), redondeado al céntimo.
- El motor devuelve `invalid` (datos o combinaciones no válidas), `manual` (requiere presupuesto personalizado, con los motivos) o `priced` (con líneas, subtotal, IVA, total y modo de compra).
- Un importe `null` o una opción con `requiresQuote` nunca se convierte en precio: pasa a revisión manual.
- Una tarifa en borrador no da precio público y nunca habilita el pago.
- El pago (`purchaseMode: "checkout"`) solo existe con tarifa aprobada y servicio con pago activado.
- El servidor vuelve a validar y a presupuestar antes de cobrar. El importe que envíe el navegador no se usa nunca; la validación rechaza campos extra como `price`.

## Fases

1. **Núcleo** (hecha): tipos, tarifa en borrador, motor, validación, 57 tests.
2. **Configurador**: pasos guiados en es y ca, ruta `noindex`, bloques de confianza configurables, solicitud de conversación.
3. **Presupuesto en servidor**: ruta que valida y calcula, presupuesto identificable guardado en Neon.
4. **Stripe en modo prueba**: checkout creado en servidor, webhook con firma verificada, pedidos idempotentes, pagos fallidos, emails con Resend.
5. **Analítica**: eventos del embudo sin datos personales.
6. **QA y lanzamiento**: accesibilidad, rendimiento, móvil; el propietario aprueba precios y pagos reales.

## Comprobar

```
npm test            # Vitest
npx tsc --noEmit
npx eslint lib/commerce
```
