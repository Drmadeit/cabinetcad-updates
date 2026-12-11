// CabinetCAD 0.7.136: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.136-55787287";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-C8MTLbkb.js",
 "./assets/AccessoryPicker-BKIEPTvX.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-dqrKF8s6.js",
 "./assets/ArrangeTools-Gz8mnVNv.js",
 "./assets/AssistantPanel-BMPelpBA.js",
 "./assets/BackupPlace-Bo4feQUf.js",
 "./assets/BallparkDialog-tkTaBHK7.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CaGPridp.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-C3m-6RWS.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-C3KroOLL.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CtUST8zX.js",
 "./assets/CabinetDrawing-B4ai0Tfe.js",
 "./assets/CabinetParts-D2sgX09T.js",
 "./assets/CadImport-DsHfukyy.js",
 "./assets/CarveDialog-kimtcQMj.js",
 "./assets/CheatSheet-BYtIrMdT.js",
 "./assets/CncPanel-B1AahiAF.js",
 "./assets/CncQuoteDialog-BuknAD3l.js",
 "./assets/CommandBox-Bxdh0WT_.js",
 "./assets/CommunityPanel-CHH7MJMS.js",
 "./assets/CutListView-Bxt970Ai.js",
 "./assets/CutViewer-Bs1WjxMS.js",
 "./assets/DrawerBoxPage-1oenAdp6.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-B8dI5Krn.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BAWBJ8aO.js",
 "./assets/FeatureMenu-Cl8-iybW.js",
 "./assets/FitDialog-BVEROKSw.js",
 "./assets/FixtureCard-DhA8xQzP.js",
 "./assets/FridgePanelDialog-BZ55N4ZO.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-C6pJOTqG.js",
 "./assets/HoodPage-CNJodpHd.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-Uy8uzaEE.js",
 "./assets/InteriorEditor-B--Veo9r.js",
 "./assets/JobDetailsBox-V5qYfYgS.js",
 "./assets/LabelSheets-j1QPgsCb.js",
 "./assets/MachineSetup-DC7N5gNr.js",
 "./assets/MatchOverlay-Dj0rLBqq.js",
 "./assets/MaterialSwap-pWCGAVfm.js",
 "./assets/MeasureRoom-CSiOnlpf.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-TP83DDXm.js",
 "./assets/MoneyViews-DwYLcbaj.js",
 "./assets/NotComplete-CqSLthgc.js",
 "./assets/OrdersView-D9_Z_u01.js",
 "./assets/PartPicture-BciBekqC.js",
 "./assets/PatternDialog-CYYrv-xh.js",
 "./assets/Photos-0Y-prbu8.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-GzFiAsoq.js",
 "./assets/QuoteDialog-DcGI6DzK.js",
 "./assets/ReportDialog-DCLOyx58.js",
 "./assets/RevisionsPanel-BZjmFm-a.js",
 "./assets/Room3D-BATGZvOv.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-Cz5OcsE5.js",
 "./assets/RoomPlan-B2SPRqd1.js",
 "./assets/RunSheets-CKv4Iohc.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BQRx1GtU.js",
 "./assets/SetUpCnc-DqBdKxIt.js",
 "./assets/ShapeCard-CozcDBkT.js",
 "./assets/ShapeMark-BncMGZC1.js",
 "./assets/ShopDrawingsDialog-DgVVXu3e.js",
 "./assets/ShopFloor-B9Tiu53u.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-CihDbDLz.js",
 "./assets/SignOffDialog-6pX5pfgy.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BXn6sIfZ.js",
 "./assets/TallDoorsDialog-DOaA8nQ5.js",
 "./assets/WallEditor-2cOL9dqQ.js",
 "./assets/WallElevation-L0QG1vXd.js",
 "./assets/WeekView-CBzEX2Yn.js",
 "./assets/WhatYouMake-BTmpLdpN.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DsAWO7YT.js",
 "./assets/backupRun-XhjGSNsV.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-Ca_igHUK.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BJXmjtA8.js",
 "./assets/change-order-uCB_c_tg.js",
 "./assets/changelog-DXgFLMV-.js",
 "./assets/cnc-Cf6Ep6A7.js",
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
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DUjke9v_.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Gg9mDrkh.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-B8V8UEVY.js",
 "./assets/index-BnYf91Ss.css",
 "./assets/index-DIZhTqhT.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BSdYsA9c.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-C4uIMHKl.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-CGNEK61K.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-BlainEnR.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-t5979AD4.js",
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
 "./assets/plugins-7PoTH8U0.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BxYCwWJ9.js",
 "./assets/price-book-BPAtCI4S.js",
 "./assets/priceBookStore-Dmh_HAhW.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-B1qA719s.js",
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
 "./assets/shopViews-BxHkmtZw.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-DvCxzoVJ.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CCLXLKp-.js",
 "./assets/syncRun-81Z3AEP2.js",
 "./assets/syncStatus-uAIjbf1-.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-IUcDhYb1.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-LAFMYWVN.js",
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
