// CabinetCAD 0.7.378: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.378-d86ce9b3";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-C6nWQXRn.js",
 "./assets/AccessoryPicker-CgjT6Len.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DFZm4f5e.js",
 "./assets/ArrangeTools-CWAjaa5S.js",
 "./assets/AssistantPanel-Dutx9HJK.js",
 "./assets/BackupPlace-CgBMc7AE.js",
 "./assets/BallparkDialog-CZSrRj9S.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DydMLU4w.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BU-7Civ0.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-C63WgyfF.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-NU9mLH8t.js",
 "./assets/CabinetDrawing-DRl1gHxq.js",
 "./assets/CabinetParts-DQIumtCM.js",
 "./assets/CadImport-n88rNvjt.js",
 "./assets/CarveDialog-CoCDBqmc.js",
 "./assets/CheatSheet-fif9tTWJ.js",
 "./assets/CncPanel-k8iTArDH.js",
 "./assets/CncQuoteDialog-B7QTm2PN.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DP3yh7OS.js",
 "./assets/CommandBox-Cst9fGAB.js",
 "./assets/CommunityPanel-XWfSh6Wv.js",
 "./assets/CutListView-DxD2Qwn1.js",
 "./assets/CutViewer-Dwghvfg5.js",
 "./assets/DrawerBoxPage-HCCD3jzQ.js",
 "./assets/DrawingSet-BWE7eaTY.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BY_YxSpp.js",
 "./assets/FeatureMenu-1ByLQqOQ.js",
 "./assets/FitDialog-D0xL08L1.js",
 "./assets/FixtureCard-DIr-KB4H.js",
 "./assets/FridgePanelDialog-BXWD1yys.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CQKTh6ah.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodPage-hdfdzuPC.js",
 "./assets/HoodShapes-Cm9h_-Zd.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-Dh-8DvS-.js",
 "./assets/InteriorEditor-CKqtdXPJ.js",
 "./assets/IslandBack-GY9MGZ6e.js",
 "./assets/JobDetailsBox-BI7HzPTn.js",
 "./assets/LabelSheets-CR9KKz0N.js",
 "./assets/MachineSetup-DA3n8G9a.js",
 "./assets/MatchOverlay-DUP6hpiz.js",
 "./assets/MaterialSwap-DX20LLHu.js",
 "./assets/MeasureRoom-BZB8IFwM.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-csFpAacq.js",
 "./assets/MoneyViews-D91ySK-t.js",
 "./assets/NotComplete-BKeyhP3o.js",
 "./assets/OrdersView-DE89rOXV.js",
 "./assets/PartPicture-TwrgOgmv.js",
 "./assets/PatternDialog-CmIgbNh7.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CjY5PCY5.js",
 "./assets/PurchasePanel-CuWUsjeD.js",
 "./assets/QuoteDialog-Cy7ijot6.js",
 "./assets/ReportDialog-DX-kKpDh.js",
 "./assets/RevisionsPanel-CWyWc_wL.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CYQwJeN5.js",
 "./assets/RoomPanel-BzuxWFZ4.js",
 "./assets/RoomPlan-B7SR4laQ.js",
 "./assets/RunSheets-DbzYnr62.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-KdD9jpsK.js",
 "./assets/SetUpCnc-D0QFI7xl.js",
 "./assets/ShapeCard-BcCgaBqr.js",
 "./assets/ShapeMark-RQJ3Kxm1.js",
 "./assets/ShopDrawingsDialog-BXoH5-hl.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-C3tzG7Dv.js",
 "./assets/ShortcutSheet-BgWdicLK.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-C8_yJOgB.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-C5_6q0qT.js",
 "./assets/TallDoorsDialog-CGUjah3j.js",
 "./assets/WallEditor-CC6l7mE5.js",
 "./assets/WallElevation-DeapjrjL.js",
 "./assets/WeekView-D-Mc-6RR.js",
 "./assets/WhatYouMake-CDKDCU9h.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-DJft3vve.js",
 "./assets/assistant-CkRKV6dr.js",
 "./assets/backupRun-BUA400GL.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-DGY9Cmuv.js",
 "./assets/bought-cabinets-9kbclpkd.js",
 "./assets/brep-Da73yCqr.js",
 "./assets/build-sheet-C-T5jmux.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BXfNFWbr.js",
 "./assets/change-order-CYQ3cVik.js",
 "./assets/changelog-DO_VnniR.js",
 "./assets/cnc-C-vgr8_O.js",
 "./assets/commands-BpxGzTaW.js",
 "./assets/commands-CBXeKrJ5.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CACzDPau.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DEZpPXka.js",
 "./assets/drawer-box-NIy_ZzNK.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DEGCFdKQ.js",
 "./assets/engine-CmC_RwQJ.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-oV311APO.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BeB_2N3v.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Dv9babku.js",
 "./assets/hood-builder-DMe6Wr3r.js",
 "./assets/hoodParts-Bj9kvKaf.js",
 "./assets/host-COIBuHkq.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-8c3wCw0f.js",
 "./assets/interior-DNDmuGKF.js",
 "./assets/island-back-DZvX8HGv.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-DQZsYnT8.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BDOYQLOD.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-CrfGLboL.js",
 "./assets/model-CK2ZvaKZ.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CjhBnj3q.js",
 "./assets/on-cnc-BS28GTPB.js",
 "./assets/outlinesOut-DgrI7JLn.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-DZopIVNk.js",
 "./assets/photos-BYIG1mmn.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-Bkokt1_6.js",
 "./assets/plugin-CwnnEnA5.js",
 "./assets/plugins-D2-09lkL.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DTmC42Zh.js",
 "./assets/price-book-DwywaahG.js",
 "./assets/priceBookStore-Cz6UGmcE.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-CuWIA53R.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-19eZj-Io.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BzEh8h3D.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-C4TyEhTn.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-uMjjjxQP.js",
 "./assets/sheets-iZo4CdpB.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DxDILyww.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-sv0ZDR6J.js",
 "./assets/sketchExport-6bFDYhdd.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-C-UgUvik.js",
 "./assets/syncRun-CBBG8r3B.js",
 "./assets/syncStatus-DuvX6lUu.js",
 "./assets/template-BSiJVWGk.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-CLjRBhTG.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CnyqKNHh.js",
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
