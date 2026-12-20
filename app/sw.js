// CabinetCAD 0.7.303: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.303-96726cc0";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CrScdFpJ.js",
 "./assets/AccessoryPicker-CdTU0ODB.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-r-_MNQ7M.js",
 "./assets/ArrangeTools-tYgquiVx.js",
 "./assets/AssistantPanel-BHj8oNos.js",
 "./assets/BackupPlace-Bf0GuI0x.js",
 "./assets/BallparkDialog-T3_p5KVB.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CupA_nD9.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-QDmh73XN.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-EeURMs8_.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-7-8t52g5.js",
 "./assets/CabinetDrawing-DraAJscE.js",
 "./assets/CabinetParts-Dlwu-uoR.js",
 "./assets/CadImport-B8g_dzDY.js",
 "./assets/CarveDialog-XxYwJwQC.js",
 "./assets/CheatSheet-CknhDLqM.js",
 "./assets/CncPanel-CX_ikhUu.js",
 "./assets/CncQuoteDialog-DAORlKDH.js",
 "./assets/CncZonePage-B5Ptsg6N.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CommandBox-DCxaoQVL.js",
 "./assets/CommunityPanel-DjiFMFNq.js",
 "./assets/CutListView-D97rib4j.js",
 "./assets/CutViewer-CvwfaXHd.js",
 "./assets/DrawerBoxPage-C4B0PiaD.js",
 "./assets/DrawingSet-BNC5LXj0.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CY1Q_rYA.js",
 "./assets/FeatureMenu-DG6HI5-y.js",
 "./assets/FitDialog-DvN48-wp.js",
 "./assets/FixtureCard-CR6AnSUS.js",
 "./assets/FridgePanelDialog-BVlagRuw.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-BYCC3VP2.js",
 "./assets/HoodPage-DKdStlrP.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-CpQWJxZK.js",
 "./assets/InteriorEditor-DjX7ToGW.js",
 "./assets/IslandBack-DbLbrAcv.js",
 "./assets/JobDetailsBox-Cj2337__.js",
 "./assets/LabelSheets-BhYuTmrP.js",
 "./assets/MachineSetup-h-AVz7m5.js",
 "./assets/MatchOverlay-rFEp7vLF.js",
 "./assets/MaterialSwap-Df_GCU9q.js",
 "./assets/MeasureRoom-CHk7tODf.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-CG0kkPXm.js",
 "./assets/MoneyViews-CJxzaEcW.js",
 "./assets/NotComplete-HXa8ASC7.js",
 "./assets/OrdersView-V8QUW4nu.js",
 "./assets/PartPicture-BwDuson0.js",
 "./assets/PatternDialog-CoVuwYtf.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BKGvhhXr.js",
 "./assets/PurchasePanel-2AnZjb3C.js",
 "./assets/QuoteDialog-C6x6Muzj.js",
 "./assets/ReportDialog-COnETEq7.js",
 "./assets/RevisionsPanel-BRO1YCOa.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-COikHqe5.js",
 "./assets/RoomPanel-m_okEJAK.js",
 "./assets/RoomPlan-ZIhpOapq.js",
 "./assets/RunSheets-BofoVrK9.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-uf81dqAh.js",
 "./assets/SetUpCnc-DTmLIa9i.js",
 "./assets/ShapeCard-DubCQSOd.js",
 "./assets/ShapeMark-liaDe6u-.js",
 "./assets/ShopDrawingsDialog-CjYPj68w.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-C7LkbBXG.js",
 "./assets/ShortcutSheet-lITxfNA5.js",
 "./assets/SignOffDialog-4dDmYSOs.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-Bf4UjkA8.js",
 "./assets/TallDoorsDialog-DR9mRyID.js",
 "./assets/WallEditor-DaE1VF4B.js",
 "./assets/WallElevation-CY-zIwqH.js",
 "./assets/WeekView-B3dmdAGN.js",
 "./assets/WhatYouMake-BQdVM7Ot.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-CjG1O9GT.js",
 "./assets/back-side--QJUDEeB.js",
 "./assets/backupRun-DUCLsZno.js",
 "./assets/bad-spots-BYX8Sk7N.js",
 "./assets/bought-cabinets-DLYCiwRV.js",
 "./assets/brep-vOe7FaBK.js",
 "./assets/build-sheet-B1J-m0Wf.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-Dxogl2DQ.js",
 "./assets/change-order-DlGgLnaa.js",
 "./assets/changelog-BINwaqFh.js",
 "./assets/cnc-UU1tYTqK.js",
 "./assets/commands-Bg18gYgA.js",
 "./assets/commands-D2NAO5YS.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-XPloVZup.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-C2fYDRIG.js",
 "./assets/drawer-box-NIy_ZzNK.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-CfcsNvKB.js",
 "./assets/engine-2QMhvqmy.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-D1tk8PA5.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CZjY-8WA.js",
 "./assets/generic-machine-Bz8imcts.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DtAB3Yt_.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-Cb4MQY4U.js",
 "./assets/index-DIbXAc3x.js",
 "./assets/index-DjYnn4Ld.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-rKLL0-5u.js",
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
 "./assets/node.browser-D80uHYx0.js",
 "./assets/outlinesOut-BV8CkG4f.js",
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
 "./assets/plugins-DtTfQGZf.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-QDZiTZ_g.js",
 "./assets/price-book-BrJ0ZhU5.js",
 "./assets/priceBookStore-BwSDPTCM.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-2Szffilt.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BRPxuwgS.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-UwNWEYdD.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-BKNcBKxU.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DlItkl3w.js",
 "./assets/sketchExport-BoF3KGMh.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-YBN4xyKa.js",
 "./assets/syncRun-Dh8jDA5t.js",
 "./assets/syncStatus-FCwJ5xMj.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-B5jTSTBE.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BWlgRX3O.js",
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
