// CabinetCAD 0.7.66: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.66-3e8593d1";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-poeWtQO1.js",
 "./assets/AccessoryPicker-Cw2hW1XY.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BD71M6X0.js",
 "./assets/ArrangeTools-dL-uaRjt.js",
 "./assets/AssistantPanel-B35kv0Fn.js",
 "./assets/BackupPlace-CTKsJ3il.js",
 "./assets/BallparkDialog-BxusInOM.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DX_AC0Ch.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CJtB3tzm.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-H9g4O5AL.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-D-fXTjXs.js",
 "./assets/CabinetDrawing-LPC-9b8z.js",
 "./assets/CabinetParts-DBJOJHVh.js",
 "./assets/CadImport-Baylevba.js",
 "./assets/CarveDialog-DmOqjh6R.js",
 "./assets/CheatSheet-CQOtZdje.js",
 "./assets/CncPanel-SYHKganC.js",
 "./assets/CncQuoteDialog-sWH7ozBo.js",
 "./assets/CommandBox-C_uQB-yB.js",
 "./assets/CommunityPanel-NTS_erhR.js",
 "./assets/CutListView-CO6_TSSM.js",
 "./assets/CutViewer-Cwn64eOI.js",
 "./assets/DrawerBoxPage-BcCBsOdq.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-_Oey_qag.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DYnxRQYB.js",
 "./assets/FeatureMenu-C4ueIMPB.js",
 "./assets/FitDialog-BUc5IXhx.js",
 "./assets/FixtureCard-CcCuzDfk.js",
 "./assets/FridgePanelDialog-B_8xhE3j.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DT9fjM8X.js",
 "./assets/HoodPage-CaTvngu6.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-Dbx63aJO.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-Y1EwrXmV.js",
 "./assets/InteriorEditor-C0YLuJEB.js",
 "./assets/JobDetailsBox-D8OE55l1.js",
 "./assets/LabelSheets-CT8ehZB9.js",
 "./assets/MachineSetup-Dl_O3bFf.js",
 "./assets/MatchOverlay-BNbwtbmw.js",
 "./assets/MaterialSwap-B8vhkUPX.js",
 "./assets/MeasureRoom-CLJcbEgx.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-CDDVW_rT.js",
 "./assets/MoneyViews-TFuxkTqG.js",
 "./assets/NotComplete-CrVjyMjJ.js",
 "./assets/OrdersView-CrH4bYbP.js",
 "./assets/PartPicture-ZZcJQmar.js",
 "./assets/PatternDialog-Ug324vDj.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Db4sGm6b.js",
 "./assets/PurchasePanel-Dm9XfHEp.js",
 "./assets/QuoteDialog-C0gbvaZ7.js",
 "./assets/ReportDialog-D5r97Blg.js",
 "./assets/RevisionsPanel-BpnYVC7i.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-ByNABrgA.js",
 "./assets/RoomPanel-BNCWX0ra.js",
 "./assets/RoomPlan-CtTi99mk.js",
 "./assets/RunSheets-COXy-9hh.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DIYZYF_1.js",
 "./assets/SetUpCnc-D3sg__nL.js",
 "./assets/ShapeCard-wUOLkOaZ.js",
 "./assets/ShapeMark-Dbvu7Fci.js",
 "./assets/ShopDrawingsDialog-PsoeY7R6.js",
 "./assets/ShopFloor-BQLO7eI7.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-Dp4ys1PI.js",
 "./assets/SignOffDialog-C6DC-MW9.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BDnh1GcN.js",
 "./assets/TallDoorsDialog-DDPXDZZB.js",
 "./assets/WallEditor-BTPVBvmb.js",
 "./assets/WallElevation-Dmw1rnxo.js",
 "./assets/WeekView-C-58eF-L.js",
 "./assets/WhatYouMake-Dogga0LG.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DGUFxq52.js",
 "./assets/backupRun-ZBg9_-U6.js",
 "./assets/bad-spots-ssHj0_Cq.js",
 "./assets/brep-CDtU7vXa.js",
 "./assets/build-sheet-CKBBmtfP.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-n3-vI45m.js",
 "./assets/change-order-BxLXxkwJ.js",
 "./assets/changelog-DJRqM-gQ.js",
 "./assets/cnc-C_q2bzJ8.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/commands-X1krba1Q.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-CLXvGbRI.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DW5msqnH.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-h3WuNgz1.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CxqEKfKl.js",
 "./assets/hood-builder-CTJiK-NB.js",
 "./assets/hoodParts-CL5dHWne.js",
 "./assets/index-2XWkhSPT.js",
 "./assets/index-CM71nFvu.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DwkP0uA_.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-DWgzRmPm.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CFBFgMFr.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-Bxt6p1QV.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-BYkMLCHJ.js",
 "./assets/pattern-B4siTfGj.js",
 "./assets/photos-D3iryZzw.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-f6EG5ztt.js",
 "./assets/plugins-DI99oAyT.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-QE8rutez.js",
 "./assets/price-book-DkbjyWEr.js",
 "./assets/priceBookStore-CBNK39Gk.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CYY2hpUE.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-C49qPZTl.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-Ch3TD4Mm.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-B0zdIhbc.js",
 "./assets/sketchExport-B-p1K_3K.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-_PGIkBwc.js",
 "./assets/syncRun-Be6401zr.js",
 "./assets/syncStatus-2b2DmsXk.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-ZQTAcxYk.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CFtOf4a8.js",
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
