import Image from "next/image";
import { ArrowDown, Trophy } from "lucide-react";
import escudo from "@/assets/escudo-fortaleza.png";
import { ShareButton } from "@/components/share/ShareButton";
import { FORTALEZA, fortalezaRow, meta, playoffs, teamById } from "@/lib/data";
import { focusTie, legForFocus, legScoreLine } from "@/lib/playoffs";
import { SITE_NAME, SITE_URL } from "@/lib/site";

/**
 * Faixa de comemoração do acesso, logo abaixo do menu. Aparece sozinha quando os dados confirmam que o Leão subiu:
 * venceu o confronto dos playoffs (data/playoffs.json → winnerId) ou terminou os pontos corridos no G2.
 * Tudo vem dos dados (placares, adversário, ano), nada escrito à mão.
 */
export function AccessBanner() {
  const wonPlayoffs = playoffs?.state === "finished" && focusTie?.winnerId === FORTALEZA;
  const directAccess = meta.seasonState !== "regular" && fortalezaRow.position <= 2;
  if (!wonPlayoffs && !directAccess) return null;

  const nextSeason = meta.season + 1;
  let detail: string;
  let anchor = "campanha";
  if (wonPlayoffs && focusTie) {
    const oppId = focusTie.betterId === FORTALEZA ? focusTie.worseId : focusTie.betterId;
    const opp = teamById[oppId];
    const legs = focusTie.legs.filter((l) => l.status === "finished");
    const agg = { f: 0, o: 0 };
    for (const l of legs) {
      const x = legForFocus(l);
      if (x) {
        agg.f += x.f;
        agg.o += x.o;
      }
    }
    detail = `${legs.map((l) => `${l.leg === 1 ? "Ida" : "Volta"}: ${legScoreLine(l)}`).join(" · ")} · ${agg.f} x ${agg.o} no placar somado sobre ${opp?.article === "a" ? "a" : "o"} ${opp?.name ?? oppId}.`;
    anchor = "retrospectiva";
  } else {
    detail = `${fortalezaRow.position}º lugar na Série B ${meta.season}, com ${fortalezaRow.points} pontos: acesso direto.`;
  }

  return (
    <section aria-labelledby="acesso-title" className="access-banner relative overflow-hidden">
      <div className="tricolor h-1.5" aria-hidden />
      <div className="access-banner__stripes" aria-hidden />
      <div className="access-banner__shine" aria-hidden />

      <div className="relative mx-auto flex max-w-[1100px] flex-col items-center gap-4 px-4 py-6 text-center sm:py-7 lg:flex-row lg:gap-6 lg:text-left">
        <div className="relative shrink-0">
          <Image src={escudo} alt="" aria-hidden loading="eager" className="h-16 w-auto drop-shadow-[0_6px_18px_rgb(0_0_0/0.45)] sm:h-20" />
          <span className="absolute -bottom-1 -right-3 grid h-8 w-8 place-items-center rounded-full bg-[#facc15] text-bg ring-2 ring-bg">
            <Trophy size={16} strokeWidth={2.5} aria-hidden />
          </span>
        </div>

        <div className="min-w-0 flex-1">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white ring-1 ring-white/25 sm:text-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#facc15]" aria-hidden />
            Acesso confirmado · Série A {nextSeason}
          </p>
          <h2 id="acesso-title" className="mt-2 text-balance font-display text-[2.6rem] leading-[0.95] tracking-wide text-white min-[400px]:text-5xl sm:text-6xl">
            O Leão está de volta à Série A!
          </h2>
          <p className="mt-2 text-pretty text-sm text-white/85 sm:text-[15px]">{detail}</p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center justify-center gap-2">
          <a
            href={`#${anchor}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-bg hover:bg-white/90"
          >
            Relembre a campanha
            <ArrowDown size={16} aria-hidden />
          </a>
          <ShareButton
            compact
            variant="outline"
            image="/api/card/acesso"
            fileName="fortaleza-de-volta-a-serie-a.png"
            link={SITE_URL}
            text={`O Fortaleza está de volta à Série A! A campanha toda em números, no ${SITE_NAME}:`}
          />
        </div>
      </div>
      <div className="tricolor h-1.5 rotate-180" aria-hidden />
    </section>
  );
}
