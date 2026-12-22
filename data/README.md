# India location data

The React planner loads public JSON files by name prefix or geographic tile. Run `node data/build.mjs` to generate them in `public/atlas`. The npm build and dev scripts already do this. No live API, public geocoding service or database import is required.

## Sources

- `locations.jsonl.gz` and `areas.json` are adapted from the [GeoNames India extract and admin codes](https://download.geonames.org/export/dump/) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The extract filters features, rounds coordinates, uses ASCII labels, maps feature codes to categories and ranks settlements by population with selected adjustments.
- `landmarks.jsonl.gz` contains entries from [Wikidata](https://www.wikidata.org/), released under [CC0](https://creativecommons.org/publicdomain/zero/1.0/). Administrative labels use the nearest GeoNames settlement and may be inaccurate near borders.
- `highlights.json` and `server/guides.json` supply editorial suggestions. `extras.json` adds a few manually checked points for Badrinath, the Statue of Unity, Vaishno Devi and Kalpetta. Wayanad searches can use Kalpetta as a base. The choice is labelled in search.
- Recommendations and local safety links are editorial. The site has no live crime or transport feed. Verify the linked advisories and review fares before changing the estimate rules in `src/journey.ts`.

Each line in a compressed file is a JSON array of ID, display name, latitude, longitude, administrative code, ranking weight and category. IDs beginning with g are GeoNames IDs, q denotes Wikidata IDs and y denotes manual records. The build adds aliases, stop names, and a two-character routing prefix. Keep IDs and routing prefixes stable when updating data because accounts retain route links.

## Optional refresh

Put GeoNames IN.zip, admin1CodesASCII.txt and admin2Codes.txt in `.local/data`, renaming the latter two files to states.txt and districts.txt. Run the query below against the [Wikidata Query Service](https://query.wikidata.org/) and save SPARQL XML results as `.local/data/wd.tsv` (the historical filename uses a TSV extension).

```sparql
SELECT DISTINCT ?place ?name ?type ?coord WHERE {
 VALUES ?type { wd:Q33506 wd:Q23413 wd:Q16560 wd:Q839954 wd:Q44539 wd:Q2977 wd:Q46169 wd:Q4989906 wd:Q570116 wd:Q22698 wd:Q1081138 }
 ?place wdt:P31 ?type; wdt:P17 wd:Q668; wdt:P625 ?coord; rdfs:label ?name.
 FILTER(lang(?name)="en")
}
```

Repeat for `culture.xml` replacing the list inside VALUES with the following IDs.

```
wd:Q35509 wd:Q2319498 wd:Q5003624 wd:Q9259 wd:Q863944 wd:Q429253 wd:Q54050 wd:Q11315 wd:Q12280 wd:Q131681 wd:Q32815 wd:Q34442 wd:Q879641 wd:Q23442 wd:Q44613 wd:Q1440300 wd:Q22746 wd:Q44782 wd:Q108325 wd:Q174782 wd:Q34627 wd:Q43501 wd:Q3469910 wd:Q37654 wd:Q24354 wd:Q39614
```

Run `python data/prepare.py` with SciPy installed, then rebuild. Review changes in source counts and representative routes. The build only uses the checked-in files. Some villages, spellings, landmarks, new stations and recent administrative changes may be missing.
