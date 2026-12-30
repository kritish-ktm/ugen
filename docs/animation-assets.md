# Illustrated animation variants

The original lightweight SVG style is retained. Transport visuals are authored in `components/travel/DanishTransport.tsx`; movement is defined in `app/globals.css`.

## Transport

| Variant | Details |
| --- | --- |
| S-train | Original red three-car train, pantograph, S badge |
| Intercity | Original silver train and red stripe |
| Metro | Silver body, red stripe and M badge |
| Regional train | Shorter two-car train, cream body and red doors |
| City bus | Original yellow city bus |
| Electric bus | Green body, roof battery and lightning detail |
| Harbour bus | Yellow cabin, green hull, lifebuoy, Danish flag and wake |

These are stylised Danish-inspired illustrations, not engineering models or official operator assets. The Vehicle selector offers a single variant or the full sequence. All variants move left to right, with staggered departures in sequence mode. Selecting a variant starts it partway into its journey so it is immediately visible.

Train coaches are slightly longer, with an extra window and repositioned axles; wheel proportions remain circular. The genuine locally hosted DSB and Metro logos appear on the corresponding train coaches. Generic BUS, ELBUS and HAVNEBUS type signs remain on the other vehicles. The bus and harbour bus displays are slightly larger to keep their signs readable. See [brand provenance](brand-assets.md).

Wheels rotate around their individual centres. The harbour bus and its wake have separate gentle motion. Pause freezes movement and all details, including after switching variants. Reduced motion disables movement and shows a stationary selected vehicle; in sequence mode it shows only the S-train.

All drawings are bundled in the app and remain available offline with the cached pages. No image sprites, third-party model downloads, GPU renderer or new runtime dependency are used.

The stationary Copenhagen panorama in `components/travel/CopenhagenSkyline.tsx` sits behind the vehicles. Its original vector drawing brings together Nyhavn-style colourful houses, Rundetaarn, the Marble Church dome and Our Saviour's winding spire in a decorative composition rather than a geographical view. Muted colours and a lower dark-mode opacity keep the vehicles prominent. The panorama is clipped within the stage on small screens, without stretching buildings or introducing page overflow. It has no animation or external image request and stays decorative for assistive technology.
