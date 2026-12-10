# Keyword research: method, fields and limitations

Companion to `keyword-research.csv` (12,364 rows). Read this before using the numbers.

## Where the data came from

| Source | Rows | Setting | Dates |
|---|---|---|---|
| Google Keyword Planner "Discover new keywords", 8 seed rounds | 12,097 before de-duplication (11,282 unique) | Location **Alabama, United States (state)**, language English, network Google, period Dec 2025 – Nov 2026 | 9 Dec 2026 |
| Google Keyword Planner, city-level checks of the 20 money terms (plus the 5 question seeds for Birmingham) | 97 | Location set to **Birmingham (city)**, **Montgomery (city)**, **Huntsville (city)**, **Auburn + Opelika (cities)**, **Baldwin County (county)** in turn, then restored to Alabama | 9 Dec 2026 |
| Google Autocomplete, 406 seeds, suggestions captured verbatim | 985 suggestions not already in Keyword Planner | US English | 8 Dec 2026 |

Seed rounds: (1) core services and "near me" terms; (2) storm, hail, insurance, emergency; (3) materials, cost, metal, shingles; (4) Auburn, Opelika, Phenix City; (5) Montgomery, Prattville, Wetumpka, Pike Road, Millbrook; (6) Birmingham, Hoover, Trussville, Homewood, Chelsea, Mountain Brook; (7) Huntsville, Madison, Fairhope, Daphne, Gulf Shores, Orange Beach, Foley, Baldwin County; (8) commercial, church, and the homeowner questions (cost, lifespan, insurance, signs, repair vs replace, best shingles for Alabama). Each round used the maximum ten seeds and every result page was scraped.

## What each column means

- `avg_monthly_searches`: the **range** Google displays for this account ("0 – 10", "10 – 100", "100 – 1K", "1K – 10K"). The account does not have enough spend history for exact volumes, so ranges are preserved exactly as shown. Never read "100 – 1K" as 500.
- `three_month_change`, `yoy_change`: Google's own percentages, verbatim, including "+∞" (growth from zero) and "-100%".
- `competition`: **Google Ads advertiser competition** (Low / Medium / High / "—" when Google shows none). It is not organic ranking difficulty. Organic difficulty is discussed qualitatively in `competitor-analysis.md`.
- `top_bid_low`, `top_bid_high`: top-of-page bid range in USD; "not available" where Google showed "—".
- `ad_impression_share`: always "not available" (the account has no impression history for these terms).
- `account_status`: "In Account" when the term is already a keyword in the Google Ads account; otherwise blank. Nothing in the Ads account was created, edited or budgeted during this research.
- `geo_setting` / `scope`: the Keyword Planner location the row was measured under, and whether the keyword itself is city-level, statewide, outside the service area, or national/generic.
- `intent`: Transactional, Local (transactional with a place or "near me"), Commercial investigation, Informational, Emergency, Navigational (a brand or directory).
- `service_cluster`, `geo_cluster`: rule-based classification (regular expressions over the keyword). Rules were checked by hand on the top 300 rows; expect some noise in the tail.
- `business_relevance` (0–3), `conversion_potential` (0–3), `priority_score`: 0 relevance means brand, directory, supplier, off-topic (gutters, RV roofs, DIY, careers) or outside the service area. The priority score weights relevance and conversion twice, then city specificity, feasibility for a one-year-old site, volume rank and an autocomplete bonus; autocomplete-only rows (no volume) are penalised so measured rows sort first.
- `recommended_page`: the URL in the planned architecture (`site-architecture.md`) that should answer the query; existing or to be created.
- `brand_or_offtopic`: "brand" (a competitor, manufacturer or directory), "off-topic", or "no".
- `autocomplete_hits`: how many autocomplete seeds surfaced this exact phrase.
- `rounds`: which exports contained the row.

## Headline findings

- City-level checks show real differences the state setting cannot: "roofers near me" is 100 – 1K in Birmingham, Huntsville and Baldwin County but 10 – 100 in Montgomery and Auburn/Opelika; "roofing companies near me" is 100 – 1K in Birmingham, Montgomery and Huntsville. "Metal roofing" is 100 – 1K in Birmingham and Baldwin County. Every storm, hail, financing and insurance term is 10 – 100 in every metro.
- Statewide, the only 1K – 10K families are generic: roofing contractor / company / roofers / near me, roof repair (near me), metal roofing (near me), roofing replacement near me, and shingle roofers. These are won through the Google Business Profile and the homepage, not through new pages.
- City money terms at 100 – 1K: roofers / roofing companies / roofing contractors / roof repair for Birmingham, Montgomery and Huntsville. Auburn, Opelika, Prattville, Hoover, Trussville, Madison, Daphne, Fairhope, Foley and Phenix City sit at 10 – 100. Wetumpka, Pike Road, Millbrook, Homewood, Mountain Brook, Chelsea, Gulf Shores and Spanish Fort are 0 – 10 and get a section on the metro page, not a page of their own.
- Question demand clusters on cost (how much does a new roof cost, roof replacement cost, metal roof cost, price of a new roof: 100 – 1K each), lifespan (how long does a roof last: 100 – 1K), insurance (does insurance cover roof replacement: 10 – 100), signs you need a new roof (10 – 100), and FORTIFIED (fortified roof: 100 – 1K, low competition).
- Commercial roofing / commercial roofing contractors near me: 100 – 1K statewide with the highest bids in the set (up to $60). The company does church and commercial work, so a page is justified.

## Limitations (stated, not invented around)

1. Volumes are ranges, not numbers. Prioritisation therefore uses relevance and intent first and volume rank last.
2. Round 2 (storm and insurance) lost roughly 160 tail rows of its 1,707 when the export was cut; the missing rows were the lowest-ranked ideas on the last page. The round was not re-run.
3. City-level volumes were collected for 20 to 25 terms per metro only. All other rows are statewide; a statewide "0 – 10" for a suburb term does not mean zero, it means under ten on average across the state.
4. Autocomplete suggestions carry no volume; they are evidence of phrasing, not demand.
5. Classification is rule-based; a keyword can be assigned a cluster its wording does not quite deserve. The map in `keyword-map.csv` was built from the hand-checked top of the list, not from the raw tail.
6. Seasonality beyond the 3-month and year-over-year columns was not exported (Keyword Planner shows month-by-month only one keyword at a time).
