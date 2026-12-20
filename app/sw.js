// CabinetCAD 0.7.310: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.310-930414c7";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CU9F760j.js",
 "./assets/AccessoryPicker-aLT1MkeX.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CesdbN73.js",
 "./assets/ArrangeTools-BFmkuwab.js",
 "./assets/AssistantPanel-st_YSQwx.js",
 "./assets/BackupPlace-DodcyUFr.js",
 "./assets/BallparkDialog-Jl_n9Qjy.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-TPhhblvC.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-RXZi9BO8.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BecBebJk.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CFmDWR1C.js",
 "./assets/CabinetDrawing-Bha7c6Xx.js",
 "./assets/CabinetParts-CmAlBjln.js",
 "./assets/CadImport-ZjvBVZYF.js",
 "./assets/CarveDialog-KD8a81uU.js",
 "./assets/CheatSheet-BJxRyZLv.js",
 "./assets/CncPanel-tqTkUeNz.js",
 "./assets/CncQuoteDialog-BWB-kqa7.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-ZTuEdFa0.js",
 "./assets/CommandBox-BZfEvasZ.js",
 "./assets/CommunityPanel-CBW9bfKa.js",
 "./assets/CutListView-BUqkT6An.js",
 "./assets/CutViewer-Dzf4Lu4P.js",
 "./assets/DrawerBoxPage-DUuiLKei.js",
 "./assets/DrawingSet-CudQ5Tl7.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BQvbbbw1.js",
 "./assets/FeatureMenu-C2ar9zPk.js",
 "./assets/FitDialog-B3ISXJ6U.js",
 "./assets/FixtureCard-BzgjXotK.js",
 "./assets/FridgePanelDialog-D0hgYd6E.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-hFDSWcv5.js",
 "./assets/HoodPage-CM1Y6lMT.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DHge2BJZ.js",
 "./assets/InteriorEditor-BdVwCTrX.js",
 "./assets/IslandBack-DOUgBgEu.js",
 "./assets/JobDetailsBox-B17HbK3S.js",
 "./assets/LabelSheets-SFQNnX6d.js",
 "./assets/MachineSetup-p4BYopTL.js",
 "./assets/MatchOverlay-DCpPlMSQ.js",
 "./assets/MaterialSwap-fvBlX7OJ.js",
 "./assets/MeasureRoom-Cy0homIB.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DGDmFbj-.js",
 "./assets/MoneyViews-B65AVSuz.js",
 "./assets/NotComplete-Cf-sQNdJ.js",
 "./assets/OrdersView-Qtv45S6N.js",
 "./assets/PartPicture-CbuATe8e.js",
 "./assets/PatternDialog-20__kFkr.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DZkKFQna.js",
 "./assets/PurchasePanel-rkiivObF.js",
 "./assets/QuoteDialog-B1512lLv.js",
 "./assets/ReportDialog-CJpquJOI.js",
 "./assets/RevisionsPanel-lEW9NCJC.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-SAubltAy.js",
 "./assets/RoomPanel-CE3I0boh.js",
 "./assets/RoomPlan-DfDJv44c.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-yFvgUgBV.js",
 "./assets/SawPlanView-3He6OhC2.js",
 "./assets/SetUpCnc-CKY6wx14.js",
 "./assets/ShapeCard-CoPHskub.js",
 "./assets/ShapeMark-CyhSH0x2.js",
 "./assets/ShopDrawingsDialog-DxqxgNMb.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-CUHrIx34.js",
 "./assets/ShortcutSheet-De3nVOiE.js",
 "./assets/SignOffDialog-BGZ4zeXp.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DhtO5zNv.js",
 "./assets/TallDoorsDialog-ggHrVsMX.js",
 "./assets/WallEditor-23n7Dgwg.js",
 "./assets/WallElevation-Dpl8j_uZ.js",
 "./assets/WeekView-DoKHAxb_.js",
 "./assets/WhatYouMake-KjOxMAi7.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-D3m3xia5.js",
 "./assets/backupRun-DdI1Tb9v.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/bought-cabinets-thcVDeUK.js",
 "./assets/brep-vOe7FaBK.js",
 "./assets/build-sheet-B1J-m0Wf.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BSyr3tGd.js",
 "./assets/change-order-fAusmNNs.js",
 "./assets/changelog-o-oB25D1.js",
 "./assets/cnc-Nt1P2k73.js",
 "./assets/commands-D2NAO5YS.js",
 "./assets/commands-DVQpMkMj.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CACzDPau.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-C2fYDRIG.js",
 "./assets/drawer-box-NIy_ZzNK.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DR_hmiZH.js",
 "./assets/engine-2QMhvqmy.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-itFVwBJu.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CZjY-8WA.js",
 "./assets/generic-machine-Bz8imcts.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CVb_RzO7.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-DOlgRxPU.js",
 "./assets/host-BdJXo5cZ.js",
 "./assets/index-BpXpJTvI.js",
 "./assets/index-H7FC4xlj.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/island-back-DAwvnjcg.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-By_C_JJl.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-7N5DKn6G.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Ckl3HsM7.js",
 "./assets/model-ZPbDWwef.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-BXENNh8m.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/on-cnc-CWp_Mtga.js",
 "./assets/outlinesOut-BhXpYriG.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-C2kg8dtp.js",
 "./assets/photos-B_QqPMeG.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-CtnventD.js",
 "./assets/plugins-C0hY5yic.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-4ONjXdYH.js",
 "./assets/price-book-BsIKf7k2.js",
 "./assets/priceBookStore-BmwfsA5N.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BT8y14aV.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BRPxuwgS.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-Cj-W3aN1.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-UwNWEYdD.js",
 "./assets/sheets-CAQ-uwOk.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-BKNcBKxU.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DlItkl3w.js",
 "./assets/sketchExport-BYDqybYt.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-B0vRpe7-.js",
 "./assets/syncRun-DNAC16Cx.js",
 "./assets/syncStatus-D8rVD-x-.js",
 "./assets/template-Ci7IqvvT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-DntO0cg3.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DnmueRbA.js",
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
