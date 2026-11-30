import { ImageResponse } from "next/og";
import { promotion } from "@/lib/access";
import { FORTALEZA } from "@/lib/data";
import { PromotionCard, STORY } from "@/lib/og/cards";
import { crestDataUrl } from "@/lib/og/crests";
import { ogFonts } from "@/lib/og/fonts";

/** Card de story "O Leão está de volta à Série A!" (1080×1920), o mesmo visual da faixa do topo. Gerado no build. */
export async function GET() {
  const p = promotion();
  if (!p) return new Response("O acesso ainda não foi confirmado.", { status: 404 });
  return new ImageResponse(<PromotionCard crest={await crestDataUrl(FORTALEZA)} p={p} />, {
    ...STORY,
    fonts: await ogFonts(),
    headers: { "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600" },
  });
}
