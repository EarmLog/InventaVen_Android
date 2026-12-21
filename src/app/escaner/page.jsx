"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter } from "next/navigation";
import { Html5QrcodeScanner } from "html5-qrcode";
import { Boxes, Camera, CheckCircle2, QrCode, ShoppingCart, ShieldAlert, Smartphone } from "lucide-react";
import { db } from "@/lib/db/baseDatos";
import { reproducirPitidoExito } from "@/lib/utilidades/audio";
import { toast } from "sonner";

function ContenidoEscanerDirecto() {
  const router = useRouter();
  const [ultimoCodigo, setUltimoCodigo] = useState("");
  const [aviso, setAviso] = useState("");
  const [seguro, setSeguro] = useState(true);
  const [encontrado, setEncontrado] = useState(null);

  useEffect(() => {
    setSeguro(window.isSecureContext);
    if (!window.isSecureContext) {
      setAviso("La cámara requiere HTTPS. Asegúrate de abrir la app mediante una conexión segura.");
    }

    const scanner = new Html5QrcodeScanner(
      "reader-mobile-scanner",
      {
        fps: 15,
        qrbox: { width: 280, height: 180 },
        rememberLastUsedCamera: true,
        experimentalFeatures: { useBarCodeDetectorIfSupported: true },
      },
      false
    );

    scanner.render(
      async (decodedText) => {
        const codigo = String(decodedText || "").trim();
        if (!codigo) return;

        reproducirPitidoExito();
        if (typeof navigator !== "undefined" && navigator.vibrate) {
          navigator.vibrate(80);
        }

        setUltimoCodigo(codigo);

        try {
          // Buscar si el código está registrado en el inventario local (por código de barras o SKU)
          const productos = await db.productos.toArray();
          const productoEncontrado = productos.find((prod) => {
            if (String(prod.codigoBarra || "").trim() === codigo) return true;
            if (String(prod.sku || "").trim() === codigo) return true;
            if (Array.isArray(prod.variantes)) {
              return prod.variantes.some((v) => String(v.sku || "").trim() === codigo);
            }
            return false;
          });

          if (productoEncontrado) {
            setEncontrado(productoEncontrado);
            toast.success(`¡Producto encontrado: ${productoEncontrado.nombre}! Redirigiendo al POS...`);
            
            // Guardar en sessionStorage para que el POS lo capture y agregue al carrito al abrir
            if (typeof window !== "undefined") {
              sessionStorage.setItem("inventaven-escaner-codigo", codigo);
            }

            setTimeout(() => {
              router.push("/panel/pos");
            }, 1000);
          } else {
            toast.warning(`Código escaneado: ${codigo} (No registrado en inventario).`);
          }
        } catch {
          toast.error("No se pudo verificar el código en el inventario local.");
        }
      },
      () => {}
    );

    return () => {
      scanner.clear().catch(() => null);
    };
  }, [router]);

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 p-4 text-white">
      <header className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Camera className="h-5 w-5 text-emerald-400" />
          <span className="font-bold tracking-tight">InventaVen · Escáner Directo</span>
        </div>
        <button
          type="button"
          onClick={() => router.push("/panel/pos")}
          className="flex items-center gap-1.5 rounded-full bg-[var(--primario)] px-3 py-1 text-xs font-bold text-white shadow"
        >
          <ShoppingCart className="h-3.5 w-3.5" />
          Ir al POS
        </button>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center space-y-4">
        {!seguro ? (
          <div className="flex max-w-md items-start gap-2 rounded-xl border border-amber-500/40 bg-amber-950/50 px-3 py-2 text-left text-xs text-amber-200">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
            Abre la app desde HTTPS para permitir el uso de la cámara.
          </div>
        ) : null}

        {aviso ? (
          <div className="max-w-md rounded-xl border border-red-500/40 bg-red-950/50 px-3 py-2 text-center text-xs text-red-200">
            {aviso}
          </div>
        ) : null}

        {encontrado ? (
          <div className="flex flex-col items-center justify-center rounded-2xl bg-emerald-950/80 p-6 text-center border border-emerald-500/30">
            <CheckCircle2 className="h-12 w-12 text-emerald-400 animate-bounce" />
            <p className="mt-3 text-base font-bold text-emerald-200">{encontrado.nombre}</p>
            <p className="mt-1 font-mono text-xs text-emerald-400">Código: {ultimoCodigo}</p>
            <p className="mt-2 text-xs text-emerald-300">¡Redirigiendo al Punto de Venta y agregando al carrito!</p>
          </div>
        ) : null}

        <div className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-800 bg-black p-2">
          <div id="reader-mobile-scanner" className="w-full"></div>
        </div>

        <p className="text-center text-xs text-slate-400">
          Apunta con la cámara al código de barras del producto. Si está registrado en tu inventario, la app lo detectará y te llevará al POS agregándolo automáticamente al carrito.
        </p>
      </main>
    </div>
  );
}

export default function PaginaEscanerMovil() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">Cargando escáner...</div>}>
      <ContenidoEscanerDirecto />
    </Suspense>
  );
}
