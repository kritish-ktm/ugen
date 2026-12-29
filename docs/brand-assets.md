# Brand assets

Ugen uses locally hosted logo assets to identify the shops, publishers, companies and services it links to. Brand colours and aspect ratios are retained, including blue when it is part of the actual logo. White logo variants sit on a dark neutral plate; dark variants sit on white. No CSS filters recolour the marks.

The collection contains 41 logos: eight supermarkets, seven publishers, twenty recruitment/housing companies, plus DSB, Metro, Rejseplanen, DMI, Frankfurter and Kalendarium. The combined image payload is approximately 212 KiB, excluding the source manifest. No logo service, tracking endpoint or runtime third-party image request is needed to display them.

## Sources and processing

`public/brands/manifest.json` records each local path, identity, source page, source asset, dimensions and SHA-256 checksum. All assets were sourced from the organisation's own website or from an asset CDN explicitly referenced there. EDC uses its official site's icon because the full wordmark was not available from its homepage. Rejseplanen comes from its official help/logo page. Netto uses the standard logo published with its leaflet, rather than the celebration variant in its current website header.

SVG markup copied from HTML was serialised as standalone XML. Inherited Academic Work header colour was resolved from the official page's computed appearance. No paths were redrawn. Raster files were resized only when needed and stored as lossless WebP; EDC's ICO was decoded to retain its actual image. SVG files are checked for executable content and external references. The catalogue tests verify coverage, local paths and checksums.

Logo ownership remains with the respective organisations. The logos identify the linked provider; they are not paid placements or a claim that the provider endorses Ugen. For future updates, consult the source links and applicable brand guidance, including [Metro's logo guide](https://www.brandguide.m.dk/logo), [DSB's press/logo resources](https://www.dsb.dk/en/about-dsb/press/presse-images) and [Rejseplanen's logo resources](https://help.rejseplanen.dk/en-us/logo).

## Components and offline behaviour

`BrandLogo` looks up fixed local assets and renders them as decorative images alongside visible names. If a logo fails, it disappears while the provider name and links stay usable. Article photos still take priority in news thumbnails; the real publisher logo is the final image fallback and also appears beside the source label.

The same assets appear in supermarket cards, offer comparisons, offer cards, company directories, data-source links and the DSB/Metro train illustrations. Generic bus/boat type labels remain generic rather than assigning an unverified operator to them.

The service worker caches the manifest and brand files in bounded batches. Existing installations must reconnect and refresh to receive the new shell version. The browser suite verifies cached logos remain available offline, fallback on an image failure, original colours in dark mode and mobile overflow.
