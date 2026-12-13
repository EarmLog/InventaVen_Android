# CONTEXTO

## 1. Arquitectura y reglas estrictas
- **Stack:** Next.js 15 App Router, React 19, Tailwind CSS 4, Supabase (Auth/Postgres), Dexie.js/IndexedDB, PWA con Serwist, sonner, Recharts, xlsx, jsPDF/JSZip.
- **Módulos:**
  - `InventaVN_User`: app principal del usuario, POS, configuración, análisis, tienda y APIs locales.
  - `InventaVN_Adm`: administración, usuarios e impersonación.
- **Capas:**
  - UI: `InventaVN_User/src/app` y `InventaVN_User/src/components/modules`.
  - Negocio/datos: `InventaVN_User/src/lib/db` y `InventaVN_User/src/lib/utilidades`.
  - Servidor: `InventaVN_User/src/app/api`.
  - Sesión: `InventaVN_User/src/context`.
- **Reglas:**
  - Código, mensajes y comentarios en español cuando sean legibles por desarrolladores.
  - Offline-first: Dexie es la fuente inmediata; Supabase es la sincronización persistente.
  - Modales flotantes centrados con `backdrop-blur-md` para formularios, cambios o confirmaciones simples. No recargar página completa.
  - Desktop-first con adaptación fluida a móvil.
  - Validar y sanitizar entradas; `try/catch` y toasts claros en operaciones de datos.
  - `NEXT_PUBLIC_` solo para variables públicas; nunca exponer secretos en cliente.
  - Commits convencionales: `feat:`, `fix:`, `style:`, `refactor:`, `docs:`.
  - Solo las claves de `CLAVES_CONFIGURACION_NUBE` se sincronizan vía `/api/configuracion`; las de `CLAVES_AJUSTES_SOLO_LOCALES` no deben enviarse.
  - Accesos rápidos de recargas: máximo 9 por operador y se configuran solo en Configuración.
  - IVA global desactivado por defecto.

## 2. Estado actual
- **Repo `InventaVN_User`:**
  - Rama: `main`
  - Último commit: `b79e784`
  - `main` sincronizado con `origin/main`, con un cambio sin commitear en `src/lib/utilidades/constantes.js`.
- **Commits recientes:**
  - `b79e784`: exportación de análisis lee IVA global, impersonación magiclink persistida, ajustes de versiones y claves de configuración.
  - `8e4a812`: fix de `operadorActual` en `ModalRecargas` y soporte de `IVA_ACTIVO`/`MONTOS_RAPIDOS_RECARGA_POR_OPERADOR` en el tipo de `/api/configuracion`.
  - `9bd8c56`: agrupación de comisiones/cargos/IVA y accesos rápidos de recarga por operador.
- **Listo/funcionando:**
  - IVA desactivado por defecto en seed local, perfil Supabase, sesión, configuración, POS y análisis.
  - Configuración agrupa comisiones, cargos e IVA.
  - POS `ModalRecargas` consume montos rápidos por operador y ya define el operador actual.
  - `/api/configuracion` soporta valores booleanos y objetos en su schema de sanitización.
  - Impersonación admin-user usa magiclink y la app admin lo consume correctamente.
  - Supabase tiene aplicada la migración `supabase/migrations/20261207000000_perfiles_iva_activo.sql`; `perfiles.iva_activo` existe con default `false`.
- **Producción:**
  - URL: `https://inventa-ven-user.vercel.app`
  - El deploy de `8e4a812` quedó confirmado con `dpl_AQgSChqHqDdpNdpzDRevKoH8fmuR`.
  - El deploy de `b79e784` no quedó confirmado.
- **Detalle importante:**
  - `CONFIGURACION_NUBE_POR_DEFECTO` incluye `IVA_ACTIVO: false`, pero `CLAVES_CONFIGURACION_NUBE` no incluye `IVA_ACTIVO`. Por eso hoy el IVA persiste por ajustes locales y perfil autenticado, no por la sincronización de `/api/configuracion`.

## 3. Mapa de archivos clave
- `InventaVN_User/src/lib/utilidades/constantes.js`: claves de ajustes, `CLAVES_CONFIGURACION_NUBE`, valores por defecto y constantes del negocio.
- `InventaVN_User/src/lib/db/baseDatos.js`: base Dexie/IndexedDB, tablas locales y semillas iniciales, incluido seed `IVA_ACTIVO: false`.
- `InventaVN_User/src/context/SesionContext.jsx`: sesión, perfil y sincronización local de `ivaActivo` desde el perfil.
- `InventaVN_User/src/app/api/auth/perfil/route.js`: API de perfil; devuelve/persiste `iva_activo` en Supabase.
- `InventaVN_User/src/app/api/configuracion/route.js`: sincroniza ajustes seleccionados con Supabase; sanitiza booleanos y objetos.
- `InventaVN_User/src/app/api/auth/impersonar/route.js`: genera magiclink para impersonación desde la app admin.
- `InventaVN_User/src/app/panel/configuracion/page.jsx`: UI de configuración, sección “Comisiones, cargos e IVA” y toggle de IVA.
- `InventaVN_User/src/components/modules/configuracion/ConfiguracionRecargas.jsx`: configuración de hasta 9 accesos rápidos por operador.
- `InventaVN_User/src/components/modules/pos/ModalRecargas.jsx`: recargas en POS; consume montos rápidos y operador actual.
- `InventaVN_User/src/components/modules/pos/ModalCobro.jsx`: cobro y estado visual de IVA.
- `InventaVN_User/src/app/panel/pos/page.jsx`: lógica POS y lectura de `IVA_ACTIVO` local.
- `InventaVN_User/src/app/panel/analisis/page.jsx`: exportaciones y toggle “incluir IVA” sincronizado con el ajuste global.
- `InventaVN_User/src/lib/utilidades/recargas.js`: montos base y utilidades de montos rápidos por operador.
- `InventaVN_User/supabase/migrations/20261207000000_perfiles_iva_activo.sql`: migración aplicada que agrega `iva_activo` a `perfiles`.
- `InventaVN_Adm/src/app/panel/usuarios/[id]/page.jsx`: app admin que llama a impersonación y consume `token_hash`/`action_link`.

## 4. Pendiente inmediato
1. Corregir `InventaVN_User/src/lib/utilidades/constantes.js`:
   - Las líneas 203-204 duplican `CLAVES_AJUSTES.MONTOS_RAPIDOS_RECARGA_POR_OPERADOR`.
   - Dejar una sola ocurrencia dentro de `CLAVES_CONFIGURACION_NUBE`.
2. Confirmar si `IVA_ACTIVO` debe sincronizarse además por `/api/configuracion`:
   - Si sí: agregar `CLAVES_AJUSTES.IVA_ACTIVO` a `CLAVES_CONFIGURACION_NUBE`.
   - Si no: dejar documentado que persiste por perfil autenticado y no por esa ruta.
3. Correr `npm run -s lint` en `InventaVN_User` después de tocar constantes.
4. Commitear el fix, empujar a `main` y desplegar con `vercel --prod --yes`.
5. Verificar en producción:
   - Toggle de IVA en Configuración.
   - Accesos rápidos de recargas en POS.
   - Exportación de análisis usando el valor global de IVA.
   - Impersonación admin → user.