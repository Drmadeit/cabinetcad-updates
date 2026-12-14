// CabinetCAD 0.7.201: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.201-79acb4ff";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DxS5nxtn.js",
 "./assets/AccessoryPicker-DBt2EUxt.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-xbimZDE6.js",
 "./assets/ArrangeTools-q0ItRWAl.js",
 "./assets/AssistantPanel-uTo5rQGP.js",
 "./assets/BackupPlace--l6zkbI7.js",
 "./assets/BallparkDialog-pGOJJKhe.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BZO1xg4E.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DCsKvH2D.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-IX-xtH2h.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BQENISbZ.js",
 "./assets/CabinetDrawing-BtQlZMCx.js",
 "./assets/CabinetParts-Cx_C34tg.js",
 "./assets/CadImport-BXTKPEJJ.js",
 "./assets/CarveDialog-BUAahswc.js",
 "./assets/CheatSheet-Dc7uC0DS.js",
 "./assets/CncPanel-B39Welx0.js",
 "./assets/CncQuoteDialog-DxHZSdMD.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-zAPA6QyZ.js",
 "./assets/CommandBox-dZL26pfu.js",
 "./assets/CommunityPanel-Ccdi9bzm.js",
 "./assets/CutListView-CpUaGGIo.js",
 "./assets/CutViewer-D3wGnEJL.js",
 "./assets/DrawerBoxPage-BQd8-99W.js",
 "./assets/DrawingSet-DKMUNfT9.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DjdsWCve.js",
 "./assets/FeatureMenu-rPmQXukB.js",
 "./assets/FitDialog-ByBkW5Q0.js",
 "./assets/FixtureCard-Dnawxq6_.js",
 "./assets/FridgePanelDialog-DW88540B.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-BzXHjX3P.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-Dl9Q4dyk.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-D7zyl_Gf.js",
 "./assets/InteriorEditor-DMjq6lG5.js",
 "./assets/JobDetailsBox-Qw-Arqs4.js",
 "./assets/LabelSheets-D5QsTydT.js",
 "./assets/MachineSetup-Bpc_Cv_T.js",
 "./assets/MatchOverlay-ChDnVmQZ.js",
 "./assets/MaterialSwap-BSfPY2VU.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-zGbz90aa.js",
 "./assets/Model3D-I2ji0VlF.js",
 "./assets/MoneyViews-DQhdOH_s.js",
 "./assets/NotComplete-Bockp8yA.js",
 "./assets/OrdersView-BuelTkM6.js",
 "./assets/PartPicture-YcRTr1gY.js",
 "./assets/PatternDialog-BL632ywW.js",
 "./assets/Photos--etOinLd.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-BiDI5ZdU.js",
 "./assets/QuoteDialog-z6_o3HZ5.js",
 "./assets/ReportDialog-XNiIkEuO.js",
 "./assets/RevisionsPanel-Ct5_3TV1.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CZSZsXim.js",
 "./assets/RoomPanel-Bw0MaxNH.js",
 "./assets/RoomPlan-VGzqtlP1.js",
 "./assets/RunSheets-DQNF8t5A.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BvYpaJgF.js",
 "./assets/SetUpCnc-BSImQU6k.js",
 "./assets/ShapeCard-DydOahEM.js",
 "./assets/ShapeMark-DofwTN4N.js",
 "./assets/ShopDrawingsDialog-DmicopRC.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-BSFAyY0N.js",
 "./assets/ShortcutSheet-Dd2TW1jd.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CV4Qfl0y.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-H2OoDnhl.js",
 "./assets/TallDoorsDialog-sTbW2rlf.js",
 "./assets/WallEditor-CbcxE3aB.js",
 "./assets/WallElevation-qQpEe5QU.js",
 "./assets/WeekView-DT-yAcfm.js",
 "./assets/WhatYouMake-CI1T_a5p.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DfS-K2N1.js",
 "./assets/backupRun-GHZA7cvw.js",
 "./assets/bad-spots-euUkDr8U.js",
 "./assets/brep-C4Ql8o69.js",
 "./assets/build-sheet-CWrtPV-X.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-6fnBzU5b.js",
 "./assets/change-order-Dvq6YcGH.js",
 "./assets/changelog-CqmX_n31.js",
 "./assets/cnc-aXLwrJCY.js",
 "./assets/commands-BBfIfh8I.js",
 "./assets/commands-DRFiWged.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-C_aaRdsY.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-iztSCOgP.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DAU4Gq-h.js",
 "./assets/engine-DtUMoj9X.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-BfnmpHQQ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-ByZTgPB2.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-Df3xQDst.js",
 "./assets/index-CY7xOQte.js",
 "./assets/index-ECajscIx.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-R-A7KWue.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CKCkik2k.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-D0mWvr-v.js",
 "./assets/model-gEJTFdaK.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-BLDVEN9z.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-XMha8rIt.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-BWF_3rfH.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-DN8wHmTp.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-DSEqRL1D.js",
 "./assets/plugins-0Gq3NnJy.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-B7hO2dcp.js",
 "./assets/price-book-BRZTdZOe.js",
 "./assets/priceBookStore-BLw9LUyo.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Dsq9cD4x.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-mCUsEWeL.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-B6CX0dfG.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-CxaYluwo.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-C5aBKIPQ.js",
 "./assets/sketchExport-BQ8Ga4Km.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Ckd6R7WX.js",
 "./assets/syncRun-DoVB9xt1.js",
 "./assets/syncStatus-X8hGchji.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DBetsLyB.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-D60GL_VT.js",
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
