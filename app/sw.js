// CabinetCAD 0.7.120: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.120-45a01aa6";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-Ba1A7AFX.js",
 "./assets/AccessoryPicker-BiAUI1r7.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DCslWYOR.js",
 "./assets/ArrangeTools-BAN_L-41.js",
 "./assets/AssistantPanel-BxVYDdd1.js",
 "./assets/BackupPlace-DGoGg8Tv.js",
 "./assets/BallparkDialog-DyF_rG4X.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BaxtPDv-.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CepMGdOU.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-Dgi266j-.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CntBwsxH.js",
 "./assets/CabinetDrawing-CVHxcorR.js",
 "./assets/CabinetParts-C_Qvh0_c.js",
 "./assets/CadImport-Cn_HC2oA.js",
 "./assets/CarveDialog-Bi9lVJQw.js",
 "./assets/CheatSheet-BnVpMp8v.js",
 "./assets/CncPanel-K5_QWIAB.js",
 "./assets/CncQuoteDialog-BRWYEH8d.js",
 "./assets/CommandBox-DzhOjD1S.js",
 "./assets/CommunityPanel-CK-F3dw4.js",
 "./assets/CutListView-DnWd57O0.js",
 "./assets/CutViewer-Cyyg2z_N.js",
 "./assets/DrawerBoxPage-C5w9fwyS.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-DhwaCyAZ.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DwOLU2O3.js",
 "./assets/FeatureMenu-D2muO_CG.js",
 "./assets/FitDialog-Cu3vxbwg.js",
 "./assets/FixtureCard-q9Hf1_RT.js",
 "./assets/FridgePanelDialog-C1OwzVOG.js",
 "./assets/HardwarePicker-BU74U7Rf.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-_nxqhX88.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-jXACnzr0.js",
 "./assets/InteriorEditor-CKSFbb0N.js",
 "./assets/JobDetailsBox-D3JrG0Na.js",
 "./assets/LabelSheets-CHzjMtXD.js",
 "./assets/MachineSetup-Dn-kUMkD.js",
 "./assets/MatchOverlay-DbyJ-Y50.js",
 "./assets/MaterialSwap-CuHZR9w9.js",
 "./assets/MeasureRoom-C0zqpbBI.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-EQutJc9S.js",
 "./assets/MoneyViews-B7Y-tk72.js",
 "./assets/NotComplete-C8oVkSvf.js",
 "./assets/OrdersView-sUJJXd6I.js",
 "./assets/PartPicture-1VnUTOD4.js",
 "./assets/PatternDialog-Bh3-9tVC.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CNoNJ7hJ.js",
 "./assets/PurchasePanel-Bjfukvvd.js",
 "./assets/QuoteDialog-GG-jYmgW.js",
 "./assets/ReportDialog-HHw5sGLj.js",
 "./assets/RevisionsPanel-Cwl_jYtV.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BcIGMmMY.js",
 "./assets/RoomPanel-16Qomfuy.js",
 "./assets/RoomPlan-BCbrURHb.js",
 "./assets/RunSheets-D4M_WP2a.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-bo2hVOWm.js",
 "./assets/SetUpCnc-M9mx8Dmo.js",
 "./assets/ShapeCard-DktwiVch.js",
 "./assets/ShapeMark-5WTra5gc.js",
 "./assets/ShopDrawingsDialog-KPZtnDok.js",
 "./assets/ShopFloor-DptFPtcZ.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-DrFuA8TL.js",
 "./assets/SignOffDialog-C2X0d4Ji.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-Cnj7EBq9.js",
 "./assets/TallDoorsDialog-CuGE6sh6.js",
 "./assets/WallEditor-CIcVqTHz.js",
 "./assets/WallElevation-DbK5EOQB.js",
 "./assets/WeekView-BUeBaaNd.js",
 "./assets/WhatYouMake-BTtMRf1T.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-YrLaAbzT.js",
 "./assets/backupRun-Cb_N9Qn4.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-CbiAQmIy.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CESnyqKy.js",
 "./assets/change-order-CsjstCgg.js",
 "./assets/changelog-DV9RVTAN.js",
 "./assets/cnc-CX5Ctzvb.js",
 "./assets/commands-C3T0Ccie.js",
 "./assets/commands-C4EzJIP7.js",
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
 "./assets/drawnStockNow-Deol6eKG.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-xvYnryye.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-BAyTQchl.js",
 "./assets/index-BnYf91Ss.css",
 "./assets/index-b-sFH0hG.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-CE96yDOB.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DiIDyRg7.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-CFYPcRQY.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-D00tlhGT.js",
 "./assets/outlinesOut-DsUBIhER.js",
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
 "./assets/plugins-CZAmecCu.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-D9ShBm-B.js",
 "./assets/price-book-D0pa9j_A.js",
 "./assets/priceBookStore-BNeEk77a.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-wKsZNHiM.js",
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
 "./assets/shopViews-DXyN6i3K.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-RSrRq1-t.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-VjdYl11o.js",
 "./assets/syncRun-JHJx7Wqh.js",
 "./assets/syncStatus-BnN4cDPq.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-Br4H6BeE.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-x7R6adgm.js",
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
