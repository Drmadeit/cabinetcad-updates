// CabinetCAD 0.7.320: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.320-0ac211c9";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-8BbEplDz.js",
 "./assets/AccessoryPicker-Cdgj-45r.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BHPBfgBX.js",
 "./assets/ArrangeTools-CDw6-bX2.js",
 "./assets/AssistantPanel-DhWgOLth.js",
 "./assets/BackupPlace-BOXxuxyq.js",
 "./assets/BallparkDialog-BoEY0ytO.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DMlGKf_P.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Ixqh-uwr.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-D9JBQHIt.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-xbV8BiFw.js",
 "./assets/CabinetDrawing-Cz9I-G7z.js",
 "./assets/CabinetParts-DZtKr8Ju.js",
 "./assets/CadImport-CvukTr2C.js",
 "./assets/CarveDialog-Du3r28lN.js",
 "./assets/CheatSheet-Brq6-cl6.js",
 "./assets/CncPanel-40UbBaGq.js",
 "./assets/CncQuoteDialog-CuoVkpd6.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-Bvra1zGB.js",
 "./assets/CommandBox-CXrLN6VZ.js",
 "./assets/CommunityPanel-AgMk3uLJ.js",
 "./assets/CutListView-CwYgoF-z.js",
 "./assets/CutViewer-CbsE6iWH.js",
 "./assets/DrawerBoxPage-C-IWBKXB.js",
 "./assets/DrawingSet-D6gH_MmH.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CgJEoRO-.js",
 "./assets/FeatureMenu-DDrInXiI.js",
 "./assets/FitDialog-D7cbz6vn.js",
 "./assets/FixtureCard-Cc_Q89Hx.js",
 "./assets/FridgePanelDialog-DAT6jGPc.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CjjSm9ms.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodPage-x1XmyH9-.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cg70Jd6r.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-Ufwp1_j5.js",
 "./assets/IslandBack-DyHbhJSF.js",
 "./assets/JobDetailsBox-BMyQKQKK.js",
 "./assets/LabelSheets-BYZToWE3.js",
 "./assets/MachineSetup-QZTYadJl.js",
 "./assets/MatchOverlay-gDSVam6j.js",
 "./assets/MaterialSwap-DoZKcG6y.js",
 "./assets/MeasureRoom-DSL91dEV.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-OK9UMP3j.js",
 "./assets/MoneyViews-y2cxbAyR.js",
 "./assets/NotComplete-DWWCQMMh.js",
 "./assets/OrdersView-DCWe0Git.js",
 "./assets/PartPicture-CS2Fx2Jo.js",
 "./assets/PatternDialog-nWnLP-14.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-C5iZlb72.js",
 "./assets/PurchasePanel-DxxilWv5.js",
 "./assets/QuoteDialog-D7ntolLf.js",
 "./assets/ReportDialog-CYMLJgoC.js",
 "./assets/RevisionsPanel-6rBvTDaj.js",
 "./assets/Room3D-BF0aQp8M.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-BepvFr33.js",
 "./assets/RoomPlan-DERyKl-H.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-qPDszMbL.js",
 "./assets/SawPlanView-Dw27WIBa.js",
 "./assets/SetUpCnc-BBXs39Io.js",
 "./assets/ShapeCard-T2qDRTZO.js",
 "./assets/ShapeMark-BkBmjYRo.js",
 "./assets/ShopDrawingsDialog-DO1pM0dr.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-DTgJ0-Mt.js",
 "./assets/ShortcutSheet-D743EEzL.js",
 "./assets/SignOffDialog-85CswXZC.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CrVKcYB0.js",
 "./assets/TallDoorsDialog-KQMe59U3.js",
 "./assets/WallEditor-QhvuPVRB.js",
 "./assets/WallElevation-CyKRuS5c.js",
 "./assets/WeekView-CbpNl56R.js",
 "./assets/WhatYouMake-DjgypJgZ.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-5f5sKX9t.js",
 "./assets/assistant-DEImNzrw.js",
 "./assets/backupRun-BJEWb32x.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-DDyjpLU7.js",
 "./assets/bought-cabinets-thcVDeUK.js",
 "./assets/brep-vOe7FaBK.js",
 "./assets/build-sheet-B1J-m0Wf.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DtWR9ImO.js",
 "./assets/change-order-Db-FM0gm.js",
 "./assets/changelog-C_-u6jei.js",
 "./assets/cnc-BHfWGS9n.js",
 "./assets/commands-CobatNOk.js",
 "./assets/commands-D2NAO5YS.js",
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
 "./assets/drawnStockNow-Dd8JKlkN.js",
 "./assets/engine-2QMhvqmy.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-DVUYwx5-.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CZjY-8WA.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DihMUx4H.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-OF_gFAQT.js",
 "./assets/host-CtFX4pmT.js",
 "./assets/index-D3iO9RL-.css",
 "./assets/index-qdUP-HK5.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/island-back-Bb3OjTq3.js",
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
 "./assets/node.browser-DjxAAWWD.js",
 "./assets/on-cnc-CWp_Mtga.js",
 "./assets/outlinesOut-Dfu2_roc.js",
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
 "./assets/plugin-DLO0zYiX.js",
 "./assets/plugins-oh6mZbXu.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BJgFGbgc.js",
 "./assets/price-book-pmNc2Ae2.js",
 "./assets/priceBookStore-B2Q_yzvM.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-C64e8dWH.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DUpC5wQO.js",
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
 "./assets/sheets-9tk_phcB.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-BKNcBKxU.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DlItkl3w.js",
 "./assets/sketchExport-Si7b9lWI.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-4DUCVb4a.js",
 "./assets/syncRun-BXsbjJkL.js",
 "./assets/syncStatus-CXmVZ2Cf.js",
 "./assets/template-Ci7IqvvT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-DywMqKev.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DUPEU3Iy.js",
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
