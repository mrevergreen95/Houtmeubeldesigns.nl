# V18 — volledige Seghers-blueprint

De homepage gebruikt `HeroIntake.astro` binnen de oorspronkelijke hero. De andere pagina’s behouden hun oorspronkelijke `LeadForm.astro`. Bedrijfsgegevens en diensten blijven in `src/lib/data.ts`.

## Hero instellen in `src/lib/heroSettings.ts`

- Demo: `leadFormMode: 'both'`, `activeConfigurators: ['elektra','dak','kozijnen']`.
- Alleen standaard: `leadFormMode: 'standard'`.
- Alleen dak en dakkapel: `leadFormMode: 'configurator'`, `activeConfigurators: ['dak']`.
- Twee of meer branches tonen de branchekeuze wanneer `showConfiguratorToggle` aan staat.
- De hero simuleert verzending in `demo`. Laat `PUBLIC_LIVE_LEADS` en `PUBLIC_INDEX_SITE` uit voor een template. Vervang voor een klant ook alle oorspronkelijke gegevens, links, inhoud en bestemmingen.

Controle: `npm ci`, `npm run build`, `npx astro check`, `node scripts/test-variants.mjs`.

## Kennisbank voor klantkopieën

- Behoud de map `src/content/blog/` en bestaande slugs bij een migratie. Gebruik voor nieuwe bestanden `kleine-letters-met-streepjes.md`, met unieke titel, `description`, `category` en `pubDate` in ISO-formaat. Het titelveld heet `title`. Optioneel: `updatedDate`, `seoTitle`, `draft`, `serviceSlugs` en `locationSlugs` (beide lijsten van bestaande slugs). Publicatie gebeurt bij de eerste build op of na de publicatiedag in Amsterdam.
- Pas `src/lib/topics.ts` per branche aan: vaste sleutel, label, zoekpatroon, bestaande dienstslugs en introductie. Controleer de actie per cluster in `src/pages/blog/[slug].astro` en de formulierkeuze in `ServicePageLayout.astro`. De feed bewaart `category` en voegt `cluster` en `label` toe. Controleer de navigatie met meer dan twaalf artikelen.
- `npm run build` valideert invoer en controleert interne artikelroutes, feed, canonicals, sitemap en schema na de build. Herstel een afgewezen bestand bij de bron. Laat de publicatieworkflow de eigen artikel-URL, titel, `/blog.json` en sitemap op de publieke host controleren voordat deze Done schrijft.
- Zet voor een goedgekeurde klantlancering het definitieve HTTPS-domein in `src/lib/data.ts`, `astro.config.mjs` en `public/robots.txt`. Stel `PUBLIC_INDEX_SITE=true` uitsluitend voor de productieomgeving van de klant in. Controleer na de deployment de robots-meta in de feitelijk geleverde HTML. Behoud de afscherming op de master en previews.
