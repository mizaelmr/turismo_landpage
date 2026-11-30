"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import type { Locale } from "@/_content/i18n";
import { textosTutoriais, tutoriais } from "./serie";

const PASTA = "/primeiros-passos/tutoriais";

function duracao(s: number) {
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function Play({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="currentColor" aria-hidden="true">
      <path d="M6 4.5v11a.8.8 0 0 0 1.2.7l9-5.5a.8.8 0 0 0 0-1.4l-9-5.5A.8.8 0 0 0 6 4.5Z" />
    </svg>
  );
}

// Player com a série inteira: escolhe na lista, e ao terminar um vídeo o próximo já fica pronto.
export function Tutoriais({ lang }: { lang: Locale }) {
  const t = textosTutoriais[lang];
  const [atual, setAtual] = useState(0);
  const tocarAoTrocar = useRef(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const tut = tutoriais[atual];
  const proximo = tutoriais[atual + 1];

  const escolher = useCallback((i: number, rolar = true) => {
    tocarAoTrocar.current = true;
    setAtual(i);
    if (rolar && window.matchMedia("(max-width: 1023px)").matches) {
      boxRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <section id="tutoriais" className="scroll-mt-20 bg-paper py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-moss">{t.eyebrow}</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">{t.titulo}</h2>
            <p className="mt-5 text-lg leading-relaxed text-mute">{t.texto}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-medium text-graphite">
              <span className="h-1.5 w-1.5 rounded-full bg-moss" />
              {t.total}
            </span>
            {t.aviso && (
              <span className="inline-flex items-center rounded-full border border-line bg-white px-3 py-1.5 text-xs font-medium text-graphite">
                {t.aviso}
              </span>
            )}
          </div>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.65fr_1fr]">
          {/* Player */}
          <div ref={boxRef} className="scroll-mt-20">
            <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-[0_40px_80px_-30px_rgb(29_43_38/0.45)]">
              <video
                key={tut.id}
                ref={videoRef}
                controls
                playsInline
                preload="metadata"
                poster={`${PASTA}/${tut.id}.jpg`}
                aria-label={tut.titulo[lang]}
                className="aspect-video w-full bg-ink"
                onLoadedMetadata={() => {
                  if (tocarAoTrocar.current) {
                    tocarAoTrocar.current = false;
                    void videoRef.current?.play().catch(() => {
                      /* o navegador pode exigir um toque no play */
                    });
                  }
                }}
                onEnded={() => {
                  if (proximo) escolher(atual + 1, false);
                }}
              >
                <source src={`${PASTA}/${tut.id}.mp4`} type="video/mp4" />
              </video>
              <div className="flex flex-col gap-1 border-t border-line px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-mute">
                    {t.assistindo} · {t.tutorial} {atual + 1}/{tutoriais.length}
                  </p>
                  <p className="mt-1 text-lg font-semibold tracking-tight">{tut.titulo[lang]}</p>
                </div>
                {proximo && (
                  <button
                    type="button"
                    onClick={() => escolher(atual + 1)}
                    className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-moss"
                  >
                    <span className="text-mute">{t.proximo}:</span> {proximo.titulo[lang]} <Play className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Lista da série */}
          <ol className="flex flex-col gap-2 lg:max-h-[620px] lg:overflow-y-auto lg:pr-1">
            {tutoriais.map((v, i) => {
              const ativo = i === atual;
              return (
                <li key={v.id}>
                  <button
                    type="button"
                    onClick={() => escolher(i)}
                    aria-current={ativo ? "true" : undefined}
                    className={`group flex w-full items-center gap-4 rounded-2xl border p-2.5 text-left transition-colors ${
                      ativo ? "border-ink bg-white shadow-sm" : "border-transparent hover:border-line hover:bg-white"
                    }`}
                  >
                    <span className="relative aspect-video w-32 flex-shrink-0 overflow-hidden rounded-xl bg-ink">
                      <Image src={`${PASTA}/${v.id}.jpg`} alt="" fill sizes="128px" className="object-cover" />
                      <span className="absolute bottom-1 right-1 rounded bg-ink/80 px-1.5 py-0.5 text-[10px] font-medium tabular-nums text-white">
                        {duracao(v.segundos)}
                      </span>
                      {ativo && (
                        <span className="absolute inset-0 flex items-center justify-center bg-ink/35 text-white">
                          <Play className="h-5 w-5" />
                        </span>
                      )}
                    </span>
                    <span className="min-w-0">
                      <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-mute">
                        {t.tutorial} {i + 1}
                      </span>
                      <span className={`mt-0.5 block text-sm font-semibold leading-snug ${ativo ? "text-ink" : "text-graphite"}`}>
                        {v.titulo[lang]}
                      </span>
                      <span className="mt-0.5 block text-xs leading-snug text-mute">{v.resumo[lang]}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
