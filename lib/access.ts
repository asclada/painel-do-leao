// Acesso à Série A confirmado: o que a faixa do topo (components/AccessBanner.tsx) e o card /api/card/de-volta mostram.
// Tudo vem dos dados (placares, adversário, ano), nada escrito à mão.
import { FORTALEZA, fortalezaRow, meta, playoffs, teamById } from "@/lib/data";
import { focusTie, legForFocus, legScoreLine } from "@/lib/playoffs";

export type Promotion = {
  nextSeason: number;
  /** "Ida: Criciúma 1 x 0 Fortaleza", um por jogo (só nos playoffs) */
  legs: string[];
  /** "2 x 1 no placar somado sobre o Criciúma" ou "4º lugar na Série B 2026, com 65 pontos: acesso direto" */
  headline: string;
  /** a frase inteira, numa linha */
  detail: string;
  /** seção da página para "Relembre a campanha" */
  anchor: string;
};

/** null enquanto o acesso não está confirmado: vitória no confronto dos playoffs ou G2 nos pontos corridos. */
export function promotion(): Promotion | null {
  const wonPlayoffs = playoffs?.state === "finished" && focusTie?.winnerId === FORTALEZA;
  const directAccess = meta.seasonState !== "regular" && fortalezaRow.position <= 2;
  if (!wonPlayoffs && !directAccess) return null;
  const nextSeason = meta.season + 1;

  if (wonPlayoffs && focusTie) {
    const oppId = focusTie.betterId === FORTALEZA ? focusTie.worseId : focusTie.betterId;
    const opp = teamById[oppId];
    const played = focusTie.legs.filter((l) => l.status === "finished");
    const agg = { f: 0, o: 0 };
    for (const l of played) {
      const x = legForFocus(l);
      if (x) {
        agg.f += x.f;
        agg.o += x.o;
      }
    }
    const legs = played.map((l) => `${l.leg === 1 ? "Ida" : "Volta"}: ${legScoreLine(l)}`);
    const headline = `${agg.f} x ${agg.o} no placar somado sobre ${opp?.article === "a" ? "a" : "o"} ${opp?.name ?? oppId}`;
    return { nextSeason, legs, headline, detail: `${[...legs, headline].join(" · ")}.`, anchor: "retrospectiva" };
  }

  const headline = `${fortalezaRow.position}º lugar na Série B ${meta.season}, com ${fortalezaRow.points} pontos: acesso direto`;
  return { nextSeason, legs: [], headline, detail: `${headline}.`, anchor: "campanha" };
}
