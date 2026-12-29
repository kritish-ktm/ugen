# Illustrated animation variants

The original lightweight SVG style is retained. All visuals are authored in `components/travel/DanishTransport.tsx` and `components/ui/ChristmasScene.tsx`; movement is defined in `app/globals.css`.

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

Train coaches are slightly longer, with an extra window and repositioned axles; wheel proportions remain circular. DSB wordmarks appear on train coaches, Metro labels on metro coaches, and BUS, ELBUS and HAVNEBUS signs on the corresponding vehicles. The bus and harbour bus displays are slightly larger to keep their signs readable.

Wheels rotate around their individual centres. The harbour bus and its wake have separate gentle motion. Pause freezes movement and all details, including after switching variants. Reduced motion disables movement and shows a stationary selected vehicle; in sequence mode it shows only the S-train.

The seasonal sleigh uses matching SVG artwork and retains its date window, pause/hide controls and reduced-motion setting. Reindeer are positioned ahead of the sleigh in the direction of travel.

All drawings are bundled in the app and remain available offline with the cached pages. No image sprites, third-party model downloads, GPU renderer or new runtime dependency are used.
