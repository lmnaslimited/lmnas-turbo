import { Resvg } from "@resvg/resvg-js";
import fs from "fs";
import path from "path";
import { renderChartSvg } from "./echart-generator";
  // to avoid bundling native .node binaries in Next.js serverless deployments
function fnGetFontPath(): string {
  const LaCandidates = [
    // path used for local development and Docker builds
    path.resolve(process.cwd(), "../../packages/ui/src/components/pdf/fonts/DejaVuSans.ttf"),
    path.resolve(process.cwd(), "packages/ui/src/components/pdf/fonts/DejaVuSans.ttf"),
  ];
//check if the font file exists in any of the candidate paths
  const LFound = LaCandidates.find((iPath) => fs.existsSync(iPath));
  if (!LFound) {
    throw new Error(`DejaVuSans.ttf not found. Checked: ${LaCandidates.join(", ")}`);
  }
  return LFound;
}

// Resolved once at startup and cached in memory
const LFontPath = fnGetFontPath();
export async function enrichCharts(idPdfData: any) {
  const LaContent = 
  idPdfData?.caseStudies?.[0]?.pdfDownloadContent ?? [];

  /**
   * Process all content blocks:
   * - If not a chart → return as-is
   * - If chart → render SVG → convert to PNG → embed as base64 image
   */
  const LaEnrichedContent = await Promise.all(
    LaContent.map(async (idSection: any) => {
      if (idSection.type !== "chart") {
        return idSection;
      }

      try {
         /**
       * 1. Render chart as SVG string using ECharts (SSR)
       */
        const LSvg = await renderChartSvg(idSection.content.data);
        if (!LSvg) throw new Error("Empty SVG output");

        const LdResvg = new Resvg(LSvg, {
          font: {
            fontFiles: [LFontPath],
            loadSystemFonts: true,
            defaultFontFamily: "DejaVu Sans",
          },
        });
        const LPngBuffer = LdResvg.render().asPng();

        return {
          ...idSection,
          chartImage: `data:image/png;base64,${LPngBuffer.toString("base64")}`,
        };
      } catch (err) {
        // Log for developers only
        console.error("Chart render failed (silent fallback):", err);

        // Safe fallback for UI / PDF
        return {
          ...idSection,
          chartImage: null, // or fallback image
        };
      }
    })
  );
  /**
   * Return updated PDF structure with enriched chart content
   * replacing original chart blocks with image-based ones
   */
  return {
    ...idPdfData,
    caseStudies: [
      {
        ...idPdfData.caseStudies[0],
        pdfDownloadContent: LaEnrichedContent,
      },
    ],
  };
}