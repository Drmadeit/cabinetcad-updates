// CabinetCAD 0.7.341: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.341-af9abe23";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-Dmv-qQZs.js",
 "./assets/AccessoryPicker-DR2Fv2L0.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BpYwmoje.js",
 "./assets/ArrangeTools-D2PK-BlH.js",
 "./assets/AssistantPanel-BAc4HW6C.js",
 "./assets/BackupPlace-DTgpyoUU.js",
 "./assets/BallparkDialog-BFVsGnAp.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Db22wSUM.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-PPrvB-vM.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CWni-_lV.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CNJJGibQ.js",
 "./assets/CabinetDrawing-Ct7eeq6i.js",
 "./assets/CabinetParts-DgHKRYog.js",
 "./assets/CadImport-B5w9mI7g.js",
 "./assets/CarveDialog-Clh5w54v.js",
 "./assets/CheatSheet-Cikqk6-l.js",
 "./assets/CncPanel-DoZWjbj0.js",
 "./assets/CncQuoteDialog-DNZpqZcq.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DcxMRnRO.js",
 "./assets/CommandBox-xmVPIOia.js",
 "./assets/CommunityPanel-fZ1fVFsR.js",
 "./assets/CutListView-Cbxcy1c0.js",
 "./assets/CutViewer-BH98kJZ4.js",
 "./assets/DrawerBoxPage-vjpW9yNF.js",
 "./assets/DrawingSet-BonnlNju.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CWh0iD27.js",
 "./assets/FeatureMenu-DUYiEIJI.js",
 "./assets/FitDialog-Czvw1Dki.js",
 "./assets/FixtureCard-B-_TMQFo.js",
 "./assets/FridgePanelDialog-CgbRE379.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DNuwkfL_.js",
 "./assets/HoodPage-BXtzlBZv.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-CKB4XPu6.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DHBrlrmD.js",
 "./assets/InteriorEditor-Dr78dZ5q.js",
 "./assets/IslandBack-BjjeGlN2.js",
 "./assets/JobDetailsBox-gkPe0oWo.js",
 "./assets/LabelSheets-BakFBl6E.js",
 "./assets/MachineSetup-DLgrF7sl.js",
 "./assets/MatchOverlay-riHA74-X.js",
 "./assets/MaterialSwap-DC-CexAh.js",
 "./assets/MeasureRoom-DxVjheWc.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-CwReLY_d.js",
 "./assets/MoneyViews-KXvtmfLt.js",
 "./assets/NotComplete-C8JtyJVW.js",
 "./assets/OrdersView-DrmO6Rfq.js",
 "./assets/PartPicture-DsAjXcTC.js",
 "./assets/PatternDialog-IzeJufJz.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Ccky8AlL.js",
 "./assets/PurchasePanel-CTD6w-hh.js",
 "./assets/QuoteDialog-D62En0AZ.js",
 "./assets/ReportDialog-CpDzW-Lz.js",
 "./assets/RevisionsPanel-ZF2YYIrW.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-Bfwc2g2J.js",
 "./assets/RoomPanel-BPM_BW-c.js",
 "./assets/RoomPlan-KXVRfL4t.js",
 "./assets/RunSheets-DnOKHUaF.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-D1UYUzfo.js",
 "./assets/SetUpCnc-Cm_2Cefu.js",
 "./assets/ShapeCard-DJjB9yap.js",
 "./assets/ShapeMark-D-GAdvls.js",
 "./assets/ShopDrawingsDialog-CypWC5--.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-C_6WrDHz.js",
 "./assets/ShortcutSheet-Bd6VO7BU.js",
 "./assets/SignOffDialog-Bp5u5h39.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DDTIgPHr.js",
 "./assets/TallDoorsDialog-0GZbimtS.js",
 "./assets/WallEditor-C6XJVF0f.js",
 "./assets/WallElevation-_WHtG7GZ.js",
 "./assets/WeekView-D8oFW67U.js",
 "./assets/WhatYouMake-KYoQaIN_.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-C2Zd6Hpg.js",
 "./assets/assistant-C8QasmI_.js",
 "./assets/backupRun-Bd2T7uCG.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-B5A3u8iE.js",
 "./assets/bought-cabinets-C-U3gqK-.js",
 "./assets/brep-DKtxm2ON.js",
 "./assets/build-sheet-BOTLfTYa.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CFlRsfgz.js",
 "./assets/change-order-C622c49n.js",
 "./assets/changelog-BQkYP43X.js",
 "./assets/cnc-BhH0AtYG.js",
 "./assets/commands-BKQSBTpp.js",
 "./assets/commands-j7TFYGkj.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CACzDPau.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BJzUF--y.js",
 "./assets/drawer-box-NIy_ZzNK.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-C0Q1Irf6.js",
 "./assets/engine-CsXhHRzW.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-BnkQJDdG.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-gmfB2S_a.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-D82ubkxZ.js",
 "./assets/hood-builder-C8qK1aAV.js",
 "./assets/hoodParts-DVrPyVI7.js",
 "./assets/host-UHgJp5vF.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-DPVFI87T.js",
 "./assets/interior-C88ju3Tk.js",
 "./assets/island-back-Bq-uCO8z.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BRS50f7r.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CuBXGezz.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmDxm5pr.js",
 "./assets/model-DBWG33kV.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-Sge8opV_.js",
 "./assets/on-cnc-BXsnGozg.js",
 "./assets/outlinesOut-DyNAeDUc.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-Bhxt7sAb.js",
 "./assets/photos-BbyE-hr2.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-DbfadBTX.js",
 "./assets/plugin-BCWkgIHZ.js",
 "./assets/plugins-D7IF1sZZ.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DRBekQyP.js",
 "./assets/price-book-DapsM_CQ.js",
 "./assets/priceBookStore-CBkxn9QS.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-BWGyxLS2.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-oiTQk-6p.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-RoBwW8fs.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-CYsNFlzH.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-DRxkS8gU.js",
 "./assets/sheets-BHgI3KPW.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-TVW-gTDW.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DRUINQc6.js",
 "./assets/sketchExport-Skx7ou3N.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-La83_6Au.js",
 "./assets/syncRun--AYY4S1K.js",
 "./assets/syncStatus-CA73vZCf.js",
 "./assets/template-Dq6J8xWg.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-tOGe4DP5.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DTPyKeMB.js",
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
