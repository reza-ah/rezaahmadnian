import { getSiteContent, siteUrl } from "@/lib/content";

export const revalidate = 3600;

/** Concise factual summary for AI assistants (llms.txt convention). */
export async function GET() {
  const content = await getSiteContent();
  const { profile, settings, works, articles } = content;
  const workLines = works
    .map(
      (work) =>
        `- [${work.title.en}](${siteUrl}/en/works/${work.slug}): ${work.line.en}`,
    )
    .join("\n");
  const articleLines = articles
    .map(
      (article) =>
        `- [${article.title.en}](${siteUrl}/en/journal/${article.slug}): ${article.excerpt.en}`,
    )
    .join("\n");
  const body = `# Reza Ahmadnian — Jewelry Designer

> Reza Ahmadnian (رضا احمدنیان) is a jewelry designer, 3D modeler and goldsmith working since 2009, collaborating with brands in Iran and abroad. He offers jewelry design, 3D jewelry modeling and design consultation. This site is design-only; manufacturing is not offered here.

## Facts
- Name: Reza Ahmadnian / رضا احمدنیان
- Role: Jewelry designer and 3D jewelry modeler (طراح جواهرات و مدل‌ساز سه‌بعدی)
- Experience: since 2009 (از سال ۱۳۸۸)
- Tools: ${profile.tools.join(", ")}
- Deliverables: production-ready STL, 3DM source file and renders, as requested
- Typical turnaround: 4–7 working days depending on complexity
- Languages: Persian and English
- Contact email: ${settings.email}
- WhatsApp: ${settings.whatsappUrl}
- Instagram: ${settings.instagramUrl}
- LinkedIn: ${settings.linkedinUrl}
- Pinterest: ${settings.pinterestUrl}
- X: ${settings.xUrl}

## Services
- Jewelry design (طراحی جواهرات), including custom ring design (طراحی انگشتر سفارشی)
- 3D jewelry modeling / jewelry CAD services (مدل‌سازی سه‌بعدی جواهرات، خدمات CAD جواهرات)
- Jewelry design consultation (مشاوره طراحی جواهرات)

## Canonical pages
- Home (EN): ${siteUrl}/en
- Home (FA): ${siteUrl}/fa
- Portfolio (EN): ${siteUrl}/en/works
- Portfolio (FA): ${siteUrl}/fa/works
- About (EN): ${siteUrl}/en/about
- About (FA): ${siteUrl}/fa/about
- Journal (EN): ${siteUrl}/en/journal
- Journal (FA): ${siteUrl}/fa/journal
- Sitemap: ${siteUrl}/sitemap.xml

## Journal articles
${articleLines}

## Portfolio works
${workLines}
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
