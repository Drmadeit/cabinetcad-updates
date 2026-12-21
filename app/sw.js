// CabinetCAD 0.7.326: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.326-d399bcfd";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DKN-Lk7i.js",
 "./assets/AccessoryPicker-DVTorSaJ.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DLjczTKf.js",
 "./assets/ArrangeTools-J3H_V2jx.js",
 "./assets/AssistantPanel-BiPQ4ykm.js",
 "./assets/BackupPlace-CSIsbFCx.js",
 "./assets/BallparkDialog-YdPZ2gEz.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-RcEUtSfe.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-gCKfl2UT.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BukvvJgG.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CYSHtD-5.js",
 "./assets/CabinetDrawing-rI5tYcvS.js",
 "./assets/CabinetParts-BVW4SszA.js",
 "./assets/CadImport-wTyUWnIR.js",
 "./assets/CarveDialog-Cl81KM9g.js",
 "./assets/CheatSheet-CqJRgAjj.js",
 "./assets/CncPanel-C49wHeWZ.js",
 "./assets/CncQuoteDialog-STxBZqoP.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DVzClovK.js",
 "./assets/CommandBox-BtuWG5oY.js",
 "./assets/CommunityPanel-CEj2RFMH.js",
 "./assets/CutListView-pmi5cMrK.js",
 "./assets/CutViewer-RU5JJHzt.js",
 "./assets/DrawerBoxPage-I0byCjpq.js",
 "./assets/DrawingSet-CJheg_4K.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-B552udje.js",
 "./assets/FeatureMenu-DmgX8fiT.js",
 "./assets/FitDialog-Fb8SCWYC.js",
 "./assets/FixtureCard-BsupHxLc.js",
 "./assets/FridgePanelDialog-YhLggNxE.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CDHQx_Zu.js",
 "./assets/HoodPage-DO6Ir2MM.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Ba85eMDp.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-D09XMSMO.js",
 "./assets/IslandBack-C2ZWQn5z.js",
 "./assets/JobDetailsBox-B7h9N9kV.js",
 "./assets/LabelSheets-CdC75ChN.js",
 "./assets/MachineSetup-CRi7HuJC.js",
 "./assets/MatchOverlay-7H94Tntu.js",
 "./assets/MaterialSwap-nI6kZE0o.js",
 "./assets/MeasureRoom-Dvwkbu_4.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DcYtJ3A3.js",
 "./assets/MoneyViews-C2vBwshX.js",
 "./assets/NotComplete-BTLSU6kH.js",
 "./assets/OrdersView-CkTFPzFq.js",
 "./assets/PartPicture-BUhqEPRI.js",
 "./assets/PatternDialog-BXeW5wiy.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DNBHIwlm.js",
 "./assets/PurchasePanel-CG06v26k.js",
 "./assets/QuoteDialog-DIILGCSN.js",
 "./assets/ReportDialog-CJ4bdBaX.js",
 "./assets/RevisionsPanel-Ce09f97y.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DJ-hrm9C.js",
 "./assets/RoomPanel-DYIZm7VJ.js",
 "./assets/RoomPlan-4HipLVo5.js",
 "./assets/RunSheets-De5L-BIg.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Cbwpk71g.js",
 "./assets/SetUpCnc-R2_R81k5.js",
 "./assets/ShapeCard-DMfHrqub.js",
 "./assets/ShapeMark-Doojtvbx.js",
 "./assets/ShopDrawingsDialog-BL9igU1P.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-Eh-LJGN8.js",
 "./assets/ShortcutSheet-CwpQaga9.js",
 "./assets/SignOffDialog-B1sYt5La.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-C4hyJKAs.js",
 "./assets/TallDoorsDialog-Bzx_REVS.js",
 "./assets/WallEditor-Qzdw-ZEe.js",
 "./assets/WallElevation-CxrRC_xW.js",
 "./assets/WeekView-BIWWTnTi.js",
 "./assets/WhatYouMake-eqKA69ZO.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-DKSRtcEQ.js",
 "./assets/assistant-DpY6v8UQ.js",
 "./assets/backupRun-Cbf6FvNc.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-C6a4l4RV.js",
 "./assets/bought-cabinets-thcVDeUK.js",
 "./assets/brep-vOe7FaBK.js",
 "./assets/build-sheet-B1J-m0Wf.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CStp4UaC.js",
 "./assets/change-order-BAlcciU2.js",
 "./assets/changelog-e99TKT5F.js",
 "./assets/cnc-lpervZ-l.js",
 "./assets/commands-D2NAO5YS.js",
 "./assets/commands-DTf_SVjX.js",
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
 "./assets/drawnStockNow-BY5Hp1Fm.js",
 "./assets/engine-2QMhvqmy.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-CbCG3w9l.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CZjY-8WA.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BMN3AlqP.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-Bdft9x-G.js",
 "./assets/host-CStGTJF-.js",
 "./assets/index-CmmbnZED.js",
 "./assets/index-D3iO9RL-.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/island-back-lQKKmALI.js",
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
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-mWfA4gey.js",
 "./assets/on-cnc-CWp_Mtga.js",
 "./assets/outlinesOut-b1phZUxn.js",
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
 "./assets/plugin-DrmiPVRe.js",
 "./assets/plugins-9hFfGBnQ.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-YFWrnSFE.js",
 "./assets/price-book-BpO_kDyG.js",
 "./assets/priceBookStore-DGtpakSX.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-B3ogAvrS.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-C1xJe3Bo.js",
 "./assets/quote-record-FCze6XsM.js",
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
 "./assets/sheets-DAJze4JH.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-BKNcBKxU.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DlItkl3w.js",
 "./assets/sketchExport-AFOgoH9g.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BDoUzv8a.js",
 "./assets/syncRun-CFOlrbA7.js",
 "./assets/syncStatus-BUi_3feV.js",
 "./assets/template-Ci7IqvvT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-B9Cf7LJY.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-B36kDrRl.js",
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
