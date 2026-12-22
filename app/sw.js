// CabinetCAD 0.7.353: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.353-08986945";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DM0DdmXE.js",
 "./assets/AccessoryPicker-BROlqKzP.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-C-whSik1.js",
 "./assets/ArrangeTools-UeIN7X8h.js",
 "./assets/AssistantPanel-CH12mLkp.js",
 "./assets/BackupPlace-CvdXEaaM.js",
 "./assets/BallparkDialog-CbN1ica7.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CFx97sC6.js",
 "./assets/BuildSheets-6PoC2Gyw.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BCXFxFEM.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DVPGtlZG.js",
 "./assets/CabinetDrawing-Clb7v17P.js",
 "./assets/CabinetParts-DTHYiidw.js",
 "./assets/CadImport-COc_PpQz.js",
 "./assets/CarveDialog-DpGGOvTo.js",
 "./assets/CheatSheet-CMN7o2L6.js",
 "./assets/CncPanel-Ddotz-D7.js",
 "./assets/CncQuoteDialog-DmWapopM.js",
 "./assets/CncZonePage-14BhCOZu.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CommandBox-C1vU__A6.js",
 "./assets/CommunityPanel-BLZ79hj5.js",
 "./assets/CutListView-D7a9l_gF.js",
 "./assets/CutViewer-BNnUtvkU.js",
 "./assets/DrawerBoxPage-BkYQLYID.js",
 "./assets/DrawingSet-BfhQ-7bs.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DNAvMOo-.js",
 "./assets/FeatureMenu-CrmjB0KE.js",
 "./assets/FitDialog-BjL4VTot.js",
 "./assets/FixtureCard-C19-DuV2.js",
 "./assets/FridgePanelDialog-BdlCayqp.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DH2X5dt4.js",
 "./assets/HoodPage-Cs0Oi0Dz.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-LuD-Angb.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-ucBiSRGk.js",
 "./assets/InteriorEditor-DPJMYk5X.js",
 "./assets/IslandBack-C3EIa3r3.js",
 "./assets/JobDetailsBox-gwBWuv9N.js",
 "./assets/LabelSheets-Snelzg71.js",
 "./assets/MachineSetup-CwOv9GLi.js",
 "./assets/MatchOverlay-Baba08os.js",
 "./assets/MaterialSwap-CD8as5KH.js",
 "./assets/MeasureRoom-DkSACtqG.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-0Vtvpxzz.js",
 "./assets/MoneyViews-Pz9ZQxco.js",
 "./assets/NotComplete-Byp_DITn.js",
 "./assets/OrdersView-DRFoqVrj.js",
 "./assets/PartPicture-CXKz0HvE.js",
 "./assets/PatternDialog-DY7Pmcdp.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CecLZIkx.js",
 "./assets/PurchasePanel-V3ueRR1J.js",
 "./assets/QuoteDialog-nxQ3Z2YV.js",
 "./assets/ReportDialog-BfBSl_t1.js",
 "./assets/RevisionsPanel-D-QZ5H7d.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DNVxWn3o.js",
 "./assets/RoomPanel-CJ4fdU6J.js",
 "./assets/RoomPlan-DmH6SeWI.js",
 "./assets/RunSheets-BFOgyUTI.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DOVd3fks.js",
 "./assets/SetUpCnc-CU1WcaZC.js",
 "./assets/ShapeCard-BtSHUrD8.js",
 "./assets/ShapeMark-72v2eSPu.js",
 "./assets/ShopDrawingsDialog-BHvUxJc-.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-Ch3ya0o_.js",
 "./assets/ShortcutSheet-DfrY1E8M.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-Ch6t2SXF.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BABNkTvb.js",
 "./assets/TallDoorsDialog-C58aSVNv.js",
 "./assets/WallEditor-BdZKCP4D.js",
 "./assets/WallElevation-CO8Ht2Dx.js",
 "./assets/WeekView-C42BvtnF.js",
 "./assets/WhatYouMake-_pyMNCIg.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-BdFucuqT.js",
 "./assets/assistant-CriVinoj.js",
 "./assets/backupRun-Cg5yinFa.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-Dp86qtjG.js",
 "./assets/bought-cabinets-DJiGqWM2.js",
 "./assets/brep-Da73yCqr.js",
 "./assets/build-sheet-C-T5jmux.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DXhpjGKS.js",
 "./assets/change-order-neriXvmZ.js",
 "./assets/changelog-R-jGGL08.js",
 "./assets/cnc-ChDYL4AE.js",
 "./assets/commands-CBXeKrJ5.js",
 "./assets/commands-boehpZuI.js",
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
 "./assets/drawnStockNow-DkZM_YOu.js",
 "./assets/engine-CmC_RwQJ.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-DViQo6kz.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BeB_2N3v.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Bmz5mamh.js",
 "./assets/hood-builder-Coh-R8hi.js",
 "./assets/hoodParts-B_TM3NG8.js",
 "./assets/host-CrAzx6rN.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-JuKEzX9z.js",
 "./assets/interior-Dn9H1Y34.js",
 "./assets/island-back-Ce7BwWaW.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-6aAZyZL0.js",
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
 "./assets/node.browser-B6Anbv_F.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/on-cnc-BS28GTPB.js",
 "./assets/outlinesOut-J-wtgCtn.js",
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
 "./assets/plugin-CG2Bqkhz.js",
 "./assets/plugins-Chylxlj2.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Czj-k8WR.js",
 "./assets/price-book-BDCbmLPx.js",
 "./assets/priceBookStore-CYPIvvWs.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-TB7Kl9ji.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DVWTQYNm.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BzEh8h3D.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-DhGWPMT5.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-uMjjjxQP.js",
 "./assets/sheets-CPBOTsuW.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DxDILyww.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-sv0ZDR6J.js",
 "./assets/sketchExport-CiusYTsa.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DWTqpIu0.js",
 "./assets/syncRun-BG8ifMvU.js",
 "./assets/syncStatus-BcRpSfZj.js",
 "./assets/template-DCM8PDR0.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-BEHJaLD9.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BuuvSa8n.js",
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
