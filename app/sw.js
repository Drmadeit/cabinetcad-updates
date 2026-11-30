// CabinetCAD 0.6.45: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.45-3a45b01b";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AssistantPanel--mG51mi-.js",
 "./assets/BallparkDialog-BIiAdnxI.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BhVQm8sE.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-V3ney0w8.js",
 "./assets/BuiltInDialog-t1B4V-Di.js",
 "./assets/CabinetParts-DxNa7WBp.js",
 "./assets/CadImport-BKWBWx0x.js",
 "./assets/CarveDialog-Dao0Iy2p.js",
 "./assets/CheatSheet-CmEJyXTp.js",
 "./assets/CncPanel-DKYhASmx.js",
 "./assets/CommandBox-UKXC9RnC.js",
 "./assets/CommunityPanel-DgQWSW9S.js",
 "./assets/CutListView-Bgqf3JH0.js",
 "./assets/CutViewer-DiTSmEyi.js",
 "./assets/DrawingSet-BiuwF_L2.js",
 "./assets/EmptyNext-CSJuH-fk.js",
 "./assets/ExplodedPicture-DbcoJ_sH.js",
 "./assets/FeatureMenu-DtGancbJ.js",
 "./assets/FitDialog-BIHOGGNF.js",
 "./assets/FixtureCard-CK1b0T0D.js",
 "./assets/FridgePanelDialog-CNLdfgMW.js",
 "./assets/HoodPage-Ms2-JPS4.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-j6ZiYgBf.js",
 "./assets/InteriorEditor-B3HNzy2S.js",
 "./assets/JobDetailsBox-CY3jD9Fv.js",
 "./assets/MachineSetup-B7c897dQ.js",
 "./assets/MatchOverlay-CFvd4_pl.js",
 "./assets/MaterialSwap-D8kmCwSe.js",
 "./assets/MeasureRoom-BgPJRoO8.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-C6Lb2kWy.js",
 "./assets/NotComplete-BE_CzTIn.js",
 "./assets/OrbitControls-CchZAuNP.js",
 "./assets/OrdersView-pUuTjBx7.js",
 "./assets/PartPicture-DJHGsKa7.js",
 "./assets/PatternDialog-BzIOO9Ra.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-swQSnGBa.js",
 "./assets/PurchasePanel-RADFbqej.js",
 "./assets/QuoteDialog-CE36fiag.js",
 "./assets/ReportDialog-BDwyInop.js",
 "./assets/RevisionsPanel-CZ8qKadp.js",
 "./assets/Room3D-BxNtpC8N.js",
 "./assets/RoomPanel-Boko2XBJ.js",
 "./assets/RunSheets-CvBLUuPF.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DUxSM-jL.js",
 "./assets/SawSheets-wESd6OZA.js",
 "./assets/SetUpCnc-zC6IdSLO.js",
 "./assets/ShapeCard-DJOC7BgB.js",
 "./assets/ShapeMark-Dflt99sl.js",
 "./assets/ShopDrawingsDialog-Bnx8fNWY.js",
 "./assets/ShopFloor-DGRXaANZ.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-Btmzws8N.js",
 "./assets/SignOffDialog-ByH84QvZ.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-WfJ5sY0a.js",
 "./assets/Tablet-yjqoA5vD.js",
 "./assets/TallDoorsDialog-DoYCwt9t.js",
 "./assets/WallEditor-DwXBdWH2.js",
 "./assets/WeekView-Ch6qxsNh.js",
 "./assets/WhatYouMake-DwLnBDZw.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/assistant-B1h-fe_p.js",
 "./assets/bad-spots-CniYRdQ4.js",
 "./assets/brep-BeOnBppN.js",
 "./assets/build-sheet-CXOldSP8.js",
 "./assets/cadWorker-Bg4YZN7K.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-DI4nHXa5.js",
 "./assets/change-order-ka2hBP3b.js",
 "./assets/changelog-CtuFZSjr.js",
 "./assets/commands-CnG4sg8I.js",
 "./assets/commands-Dn0KSO7o.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-BDcpXPB6.js",
 "./assets/design-aJHAkqs5.js",
 "./assets/detail-CYzIki4f.js",
 "./assets/dist-js-BSEfLD72.js",
 "./assets/dist-js-FGWXhCB_.js",
 "./assets/engine-woC9jpso.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BdRsEW33.js",
 "./assets/gaps-BbB1_fM4.js",
 "./assets/hoodParts-DnIJ-ZOo.js",
 "./assets/index-BtrsXKc3.js",
 "./assets/index-C-sXBD3L.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/make-room-Bp95-6Ln.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Dzbfslza.js",
 "./assets/model-ByKAkNe_.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nesting-tp4Vhu9i.js",
 "./assets/node.browser-B2SbvaQ4.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/partOutlines-Bm9-RTZI.js",
 "./assets/parts-C0qPWXVV.js",
 "./assets/pattern-nlpd3Bgl.js",
 "./assets/photos-Du42CMqF.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/priceBookStore-CMcl4dJV.js",
 "./assets/quote-B2kQFnHi.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-6BX7mZSe.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DWdzRD9h.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-BNXxIBP-.css",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-GR5IScm6.js",
 "./assets/shopViews--RCtLOjR.js",
 "./assets/shopViews.worker-Bx2PAiDs.js",
 "./assets/site-CGxjRXus.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/takeoff-npWfmKQj.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/track-D9REZvu-.js",
 "./assets/useQuotePages-ZFuSnYkh.js",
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
