// CabinetCAD 0.7.158: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.158-d2a0a1f0";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-B5_rG78H.js",
 "./assets/AccessoryPicker-DZPOKM6c.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BZfjc5iv.js",
 "./assets/ArrangeTools-D-PreLdb.js",
 "./assets/AssistantPanel-BSapzkFv.js",
 "./assets/BackupPlace-DoJdP7Bs.js",
 "./assets/BallparkDialog-DYqT2lp1.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CPaowcC0.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CgB07CZs.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-92O5Jigj.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DsWvEMK9.js",
 "./assets/CabinetDrawing-DPc1gZZc.js",
 "./assets/CabinetParts-Dj0C4QTA.js",
 "./assets/CadImport-Cdqh_Ntv.js",
 "./assets/CarveDialog-B6Ib0T-q.js",
 "./assets/CheatSheet-Ix9AVJP3.js",
 "./assets/CncPanel-Db8juDgn.js",
 "./assets/CncQuoteDialog-CPb5iITS.js",
 "./assets/CncZonePage-B1nkdyte.css",
 "./assets/CncZonePage-KpZiHJme.js",
 "./assets/CommandBox-cZWqCMEj.js",
 "./assets/CommunityPanel-4U4467WO.js",
 "./assets/CutListView-CvZMxH06.js",
 "./assets/CutViewer-JH3Wevhg.js",
 "./assets/DrawerBoxPage-BwFgLsOq.js",
 "./assets/DrawingSet-_9_7BnPS.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BlP6sywU.js",
 "./assets/FeatureMenu-R3xqYnrP.js",
 "./assets/FitDialog-Mzy9NIvi.js",
 "./assets/FixtureCard-Dcv3B6GJ.js",
 "./assets/FridgePanelDialog-D_VxDDUp.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DxV-yNo1.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-CrsZ8-m0.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-rC-D5gt-.js",
 "./assets/InteriorEditor-CwPbubM9.js",
 "./assets/JobDetailsBox-BtLE16Ew.js",
 "./assets/LabelSheets-CvnGyfSj.js",
 "./assets/MachineSetup-BeLz8qom.js",
 "./assets/MatchOverlay-Ccf8eGSP.js",
 "./assets/MaterialSwap-mMoxPNtr.js",
 "./assets/MeasureRoom-C6EMdTrC.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-CGHMpC6U.js",
 "./assets/MoneyViews-DBdSLp-J.js",
 "./assets/NotComplete-mau7Dqml.js",
 "./assets/OrdersView-cKLNT_M8.js",
 "./assets/PartPicture-DJCQIPc_.js",
 "./assets/PatternDialog-BSsoaNsP.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BDg4z7KE.js",
 "./assets/PurchasePanel-lDPVIrFq.js",
 "./assets/QuoteDialog-GAuYmy92.js",
 "./assets/ReportDialog-5MsPS_y_.js",
 "./assets/RevisionsPanel-LPKZWTcN.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BqsM1gUF.js",
 "./assets/RoomPanel-BmR1OyQi.js",
 "./assets/RoomPlan-DfiieyHD.js",
 "./assets/RunSheets-BThXy67B.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-bxUM5YYI.js",
 "./assets/SetUpCnc-C3eV1RTn.js",
 "./assets/ShapeCard-BjGoennO.js",
 "./assets/ShapeMark-BpuuQZX1.js",
 "./assets/ShopDrawingsDialog-DCPi4gnr.js",
 "./assets/ShopFloor-DvKShE0Z.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-BjziQp91.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-G-LgE0Y8.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-D3EXsTtE.js",
 "./assets/TallDoorsDialog-B7GdVely.js",
 "./assets/WallEditor-Bx_fLo4F.js",
 "./assets/WallElevation-CJKuGIAF.js",
 "./assets/WeekView-BvNvhy-d.js",
 "./assets/WhatYouMake-BAFl6cLS.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-xQN3gajl.js",
 "./assets/backupRun-DcGO9c6E.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-DUWHl24D.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BVToXZDN.js",
 "./assets/change-order-Ccpe-sHL.js",
 "./assets/changelog-iphhluPa.js",
 "./assets/cnc-COqnnwAD.js",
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
 "./assets/drawnStockNow-BGq2cueP.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CikLgYzt.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-DDyVU_6j.js",
 "./assets/index-CePtevQ4.css",
 "./assets/index-Sla4VFLd.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BSdYsA9c.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-ByI7KteL.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-Cr0QlGQm.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-Do1zRS8F.js",
 "./assets/outlinesOut-DL9g8iw3.js",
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
 "./assets/plugins-CZS1eFuB.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BstK2SN4.js",
 "./assets/price-book-B95B0My8.js",
 "./assets/priceBookStore-CtzXYyNz.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-ojRh529R.js",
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
 "./assets/shopViews-CntkXQbs.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-SvAroMy7.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CcoDNkbo.js",
 "./assets/syncRun-BcXLNvIp.js",
 "./assets/syncStatus-B69GGJKE.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-y5wEJe6r.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BPwZGDKh.js",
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
