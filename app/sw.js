// CabinetCAD 0.7.22: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.22-6b61bfa9";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DkYyeoPT.js",
 "./assets/AccessoryPicker-Uq0H8Wch.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-Bir71Jyh.js",
 "./assets/ArrangeTools-CgqnqLz3.js",
 "./assets/AssistantPanel-CdYjWdfN.js",
 "./assets/BackupPlace-BzNFgYO4.js",
 "./assets/BallparkDialog-Dhns1oh4.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-gGb6j1Sb.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Cr50Tdcx.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-BzmxzXeu.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-Cy9etVHe.js",
 "./assets/CabinetDrawing-DfEr3eSm.js",
 "./assets/CabinetParts-DD2-M_u1.js",
 "./assets/CadImport-B3Z7ivGt.js",
 "./assets/CarveDialog-9JiTwTX0.js",
 "./assets/CheatSheet-D_zrnfhS.js",
 "./assets/CncPanel-LdiQPjM6.js",
 "./assets/CncQuoteDialog-ByKbz2pf.js",
 "./assets/CommandBox-BeFqWE5m.js",
 "./assets/CommunityPanel-Crj5oEy-.js",
 "./assets/CutListView-DYxv6cfI.js",
 "./assets/CutViewer-CG9mR6DN.js",
 "./assets/DrawerBoxPage-C6B_Gf9H.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-QMC-eSG6.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BHkUSE7_.js",
 "./assets/FeatureMenu-DBfa89cf.js",
 "./assets/FitDialog-iAQ5dPHi.js",
 "./assets/FixtureCard-Dp4NeSF9.js",
 "./assets/FridgePanelDialog-Dd75XUIN.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DxU93irF.js",
 "./assets/HoodPage-BEpJOEST.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DkZ_UOCN.js",
 "./assets/InteriorEditor-KdJYK-pd.js",
 "./assets/JobDetailsBox-DvyRdJyy.js",
 "./assets/LabelSheets-CAD5Vl5V.js",
 "./assets/MachineSetup-BhZVq42k.js",
 "./assets/MatchOverlay-VxrZpNUx.js",
 "./assets/MaterialSwap-CASzWUBt.js",
 "./assets/MeasureRoom-Dg7dSW_d.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-D_KNnFLJ.js",
 "./assets/MoneyViews-BosXp6Jj.js",
 "./assets/NotComplete-DuH47VTU.js",
 "./assets/OrdersView-CvWwqHZn.js",
 "./assets/PartPicture-yS5HWDgP.js",
 "./assets/PatternDialog-Byy53qYy.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BVIkFSw_.js",
 "./assets/PurchasePanel-Bs0h57PF.js",
 "./assets/QuoteDialog-Cn0VfYul.js",
 "./assets/ReportDialog-BJ8n73IS.js",
 "./assets/RevisionsPanel-hWcVvn5h.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-WihO456z.js",
 "./assets/RoomPanel-rDEBll5c.js",
 "./assets/RoomPlan-E6U20CeF.js",
 "./assets/RunSheets-DYt2M9ry.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BOlzUptb.js",
 "./assets/SetUpCnc-DU3BBwT9.js",
 "./assets/ShapeCard-pGc5wurY.js",
 "./assets/ShapeMark-BwEvTPya.js",
 "./assets/ShopDrawingsDialog-B_Dv7Yoy.js",
 "./assets/ShopFloor-L5gGCfUq.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-mOJLvEFs.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CQtKrQ86.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-Cv8ezmBg.js",
 "./assets/TallDoorsDialog-C0_no4Ph.js",
 "./assets/WallEditor-ZunDNIdO.js",
 "./assets/WallElevation-DW89bieE.js",
 "./assets/WeekView-C1q667vt.js",
 "./assets/WhatYouMake-B8_4QiQF.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-PlPBN5nH.js",
 "./assets/backupRun-CE5JeBFo.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-CgmxFJ8P.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-qhZJPS7C.js",
 "./assets/change-order-7_ujXy1h.js",
 "./assets/changelog-Bee461J4.js",
 "./assets/cnc-Cis2faH7.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/commands-MZB3jbU2.js",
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
 "./assets/drawnStockNow-BaMLYMv8.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DBsin0K0.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-Cxla0jUP.js",
 "./assets/index-CrJtm839.css",
 "./assets/index-EgbQrAC8.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BqW7alVC.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-CqUmr2hs.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-Baf1K_8V.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-KhevMUiG.js",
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
 "./assets/plugins-BogFjOCU.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Dddc4Yod.js",
 "./assets/price-book-PNi4ueiO.js",
 "./assets/priceBookStore-DDlqC7Rd.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-B00zjl2h.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-CeQk7GO8.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-ld4X1VXE.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-LZE-xtzB.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-BahqeLxn.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DLaY1XUu.js",
 "./assets/syncRun-C6iSWSzM.js",
 "./assets/syncStatus-BHMxcEtZ.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-4BX8mkyE.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-ChUZ3Jbu.js",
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
