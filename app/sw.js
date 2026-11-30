// CabinetCAD 0.6.54: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.54-2888b257";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AssistantPanel-BV6rVcAe.js",
 "./assets/BallparkDialog-BoOU13Kz.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BGr9MXtf.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-YFX3vz1k.js",
 "./assets/BuiltInDialog-CCJAtcki.js",
 "./assets/CabinetParts-HGS0Nt8r.js",
 "./assets/CadImport-wbUlMCv_.js",
 "./assets/CarveDialog-VMGn3Lql.js",
 "./assets/CheatSheet-BwwTCv7R.js",
 "./assets/CncPanel-D7mO_lQH.js",
 "./assets/CommandBox-DIpMrf3E.js",
 "./assets/CommunityPanel-sMhTGHlu.js",
 "./assets/CutListView-BS81skDq.js",
 "./assets/CutViewer-DTa7FCuy.js",
 "./assets/DrawingSet-8_vs0GoY.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CXEBFXcm.js",
 "./assets/FeatureMenu-D-JcTCYd.js",
 "./assets/FitDialog-DjevdZxL.js",
 "./assets/FixtureCard-X5KYg18U.js",
 "./assets/FridgePanelDialog-DXYkbDS3.js",
 "./assets/HardwarePicker-B_0gt5ES.js",
 "./assets/HardwarePicker-BkaR6pG4.css",
 "./assets/HoodPage-CshvMYSq.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-_n7FUnfF.js",
 "./assets/InteriorEditor-CbHoPLFp.js",
 "./assets/JobDetailsBox-syaSD9BR.js",
 "./assets/LabelSheets-C9wAkXy-.js",
 "./assets/MachineSetup-5dgq57cD.js",
 "./assets/MatchOverlay-HFit1r1r.js",
 "./assets/MaterialSwap-DleYcwDr.js",
 "./assets/MeasureRoom-DyeDwOb3.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-DrNmrKce.js",
 "./assets/NotComplete-fvPTC3c6.js",
 "./assets/OrbitControls-CchZAuNP.js",
 "./assets/OrdersView-BgsFmc4p.js",
 "./assets/PartPicture-D-82MaWS.js",
 "./assets/PatternDialog-BDJLZxkE.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Ceg3m0Gf.js",
 "./assets/PurchasePanel-F12HIGvw.js",
 "./assets/QuoteDialog-CHBoCTc_.js",
 "./assets/ReportDialog-Dk7XfBXW.js",
 "./assets/RevisionsPanel-yiw3VGTD.js",
 "./assets/Room3D-DgzUsXNE.js",
 "./assets/RoomPanel-BbPSLKYV.js",
 "./assets/RunSheets-Cp3pxbcD.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-i7etic8a.js",
 "./assets/SetUpCnc-CJMiAl1A.js",
 "./assets/ShapeCard-Ba2OphZ_.js",
 "./assets/ShapeMark-BNol7AeU.js",
 "./assets/ShopDrawingsDialog-qfQCRygz.js",
 "./assets/ShopFloor-DqGmtSAC.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-CYNX2OgW.js",
 "./assets/SignOffDialog-C5pqlEMm.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-WfJ5sY0a.js",
 "./assets/Tablet-BmIDMGG4.js",
 "./assets/TallDoorsDialog-BmtgRS8L.js",
 "./assets/WallEditor-A-NpJocr.js",
 "./assets/WeekView-B7UKUXBW.js",
 "./assets/WhatYouMake-Bo_HYs39.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/assistant-TrcJQUUY.js",
 "./assets/bad-spots-CE5tGE11.js",
 "./assets/book-Be3d2iZv.js",
 "./assets/brep-n4seD7dU.js",
 "./assets/build-sheet-Cn4yn80Y.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-DS7ufjZl.js",
 "./assets/change-order-DEFWvIUu.js",
 "./assets/changelog-Sp1WujK4.js",
 "./assets/commands-M3Kd0ruK.js",
 "./assets/commands-YRFwLWmq.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-BDcpXPB6.js",
 "./assets/design-CZN2dlzm.js",
 "./assets/detail-DTOpjk8b.js",
 "./assets/dist-js-DZekNbsw.js",
 "./assets/dist-js-P1KExx-y.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DUjY2N3I.js",
 "./assets/engine-woC9jpso.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BdRsEW33.js",
 "./assets/gaps-DRzeKJHU.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hoodParts-qjmrS1Wo.js",
 "./assets/index-B4ixh771.js",
 "./assets/index-BrhoeqCv.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DaICbQsD.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/make-room-Bp95-6Ln.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Dzbfslza.js",
 "./assets/model-CskfWlRV.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nesting-tp4Vhu9i.js",
 "./assets/node.browser-B_3-cLcV.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/partOutlines-Bm9-RTZI.js",
 "./assets/parts-CBP0z0sg.js",
 "./assets/pattern--eelDtIK.js",
 "./assets/photos-B8B8UL5k.js",
 "./assets/pick-DMGUF-4K.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-B0p8KfTi.js",
 "./assets/price-book-CcTgnmK8.js",
 "./assets/priceBookStore-CxPskeUd.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/quote-CpRMEYgI.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-DdErX8LM.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DWdzRD9h.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-Bp6CzP0P.js",
 "./assets/shopViews-Lu_fWHr_.js",
 "./assets/shopViews.worker-BKEVs1Af.js",
 "./assets/site-B0cOILG2.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/takeoff-gEFKdnoT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-D1fYjd4p.js",
 "./assets/zip-umSeyBiq.js",
 "./icons/icon-256.png",
 "./icons/icon-512.png",
 "./index.html",
 "./licenses/lucide-react.txt",
 "./licenses/manifold-3d.txt",
 "./manifest.webmanifest"
];
const PICTURE_FILES = [
 "./wood/CREDITS.md",
 "./wood/ash_veneer.jpg",
 "./wood/black_walnut_veneer_01.jpg",
 "./wood/cherry_veneer.jpg",
 "./wood/dark_wood.jpg",
 "./wood/oak_veneer_05.jpg",
 "./wood/teak_veneer.jpg",
 "./wood/white_maple_veneer.jpg",
 "./wood/white_oak_veneer.jpg"
];
const ALWAYS_ASK = ["version.json"];

