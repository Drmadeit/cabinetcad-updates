// CabinetCAD 0.6.48: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.48-15083465";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AssistantPanel-BZtlCzIG.js",
 "./assets/BallparkDialog-pPpVtPnz.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CrpA49Si.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-ByHk4bJJ.js",
 "./assets/BuiltInDialog-CpVOqg5A.js",
 "./assets/CabinetParts-BVfzYoAY.js",
 "./assets/CadImport-DLXH1lD4.js",
 "./assets/CarveDialog-BRc4C2Ex.js",
 "./assets/CheatSheet-DedXZFjr.js",
 "./assets/CncPanel-Dj3rvbTW.js",
 "./assets/CommandBox-BLyffmZP.js",
 "./assets/CommunityPanel-JqjJr9br.js",
 "./assets/CutListView-7pYXdlrn.js",
 "./assets/CutViewer-CGacYf4p.js",
 "./assets/DrawingSet-CB83epBa.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-B-Zbilxo.js",
 "./assets/FeatureMenu-Bt5sJRHU.js",
 "./assets/FitDialog-BBxWk4bc.js",
 "./assets/FixtureCard-CcSiyWo8.js",
 "./assets/FridgePanelDialog-CVvSMBqh.js",
 "./assets/HardwarePicker-BaOzO5ZE.js",
 "./assets/HardwarePicker-BkaR6pG4.css",
 "./assets/HoodPage-DZrQhe9R.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DmEjH-ce.js",
 "./assets/InteriorEditor-BPfLmjnV.js",
 "./assets/JobDetailsBox-BI0xpM8c.js",
 "./assets/LabelSheets-D65AHfBi.js",
 "./assets/MachineSetup-C73iOOX9.js",
 "./assets/MatchOverlay-BPS3QmY5.js",
 "./assets/MaterialSwap-e4tDlm2D.js",
 "./assets/MeasureRoom-HHjdl4oz.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-B74l4Lhl.js",
 "./assets/NotComplete-Lzz5zqTV.js",
 "./assets/OrbitControls-CchZAuNP.js",
 "./assets/OrdersView-BHGVOCzW.js",
 "./assets/PartPicture-DQXGLyhv.js",
 "./assets/PatternDialog-DaJNq9fX.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DyxQq_xR.js",
 "./assets/PurchasePanel-BXHhjU80.js",
 "./assets/QuoteDialog-DRoz-iv0.js",
 "./assets/ReportDialog-Bm671lgp.js",
 "./assets/RevisionsPanel-EGa4O-Vd.js",
 "./assets/Room3D-Ce7yOp0e.js",
 "./assets/RoomPanel-BoTWt7Tv.js",
 "./assets/RunSheets-D0bQHOkX.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DvF9Akpb.js",
 "./assets/SetUpCnc-D4yrUHdE.js",
 "./assets/ShapeCard-CR1Mw91P.js",
 "./assets/ShapeMark-BbO97NQb.js",
 "./assets/ShopDrawingsDialog-D4i4wx0U.js",
 "./assets/ShopFloor--fDOP0dE.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-a5tJyjWE.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CRuwlw4h.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-WfJ5sY0a.js",
 "./assets/Tablet-DzT4ePAB.js",
 "./assets/TallDoorsDialog-CvjfAmMJ.js",
 "./assets/WallEditor-BQWurMAE.js",
 "./assets/WeekView-B06eBvEJ.js",
 "./assets/WhatYouMake-BPn3BVWW.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/assistant-BJGT-X3R.js",
 "./assets/bad-spots-BuB_yVrp.js",
 "./assets/brep-D6UWxN9v.js",
 "./assets/build-sheet-DO1L41bx.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-C73lyOXh.js",
 "./assets/change-order-CYqNyWod.js",
 "./assets/changelog-Bg-mTPnC.js",
 "./assets/commands-BaE0pfW1.js",
 "./assets/commands-YRFwLWmq.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-BDcpXPB6.js",
 "./assets/design-aJHAkqs5.js",
 "./assets/detail-DTOpjk8b.js",
 "./assets/dist-js-C09UKVzB.js",
 "./assets/dist-js-CCfZGeVQ.js",
 "./assets/engine-woC9jpso.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BdRsEW33.js",
 "./assets/gaps-DRzeKJHU.js",
 "./assets/hoodParts-C81i8W_e.js",
 "./assets/index-BPOfHuT6.js",
 "./assets/index-D7Wq8TO4.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-bzXtQTGP.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/make-room-Bp95-6Ln.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Dzbfslza.js",
 "./assets/model-B8kvynvo.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nesting-tp4Vhu9i.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CLVNcsK8.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/partOutlines-Bm9-RTZI.js",
 "./assets/parts-DVHci1Jv.js",
 "./assets/pattern-nlpd3Bgl.js",
 "./assets/photos-B8B8UL5k.js",
 "./assets/pick-DMGUF-4K.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/priceBookStore-DjNipoCw.js",
 "./assets/quote-Bqm0ODNh.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-DdErX8LM.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DWdzRD9h.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-BNXxIBP-.css",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-BdLq5IAq.js",
 "./assets/shopViews-DcooUXCl.js",
 "./assets/shopViews.worker-Bx2PAiDs.js",
 "./assets/site-B0cOILG2.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/takeoff-npWfmKQj.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/track-D9REZvu-.js",
 "./assets/useQuotePages-BWEYMpt1.js",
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
