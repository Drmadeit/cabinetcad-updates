// CabinetCAD 0.7.132: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.132-a6abd6fa";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-KRZbW4Dl.js",
 "./assets/AccessoryPicker-W1IFe5PA.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-nLolRVkX.js",
 "./assets/ArrangeTools-_gd6Cs1j.js",
 "./assets/AssistantPanel-B_DT4Nrn.js",
 "./assets/BackupPlace-ZGFgKEmS.js",
 "./assets/BallparkDialog-ByC3hKl-.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Cr_VONrv.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DG9w-pLc.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-Dng-pQbV.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DRt6fgxP.js",
 "./assets/CabinetDrawing-Do_D_SOA.js",
 "./assets/CabinetParts-CsMT52gr.js",
 "./assets/CadImport-DSb7403N.js",
 "./assets/CarveDialog-CPh19Z0Z.js",
 "./assets/CheatSheet-BP6UL7h7.js",
 "./assets/CncPanel-C8wTayNd.js",
 "./assets/CncQuoteDialog-f44NF1b2.js",
 "./assets/CommandBox-RTF47RnG.js",
 "./assets/CommunityPanel-BUuAVbiS.js",
 "./assets/CutListView-BvsEFLM2.js",
 "./assets/CutViewer-DEaJNb_l.js",
 "./assets/DrawerBoxPage-CEn-OR7P.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-9iDsUWuQ.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-12f44Qxt.js",
 "./assets/FeatureMenu-DqWVexLO.js",
 "./assets/FitDialog-4G2MIwdR.js",
 "./assets/FixtureCard-D5N1BR3_.js",
 "./assets/FridgePanelDialog-CeZq3IwW.js",
 "./assets/HardwarePicker-BQKgc17n.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-CxHNS4HH.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-C4aKqyIN.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-DLpqg33E.js",
 "./assets/JobDetailsBox-BmUreANa.js",
 "./assets/LabelSheets-nqp3lDgY.js",
 "./assets/MachineSetup-BqlNHX65.js",
 "./assets/MatchOverlay-Dq7dRp_Z.js",
 "./assets/MaterialSwap-DW53GFd0.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-qQgBtA3T.js",
 "./assets/Model3D-C3fx02jm.js",
 "./assets/MoneyViews-CW_ezNwR.js",
 "./assets/NotComplete-DjlIUlLG.js",
 "./assets/OrdersView-BZO9fDGA.js",
 "./assets/PartPicture-BLVssC7e.js",
 "./assets/PatternDialog-DNkTzPDm.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Df2pQ50A.js",
 "./assets/PurchasePanel-BPsQ_i1K.js",
 "./assets/QuoteDialog-bKMSInXu.js",
 "./assets/ReportDialog-uybKRsli.js",
 "./assets/RevisionsPanel-CzMA3kR6.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-IOj8j5wv.js",
 "./assets/RoomPanel-Bd8uAxmo.js",
 "./assets/RoomPlan-Bb31LiGI.js",
 "./assets/RunSheets-DT4iFzQz.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BdQbX8Gq.js",
 "./assets/SetUpCnc-DVapVlPs.js",
 "./assets/ShapeCard-DRvempO2.js",
 "./assets/ShapeMark-BrZ1mzM3.js",
 "./assets/ShopDrawingsDialog-N4I-i6rS.js",
 "./assets/ShopFloor-CyGMR-cj.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-BetBK-3M.js",
 "./assets/SignOffDialog-BsZpawqR.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-Cg5-l37O.js",
 "./assets/TallDoorsDialog-BkOeVHvq.js",
 "./assets/WallEditor-DfdVr9eb.js",
 "./assets/WallElevation-DpIECTXx.js",
 "./assets/WeekView-CtIYFhFP.js",
 "./assets/WhatYouMake-Z-iOLAEu.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-D1pAptCO.js",
 "./assets/backupRun-BPWYCbQr.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-DBndhYob.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list--5H8M_Jz.js",
 "./assets/change-order-BkulrhWp.js",
 "./assets/changelog-e3SdeVL8.js",
 "./assets/cnc-PBctk4-m.js",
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
 "./assets/drawnStockNow-p5eKevnM.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Dg3BZnty.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-NcOpE-rB.js",
 "./assets/index-BnYf91Ss.css",
 "./assets/index-Co1u6UP3.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BSdYsA9c.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DcNliLY0.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-C_biWvu3.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CjGoZLo8.js",
 "./assets/outlinesOut-DvzntEc7.js",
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
 "./assets/plugins-CvAdz21Z.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BDzf5Gs2.js",
 "./assets/price-book-BOhHWNV_.js",
 "./assets/priceBookStore-C1ccOZ8U.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DbgUnTG4.js",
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
 "./assets/shopViews-DEs4Xzmh.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-D7L8oQ3o.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BBeHTD6W.js",
 "./assets/syncRun-CL09pM32.js",
 "./assets/syncStatus-VnooVHKi.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BlcxMfyV.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-5SvfQZlS.js",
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
