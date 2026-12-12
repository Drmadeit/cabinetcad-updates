// CabinetCAD 0.7.162: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.162-79f5cc0e";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-olUOquz3.js",
 "./assets/AccessoryPicker-BWqbEcF8.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-zHRVMyM1.js",
 "./assets/ArrangeTools-JvXoNfJ0.js",
 "./assets/AssistantPanel-DtLLMSLQ.js",
 "./assets/BackupPlace-BLOEHnTt.js",
 "./assets/BallparkDialog-Bgd2fWXO.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DZBw9w8b.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BhIPGd7l.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-zfrcNbkS.js",
 "./assets/BuiltInDialog-BlKq2PkB.js",
 "./assets/CabinetDrawing-CBsplntS.js",
 "./assets/CabinetParts-CH4LO_CI.js",
 "./assets/CadImport-CD29Cr8Z.js",
 "./assets/CarveDialog-Bg1bp3GO.js",
 "./assets/CheatSheet-BCm46opl.js",
 "./assets/CncPanel-O5rj-_cu.js",
 "./assets/CncQuoteDialog-BvQQP5--.js",
 "./assets/CncZonePage-B1nkdyte.css",
 "./assets/CncZonePage-Dr66OVor.js",
 "./assets/CommandBox-aMObOa3N.js",
 "./assets/CommunityPanel-DqJjWu9j.js",
 "./assets/CutListView-COlxwaR_.js",
 "./assets/CutViewer-Dxv-HYwd.js",
 "./assets/DrawerBoxPage-DF1vs1SY.js",
 "./assets/DrawingSet-CQp-l8Tv.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DJHOhQzp.js",
 "./assets/FeatureMenu-BgJ4C2nP.js",
 "./assets/FitDialog-BES_ZTVN.js",
 "./assets/FixtureCard-CTieOzG-.js",
 "./assets/FridgePanelDialog-DCzb4O32.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CUB6a29v.js",
 "./assets/HoodPage-CMkU--Fu.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-WXvnSeZx.js",
 "./assets/InteriorEditor-CiVk-2Y2.js",
 "./assets/JobDetailsBox-DX3RuO80.js",
 "./assets/LabelSheets-Dd_aBOl6.js",
 "./assets/MachineSetup-0ZHj1xXT.js",
 "./assets/MatchOverlay-prmaFqQg.js",
 "./assets/MaterialSwap-Brn64H1-.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-bUXSkmif.js",
 "./assets/Model3D-CZPOfOd5.js",
 "./assets/MoneyViews-D11MR76C.js",
 "./assets/NotComplete-CEJqXKnN.js",
 "./assets/OrdersView-DOXo-WV2.js",
 "./assets/PartPicture-DY7OgZ48.js",
 "./assets/PatternDialog-D_he4l8W.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DTU3Mg8h.js",
 "./assets/PurchasePanel-CN6g_boC.js",
 "./assets/QuoteDialog-CLWOoOiN.js",
 "./assets/ReportDialog-CINcE_ag.js",
 "./assets/RevisionsPanel-DZQpkCQe.js",
 "./assets/Room3D-B1RdKfkB.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-BilvMtRU.js",
 "./assets/RoomPlan-Bf2NEnl8.js",
 "./assets/RunSheets-BaZI8H1L.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-D76xRQF8.js",
 "./assets/SetUpCnc-CpY4UI5_.js",
 "./assets/ShapeCard-Nswj4Fyq.js",
 "./assets/ShapeMark-CpnIJ8NA.js",
 "./assets/ShopDrawingsDialog-CgBXMSK7.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShopFloor-Oyxf8wpP.js",
 "./assets/ShortcutSheet-BKrH2Q2_.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-D2z9jgMz.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CQgSZ4sF.js",
 "./assets/TallDoorsDialog-B4m8CT-M.js",
 "./assets/WallEditor-DKParIjV.js",
 "./assets/WallElevation-CCPv_LGB.js",
 "./assets/WeekView-CfS5fssD.js",
 "./assets/WhatYouMake-BO_Cl-YP.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-D_8G4DY-.js",
 "./assets/backupRun-CmHmx2qX.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-BArtcNDR.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CVWNaVRp.js",
 "./assets/change-order-DkT7mJ2B.js",
 "./assets/changelog-BOwBlmuu.js",
 "./assets/cnc-B0VIYfUo.js",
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
 "./assets/drawnStockNow-YVABWp9Z.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-B-2T233f.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-YP71nLYA.js",
 "./assets/index-CePtevQ4.css",
 "./assets/index-DC7x_CgM.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BSdYsA9c.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BpgKZT4i.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-DUVy5FxM.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DPirVYop.js",
 "./assets/outlinesOut-DPjuccz_.js",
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
 "./assets/plugins-BnmaqS9p.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-LX4XFvZK.js",
 "./assets/price-book-BhMotfXI.js",
 "./assets/priceBookStore-ipcWWycT.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DZw5mfbx.js",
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
 "./assets/shopViews-DDnCmKzj.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-B5wISC8l.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-B4fzY0y2.js",
 "./assets/syncRun-R-DQXg2K.js",
 "./assets/syncStatus-4gVoCI3e.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-D2qosTpL.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-tporJCBF.js",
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
