// CabinetCAD 0.7.358: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.358-503acba4";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-Dt3FqmAT.js",
 "./assets/AccessoryPicker-CsjIkuwF.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BHzuJmkU.js",
 "./assets/ArrangeTools-BCiIkMq1.js",
 "./assets/AssistantPanel-BT3dxVTF.js",
 "./assets/BackupPlace-COQAIOHj.js",
 "./assets/BallparkDialog-Dkwcic6W.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BU55JU9n.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Db_YTWWy.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CR19DTsU.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-EiDZITYG.js",
 "./assets/CabinetDrawing-_qOt4Ixt.js",
 "./assets/CabinetParts-CxuIV5bb.js",
 "./assets/CadImport-CmOGL73D.js",
 "./assets/CarveDialog-Czsd2i1s.js",
 "./assets/CheatSheet-CzhxLVtb.js",
 "./assets/CncPanel-_-2GRGYg.js",
 "./assets/CncQuoteDialog-csxEor2D.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-Dah0XlgW.js",
 "./assets/CommandBox-BFBARPNj.js",
 "./assets/CommunityPanel-PNrIIEZP.js",
 "./assets/CutListView-9XhS8cIH.js",
 "./assets/CutViewer-HDbvHLZ_.js",
 "./assets/DrawerBoxPage-BN85OI6X.js",
 "./assets/DrawingSet-DQnRyUuk.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DG7JmiG1.js",
 "./assets/FeatureMenu-DUSQrB2w.js",
 "./assets/FitDialog-DT4szjei.js",
 "./assets/FixtureCard-BrAWriXA.js",
 "./assets/FridgePanelDialog-C-cVfM_C.js",
 "./assets/HardwarePicker-B6Am8jL_.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-C92O7Fek.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-Cm9h_-Zd.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DYjaR3zm.js",
 "./assets/InteriorEditor-CfzSXAho.js",
 "./assets/IslandBack-CLSL1Ead.js",
 "./assets/JobDetailsBox-BkmpS6N4.js",
 "./assets/LabelSheets-HLhMQzqO.js",
 "./assets/MachineSetup-MeuLWhNL.js",
 "./assets/MatchOverlay-DzLWQgOj.js",
 "./assets/MaterialSwap-fgnXpwLt.js",
 "./assets/MeasureRoom-BtpVJkG9.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-D7R6givb.js",
 "./assets/MoneyViews-CIc9decc.js",
 "./assets/NotComplete--hufH2Fc.js",
 "./assets/OrdersView-DtK_kWll.js",
 "./assets/PartPicture-DYtNNHXK.js",
 "./assets/PatternDialog-kbwUgPYZ.js",
 "./assets/Photos-BAbXTqfQ.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-BlGRrQkX.js",
 "./assets/QuoteDialog-DRX9ZRTI.js",
 "./assets/ReportDialog-COPVYKgx.js",
 "./assets/RevisionsPanel-DAh9hs5d.js",
 "./assets/Room3D-B4VX6ONG.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-DEP6A_oU.js",
 "./assets/RoomPlan-DufnHV49.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-c8UfN5dI.js",
 "./assets/SawPlanView-C4h-E2E1.js",
 "./assets/SetUpCnc-G_5ToJM8.js",
 "./assets/ShapeCard-qs_rM2Xn.js",
 "./assets/ShapeMark-DR6bAS1k.js",
 "./assets/ShopDrawingsDialog-BefYwJtO.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-ClSBttEf.js",
 "./assets/ShortcutSheet-DQdiqG_7.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DoN1Y82z.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-Css-_aJJ.js",
 "./assets/TallDoorsDialog-Dn4lsh35.js",
 "./assets/WallEditor-dT0VbIG3.js",
 "./assets/WallElevation-2Z0qk38_.js",
 "./assets/WeekView-9JAhylcH.js",
 "./assets/WhatYouMake-Dy57wCaD.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-3fUkdvXY.js",
 "./assets/assistant-B639Xdx5.js",
 "./assets/backupRun-D_EACWeO.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-DVhslzix.js",
 "./assets/bought-cabinets-CJeiDC_v.js",
 "./assets/brep-Da73yCqr.js",
 "./assets/build-sheet-C-T5jmux.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BiAbUy2r.js",
 "./assets/change-order-DFh6VQcg.js",
 "./assets/changelog-Bgc7VLNr.js",
 "./assets/cnc-DwB0-KJi.js",
 "./assets/commands-CBXeKrJ5.js",
 "./assets/commands-Q-8LYsgD.js",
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
 "./assets/drawnStockNow-CSrJaVqd.js",
 "./assets/engine-CmC_RwQJ.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-Dy8lCuS8.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BeB_2N3v.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DX3_6kLV.js",
 "./assets/hood-builder-DMe6Wr3r.js",
 "./assets/hoodParts-D3qW73Lj.js",
 "./assets/host-B_VHdmO8.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-C0jZ2-_k.js",
 "./assets/interior-Dn9H1Y34.js",
 "./assets/island-back-mCFoTr3h.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-Bnp7iV8Z.js",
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
 "./assets/node.browser-BO0Sg3Xl.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/on-cnc-BS28GTPB.js",
 "./assets/outlinesOut-CFpBiskm.js",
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
 "./assets/plugin-LBMm7Knq.js",
 "./assets/plugins-CVCYbbf9.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-BkJyE8V6.js",
 "./assets/price-fwASqXnp.js",
 "./assets/priceBookStore-Z3aYmhxy.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-Cn7rO7HP.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-C82ddq3Q.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BzEh8h3D.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-DqejYRbs.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-uMjjjxQP.js",
 "./assets/sheets-DiTf17ve.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DxDILyww.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-sv0ZDR6J.js",
 "./assets/sketchExport-nDqq1Qff.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Ce1DiO9k.js",
 "./assets/syncRun-xERrKozK.js",
 "./assets/syncStatus-D76pgHHT.js",
 "./assets/template-CUFZ7qLv.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-D8J5WRGu.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BDN6IOzU.js",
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
