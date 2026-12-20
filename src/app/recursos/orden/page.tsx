import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";

const title = "Cómo ordenar un proceso antes de automatizarlo";
const description = "Una guía gratuita de FlujoxAI con tres pasos y una plantilla para mapear tu proceso.";

export const metadata: Metadata = { title, description };

export default function GuiaOrden() {
  return (
    <main className="mx-auto min-h-[70vh] max-w-3xl px-5 py-20 sm:py-28">
      <Link href="/recursos" className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Volver a Recursos
      </Link>
      <div className="rounded-2xl border border-primary/25 bg-primary/5 p-6 sm:p-10">
        <p className="mb-3 text-sm font-semibold text-primary">Guía gratuita · FlujoxAI</p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        <p className="my-5 text-muted-foreground">Escribe cómo se hace hoy, detecta dónde se traba y simplifica los pasos antes de automatizar. Incluye una plantilla para mapear el proceso de tu negocio.</p>
        <a href="/guia-orden-flujoxai.pdf" download="Guia_ORDEN_FlujoxAI.pdf" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90">
          <Download aria-hidden="true" className="h-4 w-4" /> Descargar guía en PDF
        </a>
      </div>
    </main>
  );
}
