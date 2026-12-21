// CabinetCAD 0.7.329: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.329-543122cf";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CaPgQFb_.js",
 "./assets/AccessoryPicker-CqKZP0wX.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-FHYLA-Gi.js",
 "./assets/ArrangeTools-C5mYdUfz.js",
 "./assets/AssistantPanel-B1_446lD.js",
 "./assets/BackupPlace-CH9d1Xif.js",
 "./assets/BallparkDialog-D7zqzn7O.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CsAObIC-.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BieKtInK.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CUlcf5Pb.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-D1BtFZzT.js",
 "./assets/CabinetDrawing-DUMCi38W.js",
 "./assets/CabinetParts-BuUNIRhE.js",
 "./assets/CadImport-Q9bCw9uD.js",
 "./assets/CarveDialog-D7zpRhqi.js",
 "./assets/CheatSheet-C9jgAUqy.js",
 "./assets/CncPanel-Dzj_s86J.js",
 "./assets/CncQuoteDialog-DW8578-R.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-BKVXZ7em.js",
 "./assets/CommandBox-j7YTY4zu.js",
 "./assets/CommunityPanel-CDpa44xA.js",
 "./assets/CutListView-BeW8rgWp.js",
 "./assets/CutViewer-BWKklNH6.js",
 "./assets/DrawerBoxPage-DQ0cV9Uv.js",
 "./assets/DrawingSet-Ic2b8lTf.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DVjFdZCU.js",
 "./assets/FeatureMenu-F5a5OYm1.js",
 "./assets/FitDialog-CQNfK-gq.js",
 "./assets/FixtureCard-DCoWYn70.js",
 "./assets/FridgePanelDialog-B8PBzviG.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DH8rDhUy.js",
 "./assets/HoodPage-C153tRwE.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-ceXWSWp9.js",
 "./assets/InteriorEditor-DgP9-jsH.js",
 "./assets/IslandBack-zdZeVSEl.js",
 "./assets/JobDetailsBox-DkLI8RBR.js",
 "./assets/LabelSheets-BSyNaWQR.js",
 "./assets/MachineSetup-CMfli9ps.js",
 "./assets/MatchOverlay-CI011Y1o.js",
 "./assets/MaterialSwap-fV_X26hi.js",
 "./assets/MeasureRoom-CG6w8a--.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-D6IcQX80.js",
 "./assets/MoneyViews-eBd-E-OO.js",
 "./assets/NotComplete-DeSA5fI1.js",
 "./assets/OrdersView-CHJQvQ-e.js",
 "./assets/PartPicture-D81p-TxA.js",
 "./assets/PatternDialog-BM06jqQB.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CI9WS0gb.js",
 "./assets/PurchasePanel-D5QhM3Rh.js",
 "./assets/QuoteDialog-BUJ3YDBj.js",
 "./assets/ReportDialog-D6WvsYZ6.js",
 "./assets/RevisionsPanel-DklWXMl-.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BlrJiegi.js",
 "./assets/RoomPanel-DD8VY5Ix.js",
 "./assets/RoomPlan-C7pk8W-d.js",
 "./assets/RunSheets-CcTHWku3.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-PeAkr2lo.js",
 "./assets/SetUpCnc-CL8_PKo4.js",
 "./assets/ShapeCard-DZjE66zk.js",
 "./assets/ShapeMark-C3nDEWro.js",
 "./assets/ShopDrawingsDialog-DTb9FAug.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-D2CJr3WI.js",
 "./assets/ShortcutSheet-C85C9-b_.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CeOfdgi9.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-B6Ha7Bo7.js",
 "./assets/TallDoorsDialog-DAqp7B6B.js",
 "./assets/WallEditor-CHQax5Tu.js",
 "./assets/WallElevation-_y-iMZY5.js",
 "./assets/WeekView-xfylAZrM.js",
 "./assets/WhatYouMake-DPh7fHMC.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-DjqpSIAF.js",
 "./assets/assistant-DzGVPto8.js",
 "./assets/backupRun-XN1npo8u.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-CvUcTM_K.js",
 "./assets/bought-cabinets-thcVDeUK.js",
 "./assets/brep-vOe7FaBK.js",
 "./assets/build-sheet-B1J-m0Wf.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-D38PL1hy.js",
 "./assets/change-order-D6dG66fp.js",
 "./assets/changelog-BGxVl-2_.js",
 "./assets/cnc-DsjO3cM_.js",
 "./assets/commands-D2NAO5YS.js",
 "./assets/commands-Vge_FgZr.js",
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
 "./assets/drawnStockNow-CzrIVBF1.js",
 "./assets/engine-2QMhvqmy.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-DbUmON3S.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CZjY-8WA.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-NR6rS9Xv.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-UX6Z1C8K.js",
 "./assets/host-DlU4Ummw.js",
 "./assets/index-D3iO9RL-.css",
 "./assets/index-eE-AR_0i.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/island-back-BJCYkyYr.js",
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
 "./assets/node.browser-Dht8FoQN.js",
 "./assets/on-cnc-CWp_Mtga.js",
 "./assets/outlinesOut-CpORH_sd.js",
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
 "./assets/plugin-CiAj7kZH.js",
 "./assets/plugins-_5ycpUHw.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DrVuJkUS.js",
 "./assets/price-book-D6LXU_-O.js",
 "./assets/priceBookStore-CKttgy9a.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-DwafXntZ.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BKqAa6hI.js",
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
 "./assets/sheets-BcAh_UKL.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-BKNcBKxU.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DlItkl3w.js",
 "./assets/sketchExport-Ba-kcWMl.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Wwolm__P.js",
 "./assets/syncRun-BSHlad1L.js",
 "./assets/syncStatus-9uoLWOHn.js",
 "./assets/template-Ci7IqvvT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-C7TUEiY2.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DwYJrcu0.js",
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
