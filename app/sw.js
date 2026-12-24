// CabinetCAD 0.7.380: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.380-62a39a31";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-Dw0PJZTm.js",
 "./assets/AccessoryPicker-DSfLctR3.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-O7ycvl-n.js",
 "./assets/ArrangeTools-BiE1mimb.js",
 "./assets/AssistantPanel-Cu9VAhAW.js",
 "./assets/BackupPlace-DTV9p-YM.js",
 "./assets/BallparkDialog-B5-bMecO.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-_IjCaX3f.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DrZAzsFy.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-0XSWrHKJ.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DazzHo7H.js",
 "./assets/CabinetDrawing-BL_Uvu6G.js",
 "./assets/CabinetParts-BPb_-3u9.js",
 "./assets/CadImport-BmrJQgdD.js",
 "./assets/CarveDialog-ctrd3eLJ.js",
 "./assets/CheatSheet-DZfP90X9.js",
 "./assets/CncPanel-BzgyP63g.js",
 "./assets/CncQuoteDialog-D5bCIXDF.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-CFUSfLS8.js",
 "./assets/CommandBox-Xl_Mh4SN.js",
 "./assets/CommunityPanel-Cims_CSX.js",
 "./assets/CutListView-CStCZdI7.js",
 "./assets/CutViewer-BSyriDcO.js",
 "./assets/DrawerBoxPage-B-X14K7J.js",
 "./assets/DrawingSet-DyIUnP3-.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-x3WuCfyM.js",
 "./assets/FeatureMenu-CqQF_VUq.js",
 "./assets/FitDialog-DmEeibeh.js",
 "./assets/FixtureCard-Dddg6152.js",
 "./assets/FridgePanelDialog-Ceu8hOlI.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CNsmLDE8.js",
 "./assets/HoodPage-BKYufRY4.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-Cm9h_-Zd.js",
 "./assets/InstallPacket-CKnpLBC4.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-kNyCa3z9.js",
 "./assets/IslandBack-DRyhX6Nt.js",
 "./assets/JobDetailsBox-DxhRtr7o.js",
 "./assets/LabelSheets-BMzJ1if1.js",
 "./assets/MachineSetup-DDazIKQ2.js",
 "./assets/MatchOverlay-CtDO99Sl.js",
 "./assets/MaterialSwap-CGE6u7Sm.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-nGFZvBCr.js",
 "./assets/Model3D-CCrcM5Mb.js",
 "./assets/MoneyViews-CjkMufzj.js",
 "./assets/NotComplete-B6taCTYD.js",
 "./assets/OrdersView-Di3vcud6.js",
 "./assets/PartPicture-CWujMHGx.js",
 "./assets/PatternDialog-D_H2yMwz.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DgOTwZcd.js",
 "./assets/PurchasePanel-DqGELyrO.js",
 "./assets/QuoteDialog-DQa45Xy6.js",
 "./assets/ReportDialog-CFEpgFR7.js",
 "./assets/RevisionsPanel-BJRIZvOb.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DYMxwwkz.js",
 "./assets/RoomPanel-BnQXOGXz.js",
 "./assets/RoomPlan-B30dEbhT.js",
 "./assets/RunSheets-WiE6Drkx.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DW_L9Fg3.js",
 "./assets/SetUpCnc-DdRRzJ6n.js",
 "./assets/ShapeCard-BJ_Y0sDD.js",
 "./assets/ShapeMark-yISt-N_z.js",
 "./assets/ShopDrawingsDialog-DhOpQDH1.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-gTx0xATG.js",
 "./assets/ShortcutSheet-B6-ihsdd.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-Dr8HNOvE.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BxBc4sA6.js",
 "./assets/TallDoorsDialog-D0yUAmc3.js",
 "./assets/WallEditor-CjqhGidD.js",
 "./assets/WallElevation-4jkRKA8w.js",
 "./assets/WeekView-5bLPHpFg.js",
 "./assets/WhatYouMake-BKMwNStn.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-D--5lrdi.js",
 "./assets/assistant-TXrPF4jz.js",
 "./assets/backupRun-DKaDGXlK.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-svxbT68T.js",
 "./assets/bought-cabinets-9kbclpkd.js",
 "./assets/brep-Da73yCqr.js",
 "./assets/build-sheet-C-T5jmux.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DQGqcNPu.js",
 "./assets/change-order-D-Dz5f9t.js",
 "./assets/changelog-D7aaWOOn.js",
 "./assets/cnc-C9LXN0SM.js",
 "./assets/commands-CBXeKrJ5.js",
 "./assets/commands-DIjSQteQ.js",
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
 "./assets/drawnStockNow-COWcE6SB.js",
 "./assets/engine-CmC_RwQJ.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-Hh_NA8so.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BeB_2N3v.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CZWltmfO.js",
 "./assets/hood-builder-DMe6Wr3r.js",
 "./assets/hoodParts-CnrUYYAU.js",
 "./assets/host-BxDWgUfO.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-BNwDCbAS.js",
 "./assets/interior-DNDmuGKF.js",
 "./assets/island-back-23iV5Sml.js",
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
 "./assets/node.browser-BfyxCNVh.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/on-cnc-BS28GTPB.js",
 "./assets/outlinesOut-_NMnG8Vc.js",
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
 "./assets/plugin-D407JFkE.js",
 "./assets/plugins-CIlWcXWY.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DcAxR9lj.js",
 "./assets/price-book-BPbJojet.js",
 "./assets/priceBookStore-BcQcTKjl.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-Bv3bZsNv.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DXy-2O_9.js",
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
 "./assets/sheets-DeeY3reC.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DxDILyww.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-sv0ZDR6J.js",
 "./assets/sketchExport-C58Djp5V.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-HksHI1Bc.js",
 "./assets/syncRun-CeYXWD8_.js",
 "./assets/syncStatus-DQVQ5Uai.js",
 "./assets/template-BSiJVWGk.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-Byz_2q4s.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BwMRYLMi.js",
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
