// CabinetCAD 0.7.125: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.125-0b7f4450";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-5a4nujy_.js",
 "./assets/AccessoryPicker-DPYmKeEK.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BbrQUMFo.js",
 "./assets/ArrangeTools-OPZqwHF7.js",
 "./assets/AssistantPanel-CHG9JUKZ.js",
 "./assets/BackupPlace-Bp5f0QR9.js",
 "./assets/BallparkDialog-DFjWI0Ra.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Caov9-WW.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DH7Pt4ZK.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-B4RgX1We.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DxGnks8s.js",
 "./assets/CabinetDrawing-BzdkMn6h.js",
 "./assets/CabinetParts-CbrsIPxc.js",
 "./assets/CadImport-DtxE-tee.js",
 "./assets/CarveDialog-B011A7j-.js",
 "./assets/CheatSheet-CppZilW5.js",
 "./assets/CncPanel-Hwd1LzY-.js",
 "./assets/CncQuoteDialog-CYl9nulM.js",
 "./assets/CommandBox-DnQFqeUx.js",
 "./assets/CommunityPanel-BOnnwAlq.js",
 "./assets/CutListView-CLlS21nh.js",
 "./assets/CutViewer-CP3oJ_QT.js",
 "./assets/DrawerBoxPage-CGiUn7Jn.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-CK2VWkxx.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-NN4j2Xc0.js",
 "./assets/FeatureMenu-BFlOOMeE.js",
 "./assets/FitDialog-D0imlo-O.js",
 "./assets/FixtureCard-Bq6M3ZCh.js",
 "./assets/FridgePanelDialog-DW-MUxeV.js",
 "./assets/HardwarePicker-8sZknj4N.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-BFrjFNYi.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-D3peHXhP.js",
 "./assets/InteriorEditor-CqDu4Lz3.js",
 "./assets/JobDetailsBox-cas0yrSE.js",
 "./assets/LabelSheets-BPdiBIr1.js",
 "./assets/MachineSetup-BbfTpdv2.js",
 "./assets/MatchOverlay--FqawtSp.js",
 "./assets/MaterialSwap-BvVLlo9g.js",
 "./assets/MeasureRoom-BNTiEGXb.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BqFZnSnN.js",
 "./assets/MoneyViews-Dih3iImp.js",
 "./assets/NotComplete-BQi0b9w9.js",
 "./assets/OrdersView-Chm-_Te0.js",
 "./assets/PartPicture-a-dBhSK-.js",
 "./assets/PatternDialog-CtsfbGQn.js",
 "./assets/Photos-2O0I99AN.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-BoWR1bF_.js",
 "./assets/QuoteDialog-OeS7oakN.js",
 "./assets/ReportDialog-BWSk5DFT.js",
 "./assets/RevisionsPanel-DzOiAeqJ.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-uPijULCj.js",
 "./assets/RoomPanel-DY4qh5wI.js",
 "./assets/RoomPlan-C97Od5bS.js",
 "./assets/RunSheets-DiI9vjJY.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BPKgWIMi.js",
 "./assets/SetUpCnc-DScuOCC2.js",
 "./assets/ShapeCard-DlV6Fw-f.js",
 "./assets/ShapeMark-CAF86AC6.js",
 "./assets/ShopDrawingsDialog-DnlxoTyL.js",
 "./assets/ShopFloor-BoIYRXF3.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-b20YnD70.js",
 "./assets/SignOffDialog-BUHHoMZX.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CBvaTPrl.js",
 "./assets/TallDoorsDialog-Yir_kG53.js",
 "./assets/WallEditor-Dajsq_Mc.js",
 "./assets/WallElevation-Dn-70iu4.js",
 "./assets/WeekView-BZZxIVq8.js",
 "./assets/WhatYouMake-IUp7EXrP.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-Chtao6nI.js",
 "./assets/backupRun-B1znVqPx.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-CektoN9L.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DjUzGX40.js",
 "./assets/change-order-H-ZDIte0.js",
 "./assets/changelog-BUtVecjV.js",
 "./assets/cnc-BCvsn2zS.js",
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
 "./assets/drawnStockNow-DUnzuqg_.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CIxuCq86.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-BHoxJHDQ.js",
 "./assets/index-BnYf91Ss.css",
 "./assets/index-CKA80PDP.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-CE96yDOB.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-D0f5zi_u.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-Dm6uFFm5.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-_-NyVMRQ.js",
 "./assets/outlinesOut-CnMn18ov.js",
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
 "./assets/plugins-BgGfVBl7.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-C-0v01lF.js",
 "./assets/price-book-C1VziepO.js",
 "./assets/priceBookStore-BvLgLaJ9.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BSGB3V98.js",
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
 "./assets/shopViews-C1-pNm_m.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-Bt_0XdGx.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BOHlYzk3.js",
 "./assets/syncRun-BB6VOvQP.js",
 "./assets/syncStatus-DIN7re0D.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-vD5mDaG8.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Cou5D9hC.js",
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
