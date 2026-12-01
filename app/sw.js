// CabinetCAD 0.6.92: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.92-d966ef62";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DXCo5kQ_.js",
 "./assets/AccessoryPicker-C2UNfuEv.js",
 "./assets/AccessoryPicker-DNXOGto6.css",
 "./assets/AccountPlace-EaVFFBaP.js",
 "./assets/ArrangeTools-DghaSim6.js",
 "./assets/AssistantPanel-BXWZfBel.js",
 "./assets/BackupPlace-_VsmpiO1.js",
 "./assets/BallparkDialog-CUnCbiIQ.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CwMKs9ay.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-_P0efK3D.js",
 "./assets/BuilderShell-B5oQL5rp.css",
 "./assets/BuilderShell-NGukNDpa.js",
 "./assets/BuildersPage-NYZ2Ol2q.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-Dw7uuLRR.js",
 "./assets/CabinetDrawing-COI7WX4S.js",
 "./assets/CabinetParts-CnpgOD4m.js",
 "./assets/CadImport-Bt0rNEFl.js",
 "./assets/CarveDialog-CxCx_e2k.js",
 "./assets/CheatSheet-Cc3nOZNI.js",
 "./assets/CncPanel-iCSpExkL.js",
 "./assets/CommandBox-CP5kc8A2.js",
 "./assets/CommunityPanel-BDGpsqkJ.js",
 "./assets/CutListView-B7Jl1LSo.js",
 "./assets/CutViewer-Dmd-yjy4.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-CjSb4FN1.js",
 "./assets/DrawingSet-C4xNk228.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BsF5MrgN.js",
 "./assets/FeatureMenu-FKMyoGNb.js",
 "./assets/FitDialog-BTGYCZxm.js",
 "./assets/FixtureCard-BozmWIL8.js",
 "./assets/FridgePanelDialog-1pFWXyQC.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DyQSFNpg.js",
 "./assets/HoodPage-6WIbPF6P.js",
 "./assets/HoodPage-OZj_Bi-K.css",
 "./assets/HoodShapes-BrKkgAns.js",
 "./assets/InstallPacket-BwyLU4Nb.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-ClwQ9eNZ.js",
 "./assets/JobDetailsBox-tB2iYgPX.js",
 "./assets/LabelSheets-DBIZOwqd.js",
 "./assets/MachineSetup-C7lxMZmD.js",
 "./assets/MatchOverlay-DZku0x92.js",
 "./assets/MaterialSwap-BKF01-yI.js",
 "./assets/MeasureRoom-DVliKt2q.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-CEvfkSyr.js",
 "./assets/NotComplete-CG4hgqyc.js",
 "./assets/OrdersView-kdX2vDoB.js",
 "./assets/PartPicture-xyapRqJ9.js",
 "./assets/PatternDialog-CK8CPcKq.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Bben_xK9.js",
 "./assets/PurchasePanel-fAiqwkX_.js",
 "./assets/QuoteDialog-uCDe33jg.js",
 "./assets/ReportDialog-DYLCRjT9.js",
 "./assets/RevisionsPanel-BnvnwEYd.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CQ0CwsDN.js",
 "./assets/RoomPanel-BqJsh5FT.js",
 "./assets/RoomPlan-DBsHLLVr.js",
 "./assets/RunSheets-Blhii-Cz.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BcqphZnR.js",
 "./assets/SetUpCnc-D-ikmQJt.js",
 "./assets/ShapeCard-BsEKYZ_b.js",
 "./assets/ShapeMark-MqiLhnb5.js",
 "./assets/ShopDrawingsDialog-CrVvl3BH.js",
 "./assets/ShopFloor-DQZsq8rp.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-k20EF5E0.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-cfxhi1jD.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CjrwbFfn.js",
 "./assets/TallDoorsDialog-BbQl_EE3.js",
 "./assets/WallEditor-BO4QFs9C.js",
 "./assets/WallElevation-dDBhpYiv.js",
 "./assets/WeekView-BynLFdu6.js",
 "./assets/WhatYouMake-BmAuyqoP.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-BUhTgWyW.js",
 "./assets/backupRun-tTPVG5Nr.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-D0OnarPo.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-bW3DQOBn.js",
 "./assets/change-order-C1D3ReBA.js",
 "./assets/changelog-Bji8tDTG.js",
 "./assets/cnc-Dwz02tgs.js",
 "./assets/commands-BCZHt664.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-CTQPEOgU.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-GWvRoaty.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-DfUnWqZh.js",
 "./assets/hoodParts-By_dASj8.js",
 "./assets/index-BgWb9NNl.js",
 "./assets/index-WZvce2C0.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-LZ3onvbm.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-0sLXchoX.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-CDGhRs0Q.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-COFAJKz_.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-w5tf_7qO.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-DzDETOY6.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-L6o-Dyq1.js",
 "./assets/pattern-C9Gj9oNG.js",
 "./assets/photos-D3iryZzw.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-f6EG5ztt.js",
 "./assets/plugins-o_LLV_je.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Bh_Txxol.js",
 "./assets/price-book-CLFd4oDY.js",
 "./assets/priceBookStore-BQjvXb3F.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DW_RCLlf.js",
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
 "./assets/shopViews-PESgqcX3.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-DIqNkvnR.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DSMVlsM4.js",
 "./assets/syncRun-DQvAqX1O.js",
 "./assets/syncStatus-DtJ4Vaox.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DtXDPZl4.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CXt4QLeO.js",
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
