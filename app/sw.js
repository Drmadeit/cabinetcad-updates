// CabinetCAD 0.7.338: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.338-6ec2b96b";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-z1bS9oX1.js",
 "./assets/AccessoryPicker-DyIwQaUV.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CJaiEm5C.js",
 "./assets/ArrangeTools-Dy5Y-Os7.js",
 "./assets/AssistantPanel-BLbLlQdF.js",
 "./assets/BackupPlace-naa5ttKY.js",
 "./assets/BallparkDialog-DUhZoeIT.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BZ8jTAot.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CmWDIFTR.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-tDcaB8-F.js",
 "./assets/BuiltInDialog-DtOUozSV.js",
 "./assets/CabinetDrawing-DXBV2tFN.js",
 "./assets/CabinetParts-COhjfmH4.js",
 "./assets/CadImport-CLrpCso5.js",
 "./assets/CarveDialog-FufwngPd.js",
 "./assets/CheatSheet-DEcOuDIZ.js",
 "./assets/CncPanel-DTYjjibv.js",
 "./assets/CncQuoteDialog-BdGz3wO-.js",
 "./assets/CncZonePage-6MgKCyIH.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CommandBox-CovmT4ay.js",
 "./assets/CommunityPanel-BJYIiMm6.js",
 "./assets/CutListView-1hHBitFt.js",
 "./assets/CutViewer-CVrOoqMV.js",
 "./assets/DrawerBoxPage-14rkJPyn.js",
 "./assets/DrawingSet-DAnOiA1C.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BN9ah9Si.js",
 "./assets/FeatureMenu-BuJ_rcfL.js",
 "./assets/FitDialog-CbjRvY4B.js",
 "./assets/FixtureCard-C-pJhGc7.js",
 "./assets/FridgePanelDialog-D06f1PoU.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-BwgE9cKc.js",
 "./assets/HoodPage-CpyY2sum.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-CKB4XPu6.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-VbWp-xGH.js",
 "./assets/InteriorEditor-DCy7cZM_.js",
 "./assets/IslandBack-DUb05nFb.js",
 "./assets/JobDetailsBox-DLBYfG2C.js",
 "./assets/LabelSheets-CwB2XzPf.js",
 "./assets/MachineSetup-Bv4DbfjJ.js",
 "./assets/MatchOverlay-CECmRPWv.js",
 "./assets/MaterialSwap-CdkVm7Ry.js",
 "./assets/MeasureRoom-BV4mRD92.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-rFzZuz7L.js",
 "./assets/MoneyViews-CS0TiN0z.js",
 "./assets/NotComplete-BfUj39dh.js",
 "./assets/OrdersView-BUm46t5s.js",
 "./assets/PartPicture-BfRx5eTo.js",
 "./assets/PatternDialog-BXPtPh1r.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CyjSs5rD.js",
 "./assets/PurchasePanel-Ch3ikZIL.js",
 "./assets/QuoteDialog-BcCQZVWG.js",
 "./assets/ReportDialog-CPjX93Tq.js",
 "./assets/RevisionsPanel-DVRKYwa9.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BgccU8x_.js",
 "./assets/RoomPanel-BtnZQdSv.js",
 "./assets/RoomPlan-D1w7MLHg.js",
 "./assets/RunSheets-DYySr9GA.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DbqowDKH.js",
 "./assets/SetUpCnc-jTLMeztb.js",
 "./assets/ShapeCard-CxSx2BxS.js",
 "./assets/ShapeMark-Cd3763cd.js",
 "./assets/ShopDrawingsDialog-DdRyOfql.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-ZYhfeVPM.js",
 "./assets/ShortcutSheet-JEGpUOSw.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CnnelToB.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-IP1OwDma.js",
 "./assets/TallDoorsDialog-Df-w3wYZ.js",
 "./assets/WallEditor-BXH2cpDd.js",
 "./assets/WallElevation-CNv2hAAX.js",
 "./assets/WeekView-0pZiTorE.js",
 "./assets/WhatYouMake-IErr1Dyu.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-BOlV_1_U.js",
 "./assets/assistant-B_0nPt60.js",
 "./assets/backupRun-D-8-oDOO.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-JPgIIQUJ.js",
 "./assets/bought-cabinets-C-U3gqK-.js",
 "./assets/brep-DKtxm2ON.js",
 "./assets/build-sheet-BOTLfTYa.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DOg56POi.js",
 "./assets/change-order-BU7IzshT.js",
 "./assets/changelog-D8Da5nfD.js",
 "./assets/cnc-BmrsDHAz.js",
 "./assets/commands-BKQSBTpp.js",
 "./assets/commands-Wn984ol3.js",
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
 "./assets/drawnStockNow-BCq8YGTA.js",
 "./assets/engine-CsXhHRzW.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-DnANGsZT.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-gmfB2S_a.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Dl-NOXyJ.js",
 "./assets/hood-builder-C8qK1aAV.js",
 "./assets/hoodParts-ydufDk4T.js",
 "./assets/host-Dir9O7rS.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-RHJSiGxV.js",
 "./assets/interior-C88ju3Tk.js",
 "./assets/island-back-BFfkXP2J.js",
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
 "./assets/node.browser-X4_M8cdC.js",
 "./assets/on-cnc-BXsnGozg.js",
 "./assets/outlinesOut-DyFQ4qUl.js",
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
 "./assets/plugin-B7lZ5p8J.js",
 "./assets/plugins-C8xbRnkE.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-By6RUJrf.js",
 "./assets/price-book-C8dabWnD.js",
 "./assets/priceBookStore-BWRKnejF.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-DisS313I.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DrF7hI1h.js",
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
 "./assets/sheets-CZxCBDrK.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-TVW-gTDW.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DRUINQc6.js",
 "./assets/sketchExport-Cx9wPi_-.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DKXgCZyB.js",
 "./assets/syncRun-DlR5NmHs.js",
 "./assets/syncStatus-B9NyN_V3.js",
 "./assets/template-Dq6J8xWg.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-CUZeJVNw.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-B5z0NIAA.js",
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
