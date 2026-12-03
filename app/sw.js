// CabinetCAD 0.7.13: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.13-0136c1b4";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-lcmiKYaY.js",
 "./assets/AccessoryPicker-DUkHYwf7.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-C_Va_u8t.js",
 "./assets/ArrangeTools-YcMiLB58.js",
 "./assets/AssistantPanel-DkrX1f_K.js",
 "./assets/BackupPlace-Kni_YS2D.js",
 "./assets/BallparkDialog-BV_kUmQZ.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CTW79GaR.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Cg9OFl-X.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-BEq1NHGB.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-5MKLN6XP.js",
 "./assets/CabinetDrawing-D1wWcq61.js",
 "./assets/CabinetParts-ClGrc0RC.js",
 "./assets/CadImport-PJhT83EB.js",
 "./assets/CarveDialog-BIkgwQCv.js",
 "./assets/CheatSheet-erOuHyQc.js",
 "./assets/CncPanel-LnNLdY2j.js",
 "./assets/CncQuoteDialog-jQ0w3lzK.js",
 "./assets/CommandBox-BrpEtFTV.js",
 "./assets/CommunityPanel-CewgwZJy.js",
 "./assets/CutListView-Dm5PuyRf.js",
 "./assets/CutViewer-D8at4xkC.js",
 "./assets/DrawerBoxPage-CEYhYBlH.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-uttzLY3K.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-rABrt8mv.js",
 "./assets/FeatureMenu-CXsHrLS2.js",
 "./assets/FitDialog-h7DIGNPq.js",
 "./assets/FixtureCard-B_RHYwE9.js",
 "./assets/FridgePanelDialog-ApMZdEg7.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CcMKag_e.js",
 "./assets/HoodPage-BeSSn9xT.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-BFHregpX.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-LX8HsU7q.js",
 "./assets/InteriorEditor-aePtdvK3.js",
 "./assets/JobDetailsBox-CZybc_ij.js",
 "./assets/LabelSheets-C7a377I9.js",
 "./assets/MachineSetup-CW-ZB6Sg.js",
 "./assets/MatchOverlay-CtL385aY.js",
 "./assets/MaterialSwap-DcKRNG2s.js",
 "./assets/MeasureRoom-CUwI1VuN.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DWC8OWzi.js",
 "./assets/MoneyViews-Bgm8L5tb.js",
 "./assets/NotComplete-RlMaH3Vh.js",
 "./assets/OrdersView-BlaPn7ev.js",
 "./assets/PartPicture-BlcBH4ui.js",
 "./assets/PatternDialog-D-tvamZY.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Bx5RjAuG.js",
 "./assets/PurchasePanel-CAyBI4IG.js",
 "./assets/QuoteDialog-Bx-D4ead.js",
 "./assets/ReportDialog-1ek74InW.js",
 "./assets/RevisionsPanel-DXzzf4re.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-Cnpnay9f.js",
 "./assets/RoomPanel-CG_R3qqd.js",
 "./assets/RoomPlan-C6vBdpPu.js",
 "./assets/RunSheets-D0SAI_H8.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BC_EgOtb.js",
 "./assets/SetUpCnc-BtU6cBFN.js",
 "./assets/ShapeCard-RP9gMxAP.js",
 "./assets/ShapeMark-ezaTTFJh.js",
 "./assets/ShopDrawingsDialog-GpE7azQ8.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShopFloor-ewkFRjAR.js",
 "./assets/ShortcutSheet-scFhEE7c.js",
 "./assets/SignOffDialog-BBOkXRk2.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-Dc-cxjlp.js",
 "./assets/TallDoorsDialog-BqtkHuP_.js",
 "./assets/WallEditor-2oNm7dV3.js",
 "./assets/WallElevation-DWuKF_Jw.js",
 "./assets/WeekView-CtQmGn8F.js",
 "./assets/WhatYouMake-kg5dTA-0.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-xLLMxRLq.js",
 "./assets/backupRun-C6X3fOuv.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-wQP7ZOe2.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-CvWgmqFh.js",
 "./assets/change-order-CRlOnS0e.js",
 "./assets/changelog-DS9vDs45.js",
 "./assets/cnc-DUOQAhFE.js",
 "./assets/commands-BCZHt664.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/cuts-3d-Bp5b3WxN.js",
 "./assets/design-CTQPEOgU.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DW5msqnH.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-Du77Xn3k.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BnfyOvad.js",
 "./assets/hood-builder-iUY3MgYC.js",
 "./assets/hoodParts-DYomjLtu.js",
 "./assets/index-CKhTuQxM.css",
 "./assets/index-PwhRknmM.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-Cq2HRJLo.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-C6ScrnIM.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-BzJMOlO7.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-COFAJKz_.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-YD1XuMCc.js",
 "./assets/outlinesOut-CndPkgsD.js",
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
 "./assets/plugins-C25q7aPl.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CqQTVbui.js",
 "./assets/price-book-BEflwan9.js",
 "./assets/priceBookStore-D5wWOkiS.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DzPQgqib.js",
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
 "./assets/shopViews-CXOR7Qi3.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-DBp3xXp7.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-B1dS9bSK.js",
 "./assets/syncRun-NG70WZB9.js",
 "./assets/syncStatus-CQQ0onCH.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DMqa39UP.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Bkgl8XO7.js",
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