// The pictures: only the ones not kept yet, each on its own, so one that fails doesn't stop the rest.
// Never waited on: the app works offline as soon as FILES are in, wood or not.
function fillPictures() {
  return caches.open(PICTURES).then((c) =>
    Promise.all(PICTURE_FILES.map((f) => c.match(f).then((hit) => hit || c.add(f).catch(() => {})))),
  ).catch(() => {});
}

self.addEventListener("install", (event) => {
  // Keep every file first, then take charge (2026-11-29: an iPhone stuck on a broken kept copy could
  // never reach the button that let a new version in). Taking charge never reloads a page: what's
  // open keeps running, and the next time the app opens it's the new version.
  event.waitUntil(caches.open(STORE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
  fillPictures();
});

self.addEventListener("activate", (event) => {
  // Older versions' files go once this one is in charge (never the pictures, never anyone else's).
  // Not while another tab or window is open: it's still running the old version, and the engine it
  // loads when it first needs it would be gone from under it mid-work. They go next time.
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true })
      .then((open) => (open.length > 1 ? [] : caches.keys()))
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("cabinetcad-") && k !== STORE && k !== PICTURES).map((k) => caches.delete(k))))
      .then(() => caches.open(PICTURES))
      .then((c) => c.keys().then((reqs) => Promise.all(reqs.filter((r) => !PICTURE_FILES.some((f) => new URL(f, self.location).href === r.url)).map((r) => c.delete(r)))))
      .catch(() => {})
      .then(() => self.clients.claim()),
  );
  fillPictures();
});

self.addEventListener("message", (event) => {
  if (event.data === "cabinetcad:update-now") self.skipWaiting();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (ALWAYS_ASK.some((a) => url.pathname.endsWith("/" + a))) return;
  // The page itself (any ?v=... after it): the kept copy, so it opens with no signal.
  if (req.mode === "navigate") {
    event.respondWith(caches.open(STORE).then((c) => c.match("./", { ignoreSearch: true }).then((hit) => hit || fetch(req))));
    return;
  }
  // Anything else from this site: the kept copy, else the network (keeping what came, for next time).
  const picture = PICTURE_FILES.some((f) => new URL(f, self.location).pathname === url.pathname);
  event.respondWith(
    caches.open(picture ? PICTURES : STORE).then((c) =>
      c.match(req, { ignoreSearch: true })
        // A tab still on the older version asks for that version's files, kept in its store.
        .then((hit) => hit || caches.match(req, { ignoreSearch: true }))
        .then(
          (hit) =>
            hit ||
            fetch(req).then((res) => {
              if (res.ok && res.type === "basic") c.put(req, res.clone()).catch(() => {});
              return res;
            }),
        ),
    ),
  );
});
