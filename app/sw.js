// CabinetCAD 0.7.151: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.151-3a87de12";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-EABXYVs4.js",
 "./assets/AccessoryPicker-CH0OPWAD.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BNQZgm-M.js",
 "./assets/ArrangeTools-C34OeMWf.js",
 "./assets/AssistantPanel-Dy-ZF42M.js",
 "./assets/BackupPlace-Chx_yKGA.js",
 "./assets/BallparkDialog-B7tfnLtL.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DDoYlTuw.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-j6vwqoFO.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-DWetHLXL.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CmVlqI4j.js",
 "./assets/CabinetDrawing-BVrjPwpO.js",
 "./assets/CabinetParts-C80VqqKa.js",
 "./assets/CadImport-DVZtYPx9.js",
 "./assets/CarveDialog-BkQ8aZhh.js",
 "./assets/CheatSheet-cVRqWlav.js",
 "./assets/CncPanel-NxsrcB6D.js",
 "./assets/CncQuoteDialog-DRWZ8yDU.js",
 "./assets/CncZonePage-8gH4HWOO.css",
 "./assets/CncZonePage-CXZ9GEej.js",
 "./assets/CommandBox-CgwPg4eI.js",
 "./assets/CommunityPanel-YAVxCtz4.js",
 "./assets/CutListView-BX7DqqwC.js",
 "./assets/CutViewer-CYKNdcuk.js",
 "./assets/DrawerBoxPage-BVz8zvhh.js",
 "./assets/DrawingSet-ThA7j7lB.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-D0XbLIF1.js",
 "./assets/FeatureMenu-DH6yGfZJ.js",
 "./assets/FitDialog-DSGyNT6H.js",
 "./assets/FixtureCard-De6cOadi.js",
 "./assets/FridgePanelDialog-rgOZdAM8.js",
 "./assets/HardwarePicker-BFqnsR3v.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CTuiSRsy.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-CLYwc5MM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-udHlEkfI.js",
 "./assets/JobDetailsBox-CMsa1IIv.js",
 "./assets/LabelSheets-BmOc982Q.js",
 "./assets/MachineSetup-CCbk1v1S.js",
 "./assets/MatchOverlay-BFz86XHm.js",
 "./assets/MaterialSwap-BlDFKC7X.js",
 "./assets/MeasureRoom-D6js4uZi.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-CNnp10-O.js",
 "./assets/MoneyViews-QgLyH7hQ.js",
 "./assets/NotComplete-3W7ZCcNe.js",
 "./assets/OrdersView-Cx5kakRl.js",
 "./assets/PartPicture-D2NBwo8g.js",
 "./assets/PatternDialog-BmUDjazU.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DhtDSOL2.js",
 "./assets/PurchasePanel-wE0yiQ5e.js",
 "./assets/QuoteDialog-B_kirSEB.js",
 "./assets/ReportDialog-DTCEcUTn.js",
 "./assets/RevisionsPanel-BbIQ2buW.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-qap8Rpmu.js",
 "./assets/RoomPanel-DbK4nMdp.js",
 "./assets/RoomPlan-CVFHJMkV.js",
 "./assets/RunSheets-C3oY8-7R.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BkcvJEH0.js",
 "./assets/SetUpCnc-Bd-hJOEo.js",
 "./assets/ShapeCard-Bs6h4lUl.js",
 "./assets/ShapeMark-DWanttv2.js",
 "./assets/ShopDrawingsDialog-BoHTDaMs.js",
 "./assets/ShopFloor-Dhv5kNRv.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-C67FiGTq.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CKda0HYL.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-Be0gMRYV.js",
 "./assets/TallDoorsDialog-7s70W0JF.js",
 "./assets/WallEditor-Cz5xv9K5.js",
 "./assets/WallElevation-CenC4459.js",
 "./assets/WeekView-C89TmPgh.js",
 "./assets/WhatYouMake-CmzF0qQ3.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-Dv_LVacy.js",
 "./assets/backupRun-YCe9OJXh.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-Bg9Q7dSQ.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CJfe3b4O.js",
 "./assets/change-order-C9JUDo6K.js",
 "./assets/changelog-D6W1zt5c.js",
 "./assets/cnc-cN7I6jPD.js",
 "./assets/commands-C3T0Ccie.js",
 "./assets/commands-Du3UU5by.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-B_pZxELa.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BLS72gCk.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-CZdwtYBQ.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CtWSZdIX.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-BTd1T5-V.js",
 "./assets/index-B6u7tEVz.js",
 "./assets/index-DuojASmL.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BSdYsA9c.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-nE0N-dIL.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-B1SFZH1b.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CXtz7KYI.js",
 "./assets/outlinesOut-BxnSTaJg.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-BU2WJqLu.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-C8MmmGj5.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-kaoOLIRG.js",
 "./assets/plugins-BX0scpis.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DDlnccj-.js",
 "./assets/price-book-DhJ5Af_G.js",
 "./assets/priceBookStore-BJsg7TkV.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-k-jwj81i.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-CDh48Sk-.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-BGEt2TV6.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-CocKsvxJ.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-CW5HrE0H.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive--Lk5ACIq.js",
 "./assets/syncRun-96G8iQGv.js",
 "./assets/syncStatus-DJ8WA4Zv.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DmL6iQP8.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DEr2-SZ_.js",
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
