// CabinetCAD 0.7.334: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.334-fc90a9c5";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-9NuqGiEu.js",
 "./assets/AccessoryPicker-1XFUVKza.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BX9-KBhe.js",
 "./assets/ArrangeTools-oWtmXOBv.js",
 "./assets/AssistantPanel-BGA52rDd.js",
 "./assets/BackupPlace-CMBk6Qda.js",
 "./assets/BallparkDialog-BLRHlh4z.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DQWP7Tzu.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-B-NpQUqn.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BctesGAG.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DHnLFMlK.js",
 "./assets/CabinetDrawing-BFQf9bGN.js",
 "./assets/CabinetParts-CZvmaRaI.js",
 "./assets/CadImport-8flb6pkj.js",
 "./assets/CarveDialog-CtunEbse.js",
 "./assets/CheatSheet-WPAuSbd8.js",
 "./assets/CncPanel-BI62kI4B.js",
 "./assets/CncQuoteDialog-C3REHQGE.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-CYnvy2o8.js",
 "./assets/CommandBox-BMj0swYy.js",
 "./assets/CommunityPanel-Db90_R61.js",
 "./assets/CutListView-DXf8W-2r.js",
 "./assets/CutViewer-ycYTHFa3.js",
 "./assets/DrawerBoxPage-DEcNpC9n.js",
 "./assets/DrawingSet-BYBNAlHE.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CtvHJs8d.js",
 "./assets/FeatureMenu-j9dkFTTp.js",
 "./assets/FitDialog-77fFpBWb.js",
 "./assets/FixtureCard-IcS60pHh.js",
 "./assets/FridgePanelDialog-SxFT6rM5.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CJkvmKgb.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodPage-s-lckfyy.js",
 "./assets/HoodShapes-2o3s1Nn2.js",
 "./assets/InstallPacket-2cGkyAMB.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-DPjfhTJe.js",
 "./assets/IslandBack-CKKF1ux3.js",
 "./assets/JobDetailsBox-CIM4rjpY.js",
 "./assets/LabelSheets-DNqazHxz.js",
 "./assets/MachineSetup-bafSeE1c.js",
 "./assets/MatchOverlay-X_LXvbHu.js",
 "./assets/MaterialSwap-Bf36iWJV.js",
 "./assets/MeasureRoom-BCYTcf_r.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-QsoTEgVv.js",
 "./assets/MoneyViews-7USmlmip.js",
 "./assets/NotComplete-Cq0u2XCT.js",
 "./assets/OrdersView-CwKIQ9q5.js",
 "./assets/PartPicture-Gwr_tVz0.js",
 "./assets/PatternDialog-oul8EiSc.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DrxHW7bl.js",
 "./assets/PurchasePanel-DgeROF4w.js",
 "./assets/QuoteDialog-CPd6AnRi.js",
 "./assets/ReportDialog-xaCHvyO2.js",
 "./assets/RevisionsPanel-BL0SGYBv.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DoqZfo-s.js",
 "./assets/RoomPanel-DcUBpnVt.js",
 "./assets/RoomPlan-C2Ggwhrm.js",
 "./assets/RunSheets-C1BzV3_x.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-D0fS0yS0.js",
 "./assets/SetUpCnc-D6ZFetHC.js",
 "./assets/ShapeCard-Dr8xmFso.js",
 "./assets/ShapeMark-BDcl7xMd.js",
 "./assets/ShopDrawingsDialog-B9WXKAJa.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-Bc_V5joT.js",
 "./assets/ShortcutSheet-D7vr_ZZL.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CU2lR_7b.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DWTtc35D.js",
 "./assets/TallDoorsDialog-DDD7WTXM.js",
 "./assets/WallEditor-CaWaw9Zs.js",
 "./assets/WallElevation-CFmdjmei.js",
 "./assets/WeekView-CtCJ1w6S.js",
 "./assets/WhatYouMake-B-5hFTyA.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-WZWyA7n9.js",
 "./assets/assistant-M-V-eqZo.js",
 "./assets/backupRun-fEi1mDdl.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-P6yqz-G0.js",
 "./assets/bought-cabinets-6qKej1R2.js",
 "./assets/brep-vOe7FaBK.js",
 "./assets/build-sheet-B1J-m0Wf.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CXIneOde.js",
 "./assets/change-order-ho94QhOd.js",
 "./assets/changelog-Dem-E3iT.js",
 "./assets/cnc-DwcZGEcN.js",
 "./assets/commands-BCPaMKSc.js",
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
 "./assets/drawnStockNow-CZuGoE4Y.js",
 "./assets/engine-2QMhvqmy.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-FEVwn4ui.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CZjY-8WA.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-B5mB3S3v.js",
 "./assets/hood-builder-D56oP5sJ.js",
 "./assets/hoodParts-P5KWaht_.js",
 "./assets/host-C32J-NqK.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-ClxjL1rU.js",
 "./assets/interior-C88ju3Tk.js",
 "./assets/island-back-CJ_0jZCj.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-ezx1V-H_.js",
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
 "./assets/node.browser-ANdXt8Tc.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/on-cnc-CWp_Mtga.js",
 "./assets/outlinesOut-Cl5-3Tsm.js",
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
 "./assets/plugin-IBbW2LZQ.js",
 "./assets/plugins-BYg_YRRQ.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-DUTMVZyj.js",
 "./assets/price-gvvH7Of8.js",
 "./assets/priceBookStore-BYr1KfkG.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-CWRVPXV2.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DgXxoAtz.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BRPxuwgS.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-Bi0rMdtO.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-UwNWEYdD.js",
 "./assets/sheets-Bck0kG68.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-BKNcBKxU.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DlItkl3w.js",
 "./assets/sketchExport-BccSsddY.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-9Vo1c0b7.js",
 "./assets/syncRun-BOL6oVX9.js",
 "./assets/syncStatus-TnrMWpDo.js",
 "./assets/template-BYwr5ONz.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-Ga83-rsz.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BzTXzOjF.js",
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
