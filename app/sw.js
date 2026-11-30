// CabinetCAD 0.6.52: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.52-38497387";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AssistantPanel-DLwbhIbB.js",
 "./assets/BallparkDialog-D3SSJoWg.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DmJCMSVv.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DtFk3HuJ.js",
 "./assets/BuiltInDialog-BpOhx7Fs.js",
 "./assets/CabinetParts-CLqkwIrw.js",
 "./assets/CadImport-DS86zzE8.js",
 "./assets/CarveDialog-uUm5uGmh.js",
 "./assets/CheatSheet--xNfNmu-.js",
 "./assets/CncPanel-JjTkQ4Ke.js",
 "./assets/CommandBox-B1eE7jSu.js",
 "./assets/CommunityPanel-DNc2VdsK.js",
 "./assets/CutListView-DZK_L0ov.js",
 "./assets/CutViewer-CIF2FzEt.js",
 "./assets/DrawingSet-DZTF8cuS.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CaU0KvLb.js",
 "./assets/FeatureMenu-CCdkj9R8.js",
 "./assets/FitDialog-rttaZuo8.js",
 "./assets/FixtureCard-BC1IgHsg.js",
 "./assets/FridgePanelDialog-BqUPso0y.js",
 "./assets/HardwarePicker-BkaR6pG4.css",
 "./assets/HardwarePicker-CoABj5-6.js",
 "./assets/HoodPage-BfwJ-hlG.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-L6pYbH9a.js",
 "./assets/InteriorEditor-DkbLFryX.js",
 "./assets/JobDetailsBox-Ptz4HP6D.js",
 "./assets/LabelSheets-BJ7FHpcM.js",
 "./assets/MachineSetup-C2Djzck7.js",
 "./assets/MatchOverlay-DoUl7KoT.js",
 "./assets/MaterialSwap-COulFuAN.js",
 "./assets/MeasureRoom-BNaxxfP5.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-Ck1O7rgl.js",
 "./assets/NotComplete-sDF8HWvN.js",
 "./assets/OrbitControls-CchZAuNP.js",
 "./assets/OrdersView-nCZqhmD2.js",
 "./assets/PartPicture-BmOzAXSI.js",
 "./assets/PatternDialog-BOQDqaWK.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BkPnRjdw.js",
 "./assets/PurchasePanel-B2z5yt2e.js",
 "./assets/QuoteDialog-C1Fiei1P.js",
 "./assets/ReportDialog-rWHLUlOU.js",
 "./assets/RevisionsPanel-Dd2hDNlA.js",
 "./assets/Room3D-BUAalzdM.js",
 "./assets/RoomPanel-DruaBO2l.js",
 "./assets/RunSheets-DYlCUom4.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Cnsnmd8w.js",
 "./assets/SetUpCnc-Cz2RB3Sa.js",
 "./assets/ShapeCard-CCzP_VQX.js",
 "./assets/ShapeMark-PMLKkZu0.js",
 "./assets/ShopDrawingsDialog-04S1pMiI.js",
 "./assets/ShopFloor-Ds7V684I.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-CXEb2-ji.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-D6YW-km0.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-WfJ5sY0a.js",
 "./assets/Tablet-B4ezaOub.js",
 "./assets/TallDoorsDialog-B99puJrr.js",
 "./assets/WallEditor-C7kFgdsQ.js",
 "./assets/WeekView-CUewmQtt.js",
 "./assets/WhatYouMake-Bn1olBYw.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/assistant-CfP9Ue-A.js",
 "./assets/bad-spots-CE5tGE11.js",
 "./assets/book-Be3d2iZv.js",
 "./assets/brep-sp3nwgXX.js",
 "./assets/build-sheet-CFeuo89J.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-Bau0qsZy.js",
 "./assets/change-order-BnXrpAl-.js",
 "./assets/changelog-BBakQXUM.js",
 "./assets/commands-M3Kd0ruK.js",
 "./assets/commands-YRFwLWmq.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-BDcpXPB6.js",
 "./assets/design-CZN2dlzm.js",
 "./assets/detail-DTOpjk8b.js",
 "./assets/dist-js-U0TT1S8z.js",
 "./assets/dist-js-qQfWTork.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DUjY2N3I.js",
 "./assets/engine-woC9jpso.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BdRsEW33.js",
 "./assets/gaps-DRzeKJHU.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hoodParts-B8hibU3B.js",
 "./assets/index-DtCMe2Nu.css",
 "./assets/index-V3rdauQO.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-Cc_sTSTG.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/make-room-Bp95-6Ln.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Dzbfslza.js",
 "./assets/model-BG2JLYSV.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nesting-tp4Vhu9i.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-i7hLU1hG.js",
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
 "./assets/price-book-CoQoLdda.js",
 "./assets/priceBookStore-CxPskeUd.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/quote-CtdzYwXw.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-DdErX8LM.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DWdzRD9h.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-Cle40OHi.js",
 "./assets/shopViews-C1o04cPu.js",
 "./assets/shopViews.worker-BKEVs1Af.js",
 "./assets/site-B0cOILG2.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/takeoff-gEFKdnoT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DjbQ8M7g.js",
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
