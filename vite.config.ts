import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';
import {
  QA_CATEGORY_ROUTES,
  MARKETPLACE_CATEGORY_ROUTES,
  SITE_ORIGIN,
  type BreadcrumbItem,
} from './src/data/seoRoutes';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

interface StaticRouteSpec {
  path: string;
  title: string;
  description: string;
  heading: string;
  overview: string;
  breadcrumbs: BreadcrumbItem[];
}

function buildBreadcrumbJsonLd(breadcrumbs: BreadcrumbItem[], pageUrl: string, title: string, description: string): string {
  const payload = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: breadcrumbs.map((b, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: b.name,
          item: `${SITE_ORIGIN}${b.path}`,
        })),
      },
    ],
  };
  return `<script type="application/ld+json">${JSON.stringify(payload)}</script>`;
}

function buildStaticDirectoryHtml(route: StaticRouteSpec): string {
  const activePath = route.path;

  const qaSummaries = QA_CATEGORY_ROUTES.map(
    (c) => `<li><strong>${escapeHtml(c.label)}</strong> — ${escapeHtml(c.subtitle)}</li>`
  ).join('');
  const marketSummaries = MARKETPLACE_CATEGORY_ROUTES.map(
    (c) => `<li><strong>${escapeHtml(c.label)}</strong> — ${escapeHtml(c.subtitle)}</li>`
  ).join('');

  const breadcrumbNav =
    route.breadcrumbs.length > 1
      ? `<nav aria-label="Breadcrumb" style="font-size:13px;color:#475569;margin-bottom:16px;">${route.breadcrumbs
          .map((b, i) =>
            i === route.breadcrumbs.length - 1
              ? `<span>${escapeHtml(b.name)}</span>`
              : `<a href="${b.path}">${escapeHtml(b.name)}</a> &rsaquo; `
          )
          .join('')}</nav>`
      : '';

  let bodySpecificHtml = '';

  if (activePath === '/qa') {
    bodySpecificHtml = `
      <section style="margin-top:24px;">
        <h2>Course-Tagged Academic Q&amp;A Across 8 University Subjects</h2>
        <p>Post homework problems tagged with your course code, receive step-by-step peer and TA solutions, mark accepted answers, and practice with the AI Study Copilot.</p>
        <ul>${qaSummaries}</ul>
      </section>
    `;
  } else if (activePath === '/marketplace') {
    bodySpecificHtml = `
      <section style="margin-top:24px;">
        <h2>Verified Campus Marketplace &amp; Most Recommended Sellers</h2>
        <p>Exchange textbooks, graphing calculators, lab coats, and dorm supplies directly in your local currency with zero platform commission. Buyers rate sellers 1–5 stars so top Reputation Rate peers rank first.</p>
        <ul>${marketSummaries}</ul>
      </section>
    `;
  } else if (activePath === '/study-groups') {
    bodySpecificHtml = `
      <section style="margin-top:24px;">
        <h2>Campus Study Groups &amp; Library Exam Prep</h2>
        <p>Organize and join course-matched study groups at your school for weekly problem sets, lab prep, and midterm reviews in campus libraries or online.</p>
        <ul>
          <li>Matched strictly to classmates at your university</li>
          <li>In-person library room bookings or remote online sessions</li>
          <li>Seat caps and course-code filtering for focused exam prep</li>
        </ul>
      </section>
    `;
  } else if (activePath === '/ai-copilot') {
    bodySpecificHtml = `
      <section style="margin-top:24px;">
        <h2>AI Study Copilot &amp; Fair Textbook Price Advisor</h2>
        <p>Generate structured concept breakdowns, practice quizzes, and local-currency textbook and calculator resale price appraisals tailored for university students.</p>
        <ul>
          <li>Step-by-step academic hints for STEM, business, and humanities coursework</li>
          <li>Fair campus resale range estimation in your local school currency</li>
        </ul>
      </section>
    `;
  } else {
    bodySpecificHtml = `
      <section style="margin-top:24px;">
        <h2>The University Student App Built for Classmates</h2>
        <p>AskCampus connects verified students at the same school for course-tagged Q&amp;A, campus study groups, AI study guidance, and a reputation-ranked local-currency marketplace.</p>
      </section>
      <section style="margin-top:28px;">
        <h2>Explore AskCampus</h2>
        <ul>
          <li><a href="/qa">Academic Q&amp;A Forum</a> — 8 core disciplines from Computer Science to Campus Life</li>
          <li><a href="/marketplace">Campus Marketplace</a> — Textbooks, calculators, lab gear &amp; dorm items in local currency</li>
          <li><a href="/study-groups">Study Groups</a> — Library and virtual exam prep cohorts at your school</li>
          <li><a href="/ai-copilot">AI Study Copilot</a> — Concept breakdowns and fair textbook price advisor</li>
        </ul>
      </section>
      <section style="margin-top:24px;">
        <h2>Frequently Asked Questions</h2>
        <h3>How does AskCampus verify classmates?</h3>
        <p>Students sign in with Google and select their country, university campus, and local currency so Q&amp;A feeds and marketplace listings match peers at the same school.</p>
        <h3>How are Marketplace sellers ranked?</h3>
        <p>Buyers submit 1–5 star ratings and feedback tags after purchases. Sellers with high reputation rates and verified handoffs appear under Most Recommended Sellers.</p>
      </section>
    `;
  }

  return `<main style="font-family:'Plus Jakarta Sans',system-ui,sans-serif;max-width:960px;margin:0 auto;padding:48px 24px;color:#0f172a;line-height:1.6;">
  <header style="margin-bottom:28px;border-bottom:1px solid #e2e8f0;padding-bottom:16px;">
    <a href="/" style="font-weight:800;font-size:20px;color:#0f172a;text-decoration:none;">AskCampus</a>
    <nav aria-label="Primary Sections" style="margin-top:12px;display:flex;gap:16px;flex-wrap:wrap;font-size:14px;">
      <a href="/qa">Academic Q&amp;A</a>
      <a href="/marketplace">Campus Marketplace</a>
      <a href="/study-groups">Study Groups</a>
      <a href="/ai-copilot">AI Study Copilot</a>
    </nav>
  </header>
  ${breadcrumbNav}
  <article>
    <h1>${escapeHtml(route.heading)}</h1>
    <p>${escapeHtml(route.overview)}</p>
    ${bodySpecificHtml}
  </article>
</main>`;
}

