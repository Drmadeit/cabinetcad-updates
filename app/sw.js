// CabinetCAD 0.7.169: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.169-2998c55b";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CCPm2omX.js",
 "./assets/AccessoryPicker-Bp7NR5oa.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CX_RfRQk.js",
 "./assets/ArrangeTools-CXvliJ1q.js",
 "./assets/AssistantPanel-bwCV5bDj.js",
 "./assets/BackupPlace-Rqkt48WF.js",
 "./assets/BallparkDialog-sYc_v4N3.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-B3d68FfI.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-C8Lvki_6.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-C_nIOiN7.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-dADMjW3G.js",
 "./assets/CabinetDrawing-CK3IhVqH.js",
 "./assets/CabinetParts-B-j4cWj-.js",
 "./assets/CadImport-B2rXoRRz.js",
 "./assets/CarveDialog-B-wuzPV2.js",
 "./assets/CheatSheet-cY3ivTIb.js",
 "./assets/CncPanel-D7g6K3q4.js",
 "./assets/CncQuoteDialog-3stSWx-x.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-BjRgJz_H.js",
 "./assets/CommandBox-B3yk6Wf_.js",
 "./assets/CommunityPanel-BLmUzWFz.js",
 "./assets/CutListView-Dsd-FLyH.js",
 "./assets/CutViewer-CWpPXG0z.js",
 "./assets/DrawerBoxPage-CpZZ0SXz.js",
 "./assets/DrawingSet-B-51Mxcn.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BedldK77.js",
 "./assets/FeatureMenu-DoNjbJnd.js",
 "./assets/FitDialog-DArZ7LPw.js",
 "./assets/FixtureCard-CgqEcAcO.js",
 "./assets/FridgePanelDialog-DkwhYZp7.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CR5-rLgV.js",
 "./assets/HoodPage-BntFHHLD.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-Gw0tiMqf.js",
 "./assets/InteriorEditor-DSc6kZiz.js",
 "./assets/JobDetailsBox-BqmeXkMJ.js",
 "./assets/LabelSheets-BOyErNTG.js",
 "./assets/MachineSetup-CqUIq4hN.js",
 "./assets/MatchOverlay-DQbPrR5D.js",
 "./assets/MaterialSwap-ByGhCMGK.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-n9YferZm.js",
 "./assets/Model3D-58mgNZgx.js",
 "./assets/MoneyViews-B61ygfAT.js",
 "./assets/NotComplete-BTHTe__-.js",
 "./assets/OrdersView-vhhYjMrz.js",
 "./assets/PartPicture-9mEsihOE.js",
 "./assets/PatternDialog-HDwKvSvD.js",
 "./assets/Photos--8VzWZvg.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-Bfbe8dSm.js",
 "./assets/QuoteDialog-Cnnwd2QT.js",
 "./assets/ReportDialog-D4pQYkrS.js",
 "./assets/RevisionsPanel-DuTk7CvU.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-Cs4rpsZe.js",
 "./assets/RoomPanel-BPa-Y8RP.js",
 "./assets/RoomPlan-clJAt18x.js",
 "./assets/RunSheets-CMtiiFTG.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BFqUML5q.js",
 "./assets/SetUpCnc-D74i6zn1.js",
 "./assets/ShapeCard-BIWx87H9.js",
 "./assets/ShapeMark-Bm6EViIP.js",
 "./assets/ShopDrawingsDialog-Cge87AGP.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShopFloor-nJJttr6v.js",
 "./assets/ShortcutSheet-CEoYvgoh.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-C6Pt010O.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CZl3FloV.js",
 "./assets/TallDoorsDialog-BFLMt0IG.js",
 "./assets/WallEditor-CLvbacwl.js",
 "./assets/WallElevation-BDgrujQV.js",
 "./assets/WeekView-DulnncQ_.js",
 "./assets/WhatYouMake-RKIXCREp.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BUuVr83K.js",
 "./assets/backupRun-Du1lhuQh.js",
 "./assets/bad-spots-CGVMBrlP.js",
 "./assets/brep-B-OrRAIJ.js",
 "./assets/build-sheet-Ct-R1GJN.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BqihyH-I.js",
 "./assets/change-order-CcnJ91Vr.js",
 "./assets/changelog-BryYA9Oh.js",
 "./assets/cnc-DRaKDl-7.js",
 "./assets/commands-CBk6oP-0.js",
 "./assets/commands-DrPQZOC5.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-D91ecyfR.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-Bz0z8qOK.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-URJboHu4.js",
 "./assets/engine-DsK3OW2x.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-DW5kF2oq.js",
 "./assets/gaps-DnOBNy-Z.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-ZGrxAKto.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-CnbeqK2_.js",
 "./assets/index-B0YuKeCu.js",
 "./assets/index-CePtevQ4.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-Du3Eh-fk.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DI2XAhQs.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DYw-WR7k.js",
 "./assets/model-CpC00VAM.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-BbtyEZkh.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-Vd1onmsL.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-DWL2tBo0.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-DitvSJHy.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-Di7JI4rM.js",
 "./assets/plugins-DQsAzmoX.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DR01tjIE.js",
 "./assets/price-book-Cb7seutb.js",
 "./assets/priceBookStore-BjO-ClQg.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-ZkMBUqlD.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BaOwUgHJ.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-D5Ema70U.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-CQaOJDwY.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BrWSsA1Y.js",
 "./assets/sketchExport-PrNo-Lqz.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-OMJa0SHb.js",
 "./assets/syncRun-RCaBWDMP.js",
 "./assets/syncStatus-CbXRgeDF.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-C1bKM9WG.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DKjOZjZo.js",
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
