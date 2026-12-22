// CabinetCAD 0.7.343: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.343-bd534f0d";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BeC_e_u-.js",
 "./assets/AccessoryPicker-CYwkV2NB.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-C7wqA293.js",
 "./assets/ArrangeTools-B4RrDMWW.js",
 "./assets/AssistantPanel-VTWd92cZ.js",
 "./assets/BackupPlace-CHLbUjum.js",
 "./assets/BallparkDialog-BEAK4-aw.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-pJtw62et.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-dsTB6NRH.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BTunR0_t.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DD8W8xYB.js",
 "./assets/CabinetDrawing-DIPagCWr.js",
 "./assets/CabinetParts-SpVdaZSB.js",
 "./assets/CadImport-B-ztWqF6.js",
 "./assets/CarveDialog-roCV1AW9.js",
 "./assets/CheatSheet-DCotlKkf.js",
 "./assets/CncPanel-FUkL4Ffy.js",
 "./assets/CncQuoteDialog-DbiuzRKt.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DJDh5i19.js",
 "./assets/CommandBox-DL3NdoMJ.js",
 "./assets/CommunityPanel-4WiY8zze.js",
 "./assets/CutListView-BaCja5xU.js",
 "./assets/CutViewer-CZzcdCgc.js",
 "./assets/DrawerBoxPage-CPxtRRXP.js",
 "./assets/DrawingSet-Dy-R0_nV.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-C8-W5K4j.js",
 "./assets/FeatureMenu-MxA-6PRb.js",
 "./assets/FitDialog-C8pTMBlK.js",
 "./assets/FixtureCard-2SoPe2bo.js",
 "./assets/FridgePanelDialog-YXjRk0hh.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DlFYhg7q.js",
 "./assets/HoodPage-CK4EmXzO.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-CKB4XPu6.js",
 "./assets/InstallPacket-C20id12X.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-C2mrPAF6.js",
 "./assets/IslandBack-vD3QuuXM.js",
 "./assets/JobDetailsBox-B3ax10Lj.js",
 "./assets/LabelSheets-CbEGgYn0.js",
 "./assets/MachineSetup-bw7zuPcQ.js",
 "./assets/MatchOverlay-TtdR0OlX.js",
 "./assets/MaterialSwap-BiKzEZKY.js",
 "./assets/MeasureRoom-BPWMqEdl.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-Cq4rMRyx.js",
 "./assets/MoneyViews-Y7yv_pu9.js",
 "./assets/NotComplete-CRSQwizG.js",
 "./assets/OrdersView-Bm67f1MV.js",
 "./assets/PartPicture-DTXj01xS.js",
 "./assets/PatternDialog-Di_QSvUK.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Ch8dOP_M.js",
 "./assets/PurchasePanel-CWR1P1e8.js",
 "./assets/QuoteDialog-b2jWjOFF.js",
 "./assets/ReportDialog-nI_kL571.js",
 "./assets/RevisionsPanel-Bt0iQzb2.js",
 "./assets/Room3D-B1tkCju4.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-BTJJp32s.js",
 "./assets/RoomPlan-DXU4Ggcf.js",
 "./assets/RunSheets-Drz83QdP.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DXLt5RnU.js",
 "./assets/SetUpCnc-D2mT6B1N.js",
 "./assets/ShapeCard-DocVfSGu.js",
 "./assets/ShapeMark-sJAYsL--.js",
 "./assets/ShopDrawingsDialog-CTGcAQNg.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-NeSCdJYA.js",
 "./assets/ShortcutSheet-B-syHWua.js",
 "./assets/SignOffDialog-C00J7aPM.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-Ctkxask1.js",
 "./assets/TallDoorsDialog-DMNLxfOy.js",
 "./assets/WallEditor-CnTwl3u2.js",
 "./assets/WallElevation-DzsVDbk0.js",
 "./assets/WeekView-Bp99tqu9.js",
 "./assets/WhatYouMake-BpqJbdKX.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-BkZyhIsI.js",
 "./assets/assistant-Oovogju-.js",
 "./assets/backupRun-Bp0eWeOB.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-D_VwiYsY.js",
 "./assets/bought-cabinets-C-U3gqK-.js",
 "./assets/brep-DKtxm2ON.js",
 "./assets/build-sheet-BOTLfTYa.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CLRGSzJB.js",
 "./assets/change-order-DOYlb4jc.js",
 "./assets/changelog-Bl2Sf2Gq.js",
 "./assets/cnc-rYhScROo.js",
 "./assets/commands-BKQSBTpp.js",
 "./assets/commands-DTGXQRXx.js",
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
 "./assets/drawnStockNow-DvEKytD0.js",
 "./assets/engine-CsXhHRzW.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-BsbisWuW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-gmfB2S_a.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BnvTK1sc.js",
 "./assets/hood-builder-C8qK1aAV.js",
 "./assets/hoodParts-DrnubZKU.js",
 "./assets/host-DMWT-10e.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-DG2Sx4ZU.js",
 "./assets/interior-C88ju3Tk.js",
 "./assets/island-back-3xhGQcAU.js",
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
 "./assets/node.browser-vCgxRmyA.js",
 "./assets/on-cnc-BXsnGozg.js",
 "./assets/outlinesOut-DpnuQGjF.js",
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
 "./assets/plugin-BAg61CVb.js",
 "./assets/plugins-C4O4V-Yp.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DaHYKHHx.js",
 "./assets/price-book-sXe5g-hU.js",
 "./assets/priceBookStore-CkgO6ZbK.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-BjWo5vtz.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/quote-xK2vQurs.js",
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
 "./assets/sheets-BnKwju-r.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-TVW-gTDW.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DRUINQc6.js",
 "./assets/sketchExport-MzJHeKve.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-NgQ4UEmA.js",
 "./assets/syncRun-CEDfM8jR.js",
 "./assets/syncStatus-BnMByfZE.js",
 "./assets/template-Dq6J8xWg.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-DMZ3pGBg.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DRU5vssf.js",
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
