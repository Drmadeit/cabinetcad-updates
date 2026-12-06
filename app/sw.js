// CabinetCAD 0.7.31: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.31-786c812e";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-YBQ56jt5.js",
 "./assets/AccessoryPicker-Ba2MH39u.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-Dk12vDhD.js",
 "./assets/ArrangeTools-Qz_h1jYo.js",
 "./assets/AssistantPanel-Cd6FysdB.js",
 "./assets/BackupPlace-BLIkdmD7.js",
 "./assets/BallparkDialog-BvQ2Dz7o.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DJYdJqnz.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CgaCvb-E.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-DKgClMYl.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-l6WH_zNG.js",
 "./assets/CabinetDrawing-Da_U8hut.js",
 "./assets/CabinetParts-CoXaXywd.js",
 "./assets/CadImport-B_Hz7LGo.js",
 "./assets/CarveDialog-D2G25gx-.js",
 "./assets/CheatSheet-CYzshnc9.js",
 "./assets/CncPanel-5mWiiOwp.js",
 "./assets/CncQuoteDialog-BOg2KPUV.js",
 "./assets/CommandBox-BCM0BCOl.js",
 "./assets/CommunityPanel-Dr4TH5y1.js",
 "./assets/CutListView-DPuD-qGd.js",
 "./assets/CutViewer-BsqeayM3.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-DlWpu4br.js",
 "./assets/DrawingSet-DuSP0-nh.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CgEYBKTc.js",
 "./assets/FeatureMenu-DFn99jOY.js",
 "./assets/FitDialog-CWGKfbj_.js",
 "./assets/FixtureCard-BhkaBMl_.js",
 "./assets/FridgePanelDialog-HN-iw6ha.js",
 "./assets/HardwarePicker-B9J0Z6yh.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-q87kahr0.js",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-CuOoKQej.js",
 "./assets/InteriorEditor-BA2zp96w.js",
 "./assets/JobDetailsBox-DBxBu5I3.js",
 "./assets/LabelSheets-oRjq3WVd.js",
 "./assets/MachineSetup-DBuSdSd-.js",
 "./assets/MatchOverlay-Bo9Xg46M.js",
 "./assets/MaterialSwap-nD3xz2VR.js",
 "./assets/MeasureRoom-Braz6v_-.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BWNzl0Hs.js",
 "./assets/MoneyViews--jxrjjoS.js",
 "./assets/NotComplete-C1cLN05S.js",
 "./assets/OrdersView-BOQ1EYKx.js",
 "./assets/PartPicture-DA2yLW67.js",
 "./assets/PatternDialog-Bd9v4JCI.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-ClLu9KzF.js",
 "./assets/PurchasePanel-BYf9YnHC.js",
 "./assets/QuoteDialog-D_GdsDzC.js",
 "./assets/ReportDialog-Dre8MOsJ.js",
 "./assets/RevisionsPanel-DzZgRq62.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-_Pw9wcGo.js",
 "./assets/RoomPanel-DAnpV8wZ.js",
 "./assets/RoomPlan-Dn4SuyDr.js",
 "./assets/RunSheets-DFy5TaVO.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-k_1GEVOt.js",
 "./assets/SetUpCnc-FCOOMjBi.js",
 "./assets/ShapeCard-B4eccx4O.js",
 "./assets/ShapeMark-DODset6X.js",
 "./assets/ShopDrawingsDialog-DlaI72ef.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShopFloor-gCnrtLTR.js",
 "./assets/ShortcutSheet-P3Jj0SYk.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-sd5I7rR1.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CMD88rQw.js",
 "./assets/TallDoorsDialog-2apF7CFv.js",
 "./assets/WallEditor-BXsYEJMF.js",
 "./assets/WallElevation-DrXqyJEb.js",
 "./assets/WeekView-TWm0L2Qa.js",
 "./assets/WhatYouMake-DyMaEIbR.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-IB1y-ORg.js",
 "./assets/backupRun-CkNHQsP-.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-CfXWEtWy.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-BhMWWC3x.js",
 "./assets/change-order-DmRtpJ2X.js",
 "./assets/changelog-Bx__xmQK.js",
 "./assets/cnc-Cv71TUP3.js",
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
 "./assets/drawnStockNow-iEcpJS3m.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DZFMWPco.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-BSmk9xDM.js",
 "./assets/index-CjbqjEez.js",
 "./assets/index-DE3vEGZd.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-2qJgAQlt.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-BwPf9BKC.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-D96xoAvt.js",
 "./assets/outlinesOut-IzwIMGVy.js",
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
 "./assets/plugins-BkB1cFBO.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-By2RqhJ4.js",
 "./assets/price-book-nMmnlzXm.js",
 "./assets/priceBookStore-De2P0XTg.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CD8EU8-K.js",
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
 "./assets/shopViews-BuHKJ357.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-BzyM20G7.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DdqFLKbp.js",
 "./assets/syncRun-obimLHG3.js",
 "./assets/syncStatus-Bl0Ox0Fl.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-CtTLMGVv.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DgPpNHMz.js",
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
