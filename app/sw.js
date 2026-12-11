// CabinetCAD 0.7.144: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.144-610233ee";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DraZ1aa9.js",
 "./assets/AccessoryPicker-DU_JKcQh.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-Dpj7Gh6x.js",
 "./assets/ArrangeTools-BD4Sw69C.js",
 "./assets/AssistantPanel-D1LjxUwA.js",
 "./assets/BackupPlace-BZd1oEdl.js",
 "./assets/BallparkDialog-5Gh1BwRk.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-C6vu_EZ6.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Jn5B6qvZ.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BkktSpfn.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CSRAI5NJ.js",
 "./assets/CabinetDrawing-DagTG2Qq.js",
 "./assets/CabinetParts-HP5lC2yf.js",
 "./assets/CadImport-B9tJbB3f.js",
 "./assets/CarveDialog-h_6r_ZhG.js",
 "./assets/CheatSheet-CGvy0kUh.js",
 "./assets/CncPanel-DgNfVBGH.js",
 "./assets/CncQuoteDialog-CZo7_5UL.js",
 "./assets/CncZonePage-8gH4HWOO.css",
 "./assets/CncZonePage-CxaAp1Vj.js",
 "./assets/CommandBox-yw1UNQ5_.js",
 "./assets/CommunityPanel-slr-0gGV.js",
 "./assets/CutListView-BavHBvKf.js",
 "./assets/CutViewer-WcpS4LE5.js",
 "./assets/DrawerBoxPage-gljdGqHM.js",
 "./assets/DrawingSet-CEGzVA5-.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DXEZAw5b.js",
 "./assets/FeatureMenu-ksdlh-l2.js",
 "./assets/FitDialog-DiUfvxzP.js",
 "./assets/FixtureCard-lsVZasEK.js",
 "./assets/FridgePanelDialog-Cq6j8dky.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DcgYW2uz.js",
 "./assets/HoodPage-B8Hd-9Gl.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-NBvyK02J.js",
 "./assets/InteriorEditor-Cx7wty4U.js",
 "./assets/JobDetailsBox-BE82V8Io.js",
 "./assets/LabelSheets-BsI8mssm.js",
 "./assets/MachineSetup-i4ERw1Ce.js",
 "./assets/MatchOverlay-ywvI4BWG.js",
 "./assets/MaterialSwap-u54RU8wd.js",
 "./assets/MeasureRoom-BQYRJ5jt.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BHLuz0CU.js",
 "./assets/MoneyViews-WoWbI6Ci.js",
 "./assets/NotComplete-DzLKHEkI.js",
 "./assets/OrdersView-CSkx1iSV.js",
 "./assets/PartPicture-CICZaBlG.js",
 "./assets/PatternDialog-ACBeAlJz.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DX5UB0SB.js",
 "./assets/PurchasePanel-Df4QsRcW.js",
 "./assets/QuoteDialog-BpIkCP4y.js",
 "./assets/ReportDialog-8GV495bh.js",
 "./assets/RevisionsPanel-_Qm2aJJ7.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-C2Ygzgwx.js",
 "./assets/RoomPanel-CqyFRKOS.js",
 "./assets/RoomPlan-X-GcPG67.js",
 "./assets/RunSheets-DtAhVOga.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BZ9JOosJ.js",
 "./assets/SetUpCnc-CI2DHRY7.js",
 "./assets/ShapeCard-Brfz_ahV.js",
 "./assets/ShapeMark-Dnh5Wwy5.js",
 "./assets/ShopDrawingsDialog-CU77VVk8.js",
 "./assets/ShopFloor-BFwIk413.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-DLvTRNWx.js",
 "./assets/SignOffDialog-B3SL09e5.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-Dx_v_ogE.js",
 "./assets/TallDoorsDialog-Weu9URQF.js",
 "./assets/WallEditor-BgKz4zCV.js",
 "./assets/WallElevation-CIZSWMHd.js",
 "./assets/WeekView-DN97KT9B.js",
 "./assets/WhatYouMake-CEcXzMBO.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-ByVHzqK5.js",
 "./assets/backupRun-B_FXqCmd.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-rI4AAj9P.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-5blFqkPD.js",
 "./assets/change-order-BukgKJ1W.js",
 "./assets/changelog-JHYuimf2.js",
 "./assets/cnc-B8WGI3qO.js",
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
 "./assets/drawnStockNow-DGOUAaLS.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BJvTi3ZQ.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-CI_5vODw.js",
 "./assets/index-BRrpEy7W.js",
 "./assets/index-CLkXkH_m.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BSdYsA9c.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CrbhgVsT.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-CEEP5OMl.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-Gub5sUXd.js",
 "./assets/outlinesOut-PxXdhy-f.js",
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
 "./assets/plugins-_MYtwrri.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DyDeTMSb.js",
 "./assets/price-book-BYggh5bI.js",
 "./assets/priceBookStore-BcjPSfmo.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DeIPBNAe.js",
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
 "./assets/shopViews-shvR6Hil.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-BfijNR_4.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CwQxYwOd.js",
 "./assets/syncRun-bnqD7hQd.js",
 "./assets/syncStatus-Y2qcSN5a.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-Cflfcwk4.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-B-KzuZEX.js",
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
