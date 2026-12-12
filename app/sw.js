// CabinetCAD 0.7.163: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.163-93b46ba0";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-C1vRjUAC.js",
 "./assets/AccessoryPicker-DxTpnmra.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CKQ0YtTD.js",
 "./assets/ArrangeTools-CkYz9bAc.js",
 "./assets/AssistantPanel-CqOFUlkJ.js",
 "./assets/BackupPlace-YDeIBMHV.js",
 "./assets/BallparkDialog-B9fIMTnh.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DOROnzpa.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Dhh2TAjL.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CONmEouQ.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-5Rr-83ub.js",
 "./assets/CabinetDrawing-D3QVj0lv.js",
 "./assets/CabinetParts-DakyI9KE.js",
 "./assets/CadImport-Dw_hxnOY.js",
 "./assets/CarveDialog-CCdm3iw-.js",
 "./assets/CheatSheet-DZk37CIW.js",
 "./assets/CncPanel-B0Jd7ngv.js",
 "./assets/CncQuoteDialog-BXa2dMYQ.js",
 "./assets/CncZonePage-B1nkdyte.css",
 "./assets/CncZonePage-JyfjL5hZ.js",
 "./assets/CommandBox-DIc48Tsa.js",
 "./assets/CommunityPanel-C0qTpIVB.js",
 "./assets/CutListView-DeSWGBo9.js",
 "./assets/CutViewer-B0FdIFYo.js",
 "./assets/DrawerBoxPage-DdetL1oQ.js",
 "./assets/DrawingSet-C6XC66A1.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Dsvjbt64.js",
 "./assets/FeatureMenu-DTiSomVa.js",
 "./assets/FitDialog-B8Fm110a.js",
 "./assets/FixtureCard-DSa2p91J.js",
 "./assets/FridgePanelDialog-BQMhzaGu.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-Dqc-S-fD.js",
 "./assets/HoodPage-C2HL3NWI.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-bEuerrG9.js",
 "./assets/InteriorEditor-AWK9wfwa.js",
 "./assets/JobDetailsBox-D80ZKlZZ.js",
 "./assets/LabelSheets-Bl7qjcZb.js",
 "./assets/MachineSetup-B8Q9O_T1.js",
 "./assets/MatchOverlay-DhGfnTDr.js",
 "./assets/MaterialSwap-ucZ5nEwH.js",
 "./assets/MeasureRoom-B2HWXrhc.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DmYDtebH.js",
 "./assets/MoneyViews-VGElObJB.js",
 "./assets/NotComplete-BEUTLf6D.js",
 "./assets/OrdersView-BNXsy-Jg.js",
 "./assets/PartPicture-wGSB34Rx.js",
 "./assets/PatternDialog-C-wFJTCc.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DYjAaHVk.js",
 "./assets/PurchasePanel-DbU_nwdr.js",
 "./assets/QuoteDialog-BMTlTv_S.js",
 "./assets/ReportDialog-xgo4z3oc.js",
 "./assets/RevisionsPanel-zB9u5yxK.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CFWXzKUt.js",
 "./assets/RoomPanel-DHsJhrb5.js",
 "./assets/RoomPlan-AZlake2Q.js",
 "./assets/RunSheets-DmoQdPni.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-mcWmMrL8.js",
 "./assets/SetUpCnc-BGvmlO3w.js",
 "./assets/ShapeCard-CbluEQUF.js",
 "./assets/ShapeMark-DdfSypc9.js",
 "./assets/ShopDrawingsDialog-Dj9uyDe_.js",
 "./assets/ShopFloor-DDOBofTc.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-B5JNgaJq.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-YJmStxTO.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-D6FpjwEE.js",
 "./assets/TallDoorsDialog-9nqWCuEo.js",
 "./assets/WallEditor-CtmjNz5b.js",
 "./assets/WallElevation-qGZU0ayF.js",
 "./assets/WeekView-BNh8QGSK.js",
 "./assets/WhatYouMake-dqvVRsYE.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-QHWHDXNy.js",
 "./assets/backupRun-BJwjtl9T.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-B75ByqVf.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DhLGlTS8.js",
 "./assets/change-order-eaq1vBR4.js",
 "./assets/changelog-45Q5ydXO.js",
 "./assets/cnc-BH4k4uJx.js",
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
 "./assets/drawnStockNow-CSIeVZyB.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-B88-6Cnd.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-DztnSsry.js",
 "./assets/index-7i1q4_Hb.js",
 "./assets/index-CePtevQ4.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BSdYsA9c.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DbYexeTx.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-BB5nYpdM.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CIBoy4Ri.js",
 "./assets/outlinesOut-Dcjr4Odh.js",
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
 "./assets/plugins-DxNMgrrn.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-D0Bi-jn8.js",
 "./assets/price-book-C0srba5h.js",
 "./assets/priceBookStore-CU57YjWy.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DI65HC4T.js",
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
 "./assets/shopViews-DLG_PQJm.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-fdviwHlJ.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Bmfw1d_c.js",
 "./assets/syncRun-BwZ0L11u.js",
 "./assets/syncStatus-YwhBvsdu.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-Bcl3pQf8.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Ca1_gR6G.js",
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
