// CabinetCAD 0.6.44: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.44-03453a80";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AssistantPanel-BECe0QIC.js",
 "./assets/BallparkDialog-BZP7DCId.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DtkpbG7_.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DzO8tIIW.js",
 "./assets/BuiltInDialog-FI1INKnq.js",
 "./assets/CabinetParts-DtPhmdB4.js",
 "./assets/CadImport-CqYGyuCw.js",
 "./assets/CarveDialog-B1NZk9RQ.js",
 "./assets/CheatSheet-BnfheHuN.js",
 "./assets/CncPanel-CR5DldT5.js",
 "./assets/CommandBox-nuiIbTKz.js",
 "./assets/CommunityPanel-DXMNotTJ.js",
 "./assets/CutListView-DfI47ZlT.js",
 "./assets/CutViewer-CYk_2GzS.js",
 "./assets/DrawingSet-B55o_T5j.js",
 "./assets/EmptyNext-BFIP7zjr.js",
 "./assets/ExplodedPicture-BSPUY4qU.js",
 "./assets/FeatureMenu-DbxK6pDt.js",
 "./assets/FitDialog-DU6YQfW4.js",
 "./assets/FixtureCard-B1xiFKUF.js",
 "./assets/FridgePanelDialog-B4zhXWi8.js",
 "./assets/HoodPage-DSPMKkwb.js",
 "./assets/InstallPacket-CVTgx_0p.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-Hki3UnYN.js",
 "./assets/JobDetailsBox-BoGDeSKH.js",
 "./assets/MachineSetup-BAaOVdnj.js",
 "./assets/MatchOverlay-CgntnmiQ.js",
 "./assets/MaterialSwap-DkEIrZBd.js",
 "./assets/MeasureRoom-DAf5gTv6.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-BLNziDSW.js",
 "./assets/NotComplete-BGBgf2ey.js",
 "./assets/OrbitControls-CchZAuNP.js",
 "./assets/OrdersView-BRaCMb6U.js",
 "./assets/PartPicture-sV7P1RCl.js",
 "./assets/PatternDialog-Bblg4SG9.js",
 "./assets/Photos-5eIfwx-p.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-Bw6sk28I.js",
 "./assets/QuoteDialog-Cd697TnK.js",
 "./assets/ReportDialog-BcNY7KIO.js",
 "./assets/RevisionsPanel-BuZnS1wN.js",
 "./assets/Room3D-5p65Awfk.js",
 "./assets/RoomPanel-DFM5SJlP.js",
 "./assets/RunSheets-CUGTNiWs.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DECR9jif.js",
 "./assets/SawSheets-W89pKrEa.js",
 "./assets/SetUpCnc-D7pzvRZ7.js",
 "./assets/ShapeCard-SA2r3h7r.js",
 "./assets/ShapeMark-5XLVDndR.js",
 "./assets/ShopDrawingsDialog-D0oVstRc.js",
 "./assets/ShopFloor-BG12Quo8.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-CUDEydXA.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-o9LyPfgb.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-BLNqrJYL.js",
 "./assets/Tablet-kYreIQjZ.js",
 "./assets/TallDoorsDialog-Czkriu1w.js",
 "./assets/WallEditor-CLaO1oG7.js",
 "./assets/WeekView-Dz0jgK3w.js",
 "./assets/WhatYouMake-BHK2AgwI.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/assistant-BYv-krXl.js",
 "./assets/bad-spots-CHLc_zup.js",
 "./assets/brep-Dag3SH2L.js",
 "./assets/build-sheet-LsvZIe-r.js",
 "./assets/cadWorker-Bg4YZN7K.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-gijK7YsH.js",
 "./assets/change-order-CZN9bB_e.js",
 "./assets/changelog-1l8wUSHm.js",
 "./assets/commands-BgmKPRSz.js",
 "./assets/commands-C6A0d5Cp.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-BDcpXPB6.js",
 "./assets/design-BkNVwGsU.js",
 "./assets/detail-C2c6sh0n.js",
 "./assets/dist-js-BVQxq0d2.js",
 "./assets/dist-js-DaJVzQx5.js",
 "./assets/ends-BrA-SlIq.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BdRsEW33.js",
 "./assets/gaps-Bs3Ko1jZ.js",
 "./assets/hoodParts-B2PMJdsd.js",
 "./assets/index-C5dAscW0.js",
 "./assets/index-CXBQPrw1.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/make-room-DeOxlRu6.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DvD9mtDZ.js",
 "./assets/model-C4oYaWUG.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nesting-tp4Vhu9i.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-Dgd99X_P.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-BMHO4jBX.js",
 "./assets/partOutlines-Bm9-RTZI.js",
 "./assets/parts-CKhrl41W.js",
 "./assets/pattern-D_UEkBqf.js",
 "./assets/photos-COxWPaXo.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/priceBookStore-CpNErigY.js",
 "./assets/quote-BcMNxOaO.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-C_EJ9Kc4.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DWdzRD9h.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-BNXxIBP-.css",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-1qXmj21k.js",
 "./assets/shopViews-CR-DCh7u.js",
 "./assets/shopViews.worker-Bx2PAiDs.js",
 "./assets/site-CGxjRXus.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/takeoff-Dh19_aen.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/track-D9REZvu-.js",
 "./assets/useQuotePages-DAg3Qj7T.js",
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
