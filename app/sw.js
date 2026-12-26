// CabinetCAD 0.7.389: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.389-d8963bb2";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DZCKl-_3.js",
 "./assets/AccessoryPicker-CScz3rCh.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DsLW1d90.js",
 "./assets/ArrangeTools-DZZbjLxV.js",
 "./assets/AssistantPanel-DxKYg66z.js",
 "./assets/BackupPlace-a_hNCe_1.js",
 "./assets/BallparkDialog-BiIjBiAE.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DDflUFm5.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Biu7YVnX.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage--1zlDEFH.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-JtTZGLVa.js",
 "./assets/CabinetDrawing-B6bO0plO.js",
 "./assets/CabinetParts-6vW_Q36b.js",
 "./assets/CadImport-B5Txub--.js",
 "./assets/CarveDialog-Dt5G5On8.js",
 "./assets/CheatSheet-Bs1OAPlB.js",
 "./assets/CncPanel-DBf7eRgH.js",
 "./assets/CncQuoteDialog-Aa_OmTDs.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-C2pIDb5B.js",
 "./assets/CommandBox-CXBIw1PS.js",
 "./assets/CommunityPanel-CdxiDx3Y.js",
 "./assets/CutListView-Con8i-Ta.js",
 "./assets/CutViewer-Bm1kymdx.js",
 "./assets/DrawerBoxPage-BCQJyfCQ.js",
 "./assets/DrawingSet-ALPgBD9v.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-C4IwooCs.js",
 "./assets/FeatureMenu-sH4or4_j.js",
 "./assets/FitDialog-BiTdst22.js",
 "./assets/FixtureCard-CO3huTDg.js",
 "./assets/FridgePanelDialog-BdsQb8C4.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CJq0hTSq.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodPage-bH2TUe6i.js",
 "./assets/HoodShapes-BVcbYAF_.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DdE8ErIn.js",
 "./assets/InteriorEditor-CGmPqpp9.js",
 "./assets/IslandBack-DVrtb643.js",
 "./assets/JobDetailsBox-BfQ3zsX7.js",
 "./assets/LabelSheets-CamP1Gll.js",
 "./assets/MachineSetup-Q7I7B9c7.js",
 "./assets/MatchOverlay-hbQ3YxXd.js",
 "./assets/MaterialSwap-DZ5Jf_yb.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-lWf_CmOn.js",
 "./assets/Model3D-8NRzeU05.js",
 "./assets/MoneyViews-DIZwgsM5.js",
 "./assets/NotComplete-CkFJRcY3.js",
 "./assets/OrdersView-CKYzCiVG.js",
 "./assets/PartPicture-BDlHHta7.js",
 "./assets/PatternDialog-yZdjAAFi.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DZJhbavO.js",
 "./assets/PurchasePanel-DAbcQz-I.js",
 "./assets/QuoteDialog-CPyoOSem.js",
 "./assets/ReportDialog-va07ypwn.js",
 "./assets/RevisionsPanel-Cod8Gaop.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-nJjmIiZ2.js",
 "./assets/RoomPanel-BhKg6DBt.js",
 "./assets/RoomPlan-V2ri_AnH.js",
 "./assets/RunSheets-DUhJf9aF.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BY-Mjlz9.js",
 "./assets/SetUpCnc-D8aucX_G.js",
 "./assets/ShapeCard-C8G4ELTB.js",
 "./assets/ShapeMark-Bp5jT4kr.js",
 "./assets/ShopDrawingsDialog-BBCIMhSA.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-DlUZxwpJ.js",
 "./assets/ShortcutSheet-eOlawvRr.js",
 "./assets/SignOffDialog-BmC3wz0k.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DfvJxNO1.js",
 "./assets/TallDoorsDialog-Dpaw7QdU.js",
 "./assets/WallEditor-B4JsByQB.js",
 "./assets/WallElevation-BD5t31Fg.js",
 "./assets/WeekView-BDZozS2b.js",
 "./assets/WhatYouMake-BtawioxX.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-_ZLNaNwj.js",
 "./assets/assistant-Cpa9j2UB.js",
 "./assets/backupRun-CAERQqxF.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-Do5ycW1j.js",
 "./assets/bought-cabinets-CDQfEJCy.js",
 "./assets/brep-BEZsKVNE.js",
 "./assets/build-sheet-DaoHizgl.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-B-FzgsAL.js",
 "./assets/change-order-ChInB9kV.js",
 "./assets/changelog-B-aVOQeh.js",
 "./assets/cnc-DAJ5Iy0f.js",
 "./assets/commands-BDmywJiF.js",
 "./assets/commands-bWRCePcN.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CACzDPau.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BIMomNK7.js",
 "./assets/drawer-box-NIy_ZzNK.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-BkzCVjob.js",
 "./assets/engine-DrIzRxBq.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-CkE3tkj5.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bjnnsoez.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BwDIVrSc.js",
 "./assets/hood-builder-8LkZwHMS.js",
 "./assets/hoodParts-BgeqWq0b.js",
 "./assets/host-1j4f9MZ4.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-ClTaSQUy.js",
 "./assets/interior-Cm4vDgV5.js",
 "./assets/island-back-C6H0Pey-.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-C_iq_0G8.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-ibzbCAdT.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DN1chkau.js",
 "./assets/model-CIKk4ljf.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DeUxRJJp.js",
 "./assets/on-cnc-CqmLyMLF.js",
 "./assets/outlinesOut-s9lK7scx.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-BCt_-t_l.js",
 "./assets/photos-CsI3rE5B.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BkBQuryK.js",
 "./assets/plugin-B0qMSSxY.js",
 "./assets/plugins-s9i5OuP5.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-DQgr1RS7.js",
 "./assets/price-qFMhaASL.js",
 "./assets/priceBookStore-B-2t9CW9.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-Beu4hrJD.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CPCqheGU.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-B7RPxV5K.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-DX_yGn-V.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DtNct-0B.js",
 "./assets/shape-views-kwF61TiL.js",
 "./assets/sheets-nTWWLKYA.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-Btn8j183.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DmzZQ3ZS.js",
 "./assets/sketchExport-WV8AyZcz.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-C-WUkgTE.js",
 "./assets/syncRun-DMEtAjRV.js",
 "./assets/syncStatus-rgs1OnCk.js",
 "./assets/template-B4Z27rZ3.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-PtodBQ2D.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-C2KvcAdX.js",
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
