// CabinetCAD 0.7.100: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.100-f4f2551b";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DGjgSEXG.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccessoryPicker-tz6e3hra.js",
 "./assets/AccountPlace-wYvmccaS.js",
 "./assets/ArrangeTools-C9fFt9nm.js",
 "./assets/AssistantPanel-DVcmgmYU.js",
 "./assets/BackupPlace-Cgx5OEaO.js",
 "./assets/BallparkDialog-D2nug0lh.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Dc-S4wuC.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DGvB2dGH.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-BjKwDLt1.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-D2QEN0vJ.js",
 "./assets/CabinetDrawing-DuU0bfxJ.js",
 "./assets/CabinetParts-D_tXNjD3.js",
 "./assets/CadImport-B_DXhMge.js",
 "./assets/CarveDialog-CDz2QwdG.js",
 "./assets/CheatSheet-PcwUChCr.js",
 "./assets/CncPanel-CPuxKplI.js",
 "./assets/CncQuoteDialog-D3ql9n8b.js",
 "./assets/CommandBox-B1FvdXbQ.js",
 "./assets/CommunityPanel-TSLqg-iF.js",
 "./assets/CutListView-CZxm_vbY.js",
 "./assets/CutViewer-C6lBF_lU.js",
 "./assets/DrawerBoxPage-CIVP9dtA.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-PSWIP1W5.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DKAWO4B1.js",
 "./assets/FeatureMenu-CEVY5mmE.js",
 "./assets/FitDialog-BwRNYjZ9.js",
 "./assets/FixtureCard-CQ34mMX2.js",
 "./assets/FridgePanelDialog-e0g2YK9X.js",
 "./assets/HardwarePicker-0SF9_kHA.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DVfX6INO.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DWUfXvLa.js",
 "./assets/InteriorEditor-DTSZgS9R.js",
 "./assets/JobDetailsBox-KoPmTpIh.js",
 "./assets/LabelSheets-B1ynWXyR.js",
 "./assets/MachineSetup-B5_ADCFt.js",
 "./assets/MatchOverlay-_14Pd3QQ.js",
 "./assets/MaterialSwap-BvXKD_Dc.js",
 "./assets/MeasureRoom-B0s_Z-Yg.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-CLHPPxvi.js",
 "./assets/MoneyViews-BHfRpgV2.js",
 "./assets/NotComplete-C-fBipKN.js",
 "./assets/OrdersView-C1s3tcRe.js",
 "./assets/PartPicture-BFgOxXai.js",
 "./assets/PatternDialog-Cp3Vyd23.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-heoCS764.js",
 "./assets/PurchasePanel-DlCNhLaa.js",
 "./assets/QuoteDialog-BkBIiVhu.js",
 "./assets/ReportDialog-D-NIgufU.js",
 "./assets/RevisionsPanel-BDIfvEOV.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-By4vgaap.js",
 "./assets/RoomPanel-DiL3cgZz.js",
 "./assets/RoomPlan-CGbxF0cG.js",
 "./assets/RunSheets-Bpa-6Rvh.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-D9304_hh.js",
 "./assets/SetUpCnc-Id7R2Drx.js",
 "./assets/ShapeCard-BgQGdlKz.js",
 "./assets/ShapeMark-BvrDzwAo.js",
 "./assets/ShopDrawingsDialog-xFxNzpD_.js",
 "./assets/ShopFloor-DQVCjQHa.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-Dka-1x6t.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DD9G_X2Z.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-D8nlrA0y.js",
 "./assets/TallDoorsDialog-YKRZcUoA.js",
 "./assets/WallEditor-DTbBzwCb.js",
 "./assets/WallElevation-DpmFioQE.js",
 "./assets/WeekView-ZEceZtpY.js",
 "./assets/WhatYouMake-DbZAP-dw.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-y9ty2Atl.js",
 "./assets/backupRun-CgYBSeN9.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-Bm7-hvVk.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BEDkzzrr.js",
 "./assets/change-order-8oarWKyO.js",
 "./assets/changelog-DmaXmO0U.js",
 "./assets/cnc-CNdV9Wid.js",
 "./assets/commands-C3T0Ccie.js",
 "./assets/commands-D9VxHH-Y.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-BXMpYqSr.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BLS72gCk.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-B1iqkqbJ.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-tOB0ZQgb.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-DMmyLOEG.js",
 "./assets/index-BUVYIHRJ.css",
 "./assets/index-EbJJN3aw.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-DWZXa8nD.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-LWRuoMII.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-FE_Q4szL.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CfeXC-2H.js",
 "./assets/outlinesOut-DLWKW2uu.js",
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
 "./assets/plugins-CPR2eLYC.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-TXL7KRm6.js",
 "./assets/price-book-D-W5yDjN.js",
 "./assets/priceBookStore-CxOrA7qG.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CznliEG_.js",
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
 "./assets/shopViews-BNMCT8PN.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-DLuQRjn0.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-B4u_RBds.js",
 "./assets/syncRun-BnRoWbvb.js",
 "./assets/syncStatus-D6f0cixl.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-Xefmnw_K.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BfMBxwxf.js",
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
