// CabinetCAD 0.7.227: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.227-d359e5d9";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-5FCm3S0o.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccessoryPicker-much3aRk.js",
 "./assets/AccountPlace-By3KjS-d.js",
 "./assets/ArrangeTools-CkGWmmmj.js",
 "./assets/AssistantPanel-Bs_G3u_7.js",
 "./assets/BackupPlace-BvA23wWj.js",
 "./assets/BallparkDialog-kO2mAsBV.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-4slcVOEC.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-D7RJTc-X.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-ER6hBYRv.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-VV6L1hv3.js",
 "./assets/CabinetDrawing-hBDgB9-B.js",
 "./assets/CabinetParts-DtNcXmtW.js",
 "./assets/CadImport-BulcMuEq.js",
 "./assets/CarveDialog-DVhf42tL.js",
 "./assets/CheatSheet-C_Chfe3d.js",
 "./assets/CncPanel-DLVpZsdp.js",
 "./assets/CncQuoteDialog-CJXuaT91.js",
 "./assets/CncZonePage-B0kM40aV.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CommandBox-36lDUgml.js",
 "./assets/CommunityPanel-Blye-a7p.js",
 "./assets/CutListView-CsoHoSjd.js",
 "./assets/CutViewer-DyyQ6Kc6.js",
 "./assets/DrawerBoxPage-cieKKDX7.js",
 "./assets/DrawingSet-CHvypoT4.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CoQWECwx.js",
 "./assets/FeatureMenu-ClgZ9nEV.js",
 "./assets/FitDialog-CDNogP7b.js",
 "./assets/FixtureCard-D-6wV067.js",
 "./assets/FridgePanelDialog-Bcd7kmx0.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CGR83IJq.js",
 "./assets/HoodPage-4wVLm1_3.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DL4rkqhf.js",
 "./assets/InteriorEditor-C1mErjt2.js",
 "./assets/JobDetailsBox-BR72P2Nx.js",
 "./assets/LabelSheets-CwtX41Q1.js",
 "./assets/MachineSetup-DzAB8ORN.js",
 "./assets/MatchOverlay-EhKLNj7C.js",
 "./assets/MaterialSwap-DcTUt2bZ.js",
 "./assets/MeasureRoom-CCupmjWG.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BcxJ-yXY.js",
 "./assets/MoneyViews-D5P9KOdX.js",
 "./assets/NotComplete-DlFGce4h.js",
 "./assets/OrdersView-D0wckUD0.js",
 "./assets/PartPicture-7qF6Q6_q.js",
 "./assets/PatternDialog-BSLH1s6b.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BWXGTD5A.js",
 "./assets/PurchasePanel-CZWhd7Qq.js",
 "./assets/QuoteDialog-DJkty_bC.js",
 "./assets/ReportDialog-Dy2Bhk0j.js",
 "./assets/RevisionsPanel-6k9ObZ6K.js",
 "./assets/Room3D-BI-eXyjN.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-CzEI7iOj.js",
 "./assets/RoomPlan-bZ6hPRx3.js",
 "./assets/RunSheets-BbdFvVex.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BSFnhS6U.js",
 "./assets/SetUpCnc-kXXXQcNg.js",
 "./assets/ShapeCard-Dyh-rFqS.js",
 "./assets/ShapeMark-CsbM-ilk.js",
 "./assets/ShopDrawingsDialog-COQg-LiU.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-BYjxWSaL.js",
 "./assets/ShortcutSheet-DV_0gORG.js",
 "./assets/SignOffDialog-B16dnexG.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BFjq2Pme.js",
 "./assets/TallDoorsDialog-DAavTe6A.js",
 "./assets/WallEditor-vyFTC-W_.js",
 "./assets/WallElevation-CLkKkcxU.js",
 "./assets/WeekView-MenPREuT.js",
 "./assets/WhatYouMake-CoHohIs4.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-i70XCqHZ.js",
 "./assets/backupRun-DCncAa0U.js",
 "./assets/bad-spots-CNefhflG.js",
 "./assets/brep-DXRsS4g9.js",
 "./assets/build-sheet-BJSfgwUj.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DYq1dmpB.js",
 "./assets/change-order-BlekQaOn.js",
 "./assets/changelog-CdM1QCU9.js",
 "./assets/cnc-DvERVqQD.js",
 "./assets/commands-BtoqMctw.js",
 "./assets/commands-DzWhn7v9.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CO_w1kGG.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BMFomenC.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-C3GE7CTi.js",
 "./assets/engine-BhgmzgAE.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-CG5wwuZz.js",
 "./assets/gaps-CTWyTPAR.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Dq5H_J3Z.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-BqA-6GCP.js",
 "./assets/index-DdVqh8qj.js",
 "./assets/index-DqWB2rRb.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BRInnu4k.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CE3_GNh3.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Bponan0N.js",
 "./assets/model-HkkueOjt.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-Du-l77u8.js",
 "./assets/outlinesOut-uF9yKBR0.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-B5qh3RPk.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-DeT1TO_f.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-DzFT8F6S.js",
 "./assets/plugins-BHiCCMXb.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CL5EhQWW.js",
 "./assets/price-book-Iyfc3PHt.js",
 "./assets/priceBookStore-B1_EM6zR.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-B0n7Ikf9.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-CstF-ub8.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-Dn2WYSux.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-5kDHV0gY.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-C6keTSeM.js",
 "./assets/sketchExport-UwUupmql.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DfFx91Jh.js",
 "./assets/syncRun-Y2iS2esM.js",
 "./assets/syncStatus-Bn4_nck4.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-CitBDvtl.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DrhB3WOJ.js",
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
