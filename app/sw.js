// CabinetCAD 0.7.161: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.161-132c4af2";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CJqHx4CQ.js",
 "./assets/AccessoryPicker-ClMykAzi.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-B6LPgm2R.js",
 "./assets/ArrangeTools-DOPDHWh6.js",
 "./assets/AssistantPanel-qC1gbaLi.js",
 "./assets/BackupPlace-EevRR85a.js",
 "./assets/BallparkDialog-nYuc4kbP.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-vlYF9iAj.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CNKUGlnq.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Ax-P6n_1.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DbuCWOCc.js",
 "./assets/CabinetDrawing-CBqJECh4.js",
 "./assets/CabinetParts-D-nfgAIl.js",
 "./assets/CadImport-OF7sKfvK.js",
 "./assets/CarveDialog-Dxam9UJD.js",
 "./assets/CheatSheet-C3LXmSnd.js",
 "./assets/CncPanel-BZfALKZ4.js",
 "./assets/CncQuoteDialog-DMD8r0hp.js",
 "./assets/CncZonePage-B1nkdyte.css",
 "./assets/CncZonePage-BLRKbP6q.js",
 "./assets/CommandBox-yUGORnrr.js",
 "./assets/CommunityPanel-BhSgCiPE.js",
 "./assets/CutListView-BPR9ysQ2.js",
 "./assets/CutViewer-qpMxit17.js",
 "./assets/DrawerBoxPage-CbH9qGjp.js",
 "./assets/DrawingSet-BomTFVeR.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-smKCdOSA.js",
 "./assets/FeatureMenu-BoNrTYCa.js",
 "./assets/FitDialog-Udehggfr.js",
 "./assets/FixtureCard-DS2at4G3.js",
 "./assets/FridgePanelDialog-RAyAUAR7.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CI-ga2VJ.js",
 "./assets/HoodPage-BSYlk7Ns.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-yvaxD-Sb.js",
 "./assets/InteriorEditor-BZ92-lVq.js",
 "./assets/JobDetailsBox-CDEnsxwS.js",
 "./assets/LabelSheets-Dp9IBDyz.js",
 "./assets/MachineSetup-IqK9s4Jf.js",
 "./assets/MatchOverlay-ShnJuUfq.js",
 "./assets/MaterialSwap-CbpbOweV.js",
 "./assets/MeasureRoom-BB8XIElR.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DpbeIvhG.js",
 "./assets/MoneyViews-DV2I--KN.js",
 "./assets/NotComplete-DFach2-6.js",
 "./assets/OrdersView-B98-279n.js",
 "./assets/PartPicture-Cl2W5eUr.js",
 "./assets/PatternDialog-C1LsMwT9.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-C6xG9pyT.js",
 "./assets/PurchasePanel-BlYXLAIk.js",
 "./assets/QuoteDialog-3_7B24LT.js",
 "./assets/ReportDialog-8ZON8mdF.js",
 "./assets/RevisionsPanel-B19lJLqs.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-Dd3f-hKi.js",
 "./assets/RoomPanel-D6FqW-jb.js",
 "./assets/RoomPlan-DLoadnc5.js",
 "./assets/RunSheets-BkhfuVUr.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BKO9r7rZ.js",
 "./assets/SetUpCnc-BTpYDE8z.js",
 "./assets/ShapeCard-KqYPyI7w.js",
 "./assets/ShapeMark-DY7luVsm.js",
 "./assets/ShopDrawingsDialog-CjvT1MQz.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShopFloor-rFT2Edsa.js",
 "./assets/ShortcutSheet-Bx1I9UBX.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DLZSLRvA.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-LmxpvqdR.js",
 "./assets/TallDoorsDialog-JlVMhGuC.js",
 "./assets/WallEditor-B_PDxlHP.js",
 "./assets/WallElevation-BIa28nn3.js",
 "./assets/WeekView-O-v7jUDA.js",
 "./assets/WhatYouMake-QCjjquvD.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-B5RnxKVx.js",
 "./assets/backupRun-CftuF-tQ.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-3e_bh2mF.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DmpWPtf8.js",
 "./assets/change-order-DjQsOB4a.js",
 "./assets/changelog-JMndz79W.js",
 "./assets/cnc-CgBnpO1K.js",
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
 "./assets/drawnStockNow-C06YrL2C.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BTJmqk6h.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-lJHR8Rfv.js",
 "./assets/index-4hVNm_la.js",
 "./assets/index-CePtevQ4.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BSdYsA9c.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-TtVoeB4c.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-DH9vcJpp.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-BfDnJsOd.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-80aqaWXL.js",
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
 "./assets/plugins-BK93hoeK.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CwTNG8HR.js",
 "./assets/price-book-CSIR7GnD.js",
 "./assets/priceBookStore-Bvmn86Hv.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BgT3LTU4.js",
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
 "./assets/shopViews-hzBXwE2p.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-wHFnNFae.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Con-VwtX.js",
 "./assets/syncRun-Cb787CF5.js",
 "./assets/syncStatus-C8X5kFCF.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-otmxLjvz.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CkhHnRDB.js",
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