function seoStaticRoutesPlugin(): Plugin {
  return {
    name: 'askcampus-seo-static-routes',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const indexPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexPath)) return;

      const template = fs.readFileSync(indexPath, 'utf-8');

      const allRoutes: StaticRouteSpec[] = [
        {
          path: '/',
          title: 'AskCampus – University Q&A, Study Groups & Campus Marketplace',
          description:
            'The university student app connecting verified classmates at your school. Ask academic questions, organize study groups, and buy or sell textbooks in your local currency.',
          heading: 'AskCampus – University Q&A, Study Groups & Campus Marketplace',
          overview:
            'The university student app connecting verified classmates at your school. Ask academic questions, organize study groups, and buy or sell textbooks in your local currency.',
          breadcrumbs: [{ name: 'AskCampus', path: '/' }],
        },
        {
          path: '/qa',
          title: 'Academic Q&A Forum – All Subjects | AskCampus',
          description:
            'Browse and ask university coursework questions across Computer Science, Mathematics, Engineering, Pre-Med, Business, and Campus Life.',
          heading: 'University Academic Q&A Forum on AskCampus',
          overview:
            'Ask course-tagged academic questions, learn from classmate and TA solutions, and navigate 8 core university disciplines on AskCampus.',
          breadcrumbs: [
            { name: 'AskCampus', path: '/' },
            { name: 'Academic Q&A', path: '/qa' },
          ],
        },
        {
          path: '/marketplace',
          title: 'Campus Marketplace – Textbooks, Tech & Gear | AskCampus',
          description:
            'Buy and sell textbooks, calculators, lab kits, notes, and dorm essentials from top-rated verified student sellers on your campus.',
          heading: 'Campus Marketplace & Recommended Student Sellers',
          overview:
            'Buy and sell affordable textbooks, graphing calculators, lab gear, and dorm items directly with peers on your campus in your local currency.',
          breadcrumbs: [
            { name: 'AskCampus', path: '/' },
            { name: 'Campus Marketplace', path: '/marketplace' },
          ],
        },
        {
          path: '/study-groups',
          title: 'University Study Groups & Exam Cram Sessions | AskCampus',
          description:
            'Join or host campus study groups, library cram sessions, and course prep teams with fellow students.',
          heading: 'University Study Groups on AskCampus',
          overview:
            'Organize and join library or virtual exam prep cohorts matched directly to your university classes.',
          breadcrumbs: [
            { name: 'AskCampus', path: '/' },
            { name: 'Study Groups', path: '/study-groups' },
          ],
        },
        {
          path: '/ai-copilot',
          title: 'AI Study Copilot & Textbook Price Advisor | AskCampus',
          description:
            'Get step-by-step academic concept breakdowns, practice quiz checks, and local-currency textbook price appraisals.',
          heading: 'AI Study Copilot & Price Advisor on AskCampus',
          overview:
            'Get guided step-by-step concept breakdowns, self-test quiz prompts, and fair used-textbook appraisals in your local currency.',
          breadcrumbs: [
            { name: 'AskCampus', path: '/' },
            { name: 'AI Study Copilot', path: '/ai-copilot' },
          ],
        },
      ];

      for (const route of allRoutes) {
        const canonicalUrl = `${SITE_ORIGIN}${route.path}`;
        const safeTitle = escapeHtml(route.title);
        const safeDesc = escapeHtml(route.description);

        let html = template
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
          .replace(
            /<meta name="description" content="[^"]*"\s*\/?>/,
            `<meta name="description" content="${safeDesc}" />`
          )
          .replace(
            /<link rel="canonical" href="[^"]*"\s*\/?>/,
            `<link rel="canonical" href="${canonicalUrl}" />`
          )
          .replace(
            /<meta property="og:url" content="[^"]*"\s*\/?>/,
            `<meta property="og:url" content="${canonicalUrl}" />`
          )
          .replace(
            /<meta property="og:title" content="[^"]*"\s*\/?>/,
            `<meta property="og:title" content="${safeTitle}" />`
          )
          .replace(
            /<meta property="og:description" content="[^"]*"\s*\/?>/,
            `<meta property="og:description" content="${safeDesc}" />`
          )
          .replace(
            /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
            `<meta name="twitter:title" content="${safeTitle}" />`
          )
          .replace(
            /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
            `<meta name="twitter:description" content="${safeDesc}" />`
          )
          .replace(
            '<div id="root"></div>',
            `<div id="root">${buildStaticDirectoryHtml(route)}</div>`
          );

        if (route.path !== '/') {
          const breadcrumbTag = buildBreadcrumbJsonLd(route.breadcrumbs, canonicalUrl, route.title, route.description);
          html = html.replace('</head>', `  ${breadcrumbTag}\n  </head>`);
          const relFile = route.path.replace(/^\//, '') + '.html';
          const outFile = path.join(distDir, relFile);
          fs.mkdirSync(path.dirname(outFile), {recursive: true});
          fs.writeFileSync(outFile, html, 'utf-8');
        } else {
          fs.writeFileSync(indexPath, html, 'utf-8');
        }
      }
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), seoStaticRoutesPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
