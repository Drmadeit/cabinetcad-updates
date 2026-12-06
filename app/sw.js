// CabinetCAD 0.7.39: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.39-1a558902";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CmpXXS6-.js",
 "./assets/AccessoryPicker-BRN36afu.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-vP2nk1J3.js",
 "./assets/ArrangeTools-CYBp6PyX.js",
 "./assets/AssistantPanel-kKlpO3z_.js",
 "./assets/BackupPlace-DYgZYWQ5.js",
 "./assets/BallparkDialog-Y92uAAQO.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Ca3GK7T2.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DJHt13HN.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-DqdTjMXi.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-B1WkOMtE.js",
 "./assets/CabinetDrawing-Buh8ZpvA.js",
 "./assets/CabinetParts-DIDebBGd.js",
 "./assets/CadImport-DFqVNciM.js",
 "./assets/CarveDialog-D-_-ql1c.js",
 "./assets/CheatSheet-D4GdFYGR.js",
 "./assets/CncPanel-DwFlNt0l.js",
 "./assets/CncQuoteDialog-QMNaOXXv.js",
 "./assets/CommandBox-C00O26B3.js",
 "./assets/CommunityPanel-CmkLdJSr.js",
 "./assets/CutListView-CUa6C1Mq.js",
 "./assets/CutViewer-DuJZc_SW.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-DcX3AhLb.js",
 "./assets/DrawingSet-DuQkCYrY.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-D1NZykpO.js",
 "./assets/FeatureMenu-DSv91Dal.js",
 "./assets/FitDialog-DP3GNC4C.js",
 "./assets/FixtureCard-XU9vnpOC.js",
 "./assets/FridgePanelDialog-BGRnCjAt.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CGz9DndC.js",
 "./assets/HoodPage-CRCAufDp.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-B1fWU3U_.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-TyvcUvn4.js",
 "./assets/JobDetailsBox-xYJbUoWC.js",
 "./assets/LabelSheets-C-ZHPkeO.js",
 "./assets/MachineSetup-BegxLFb5.js",
 "./assets/MatchOverlay-BzPAK12M.js",
 "./assets/MaterialSwap-CGWqy0p9.js",
 "./assets/MeasureRoom-Bcoy9Ajz.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BGM9bZjH.js",
 "./assets/MoneyViews-kZzi5vZ9.js",
 "./assets/NotComplete-CIfNj4KJ.js",
 "./assets/OrdersView-D2RASSna.js",
 "./assets/PartPicture-CHO3KQDY.js",
 "./assets/PatternDialog-Cvk7A75l.js",
 "./assets/Photos-B52XNQ54.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-dbEWxrug.js",
 "./assets/QuoteDialog-BcxEgyt4.js",
 "./assets/ReportDialog-B1oh7d6Q.js",
 "./assets/RevisionsPanel-CjaOY39C.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-XIvof8GZ.js",
 "./assets/RoomPanel-CZ4Slh8n.js",
 "./assets/RoomPlan-0UaepzU8.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-s8nUAuVF.js",
 "./assets/SawPlanView-P5lLWBE5.js",
 "./assets/SetUpCnc-Cb5-96Uy.js",
 "./assets/ShapeCard-BndL-3hf.js",
 "./assets/ShapeMark-usv6fonP.js",
 "./assets/ShopDrawingsDialog-BEK0yR8Z.js",
 "./assets/ShopFloor-Dx5uAPN3.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-bUeT9KdC.js",
 "./assets/SignOffDialog-BH9pmEeb.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BxiXYFrI.js",
 "./assets/TallDoorsDialog-CPX281kN.js",
 "./assets/WallEditor-DbqCs9t-.js",
 "./assets/WallElevation-CJG1HQWc.js",
 "./assets/WeekView-bQuVQp8M.js",
 "./assets/WhatYouMake-BR-KHkaP.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DWxj3GGQ.js",
 "./assets/backupRun-C-W82HM7.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-Bx9wAb-b.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-DRY3QdgL.js",
 "./assets/change-order-CFEj7GCq.js",
 "./assets/changelog-DUawVM1M.js",
 "./assets/cnc-fmKqjAmr.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/commands-D6c57faM.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-CTQPEOgU.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DW5msqnH.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DKJJFxeE.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BYWHYr5B.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-BZkS-gYR.js",
 "./assets/index-CnsU26oS.css",
 "./assets/index-HoG6Kdqi.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-Dq48ePu5.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-D-HkweTo.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-BLCDf5sX.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-BQ0B6ZsB.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-L6o-Dyq1.js",
 "./assets/pattern-C9Gj9oNG.js",
 "./assets/photos-D3iryZzw.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-f6EG5ztt.js",
 "./assets/plugins-B9-OcctM.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CexL2rn2.js",
 "./assets/price-book-BGq4Ll40.js",
 "./assets/priceBookStore-C4StU2ZV.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CJ1wXh4h.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-ld4X1VXE.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-xz3S1RZ3.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-DaRU3lxc.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DQNgSZaL.js",
 "./assets/syncRun-DgLwaD_z.js",
 "./assets/syncStatus-Bbw7MKG7.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-Bicr_oyd.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Bx27hU3m.js",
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
