// CabinetCAD 0.6.74: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.74-96a0d5a3";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoryPicker-B5dgDb3w.css",
 "./assets/AccessoryPicker-BL5FsEKh.js",
 "./assets/AccountPlace-BpKHGrYb.js",
 "./assets/AssistantPanel-DpHa8is-.js",
 "./assets/BackupPlace-BEkla7sp.js",
 "./assets/BallparkDialog-DWPOdK5G.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BzO0x2fa.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BPkZgDz9.js",
 "./assets/BuilderShell-DB2QIsxW.js",
 "./assets/BuilderShell-DtGPKepX.css",
 "./assets/BuildersPage-DyPrcNAr.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-C2Kt3oYN.js",
 "./assets/CabinetDrawing-Byhp3SXA.js",
 "./assets/CabinetParts-B4ca6aGZ.js",
 "./assets/CadImport-91BA4EMU.js",
 "./assets/CarveDialog-CIfeTPM3.js",
 "./assets/CheatSheet-CR8AAOT3.js",
 "./assets/CncPanel-_V4Sc9l8.js",
 "./assets/CommandBox-C_0K72AU.js",
 "./assets/CommunityPanel-CmolK4T6.js",
 "./assets/CutListView-C9QqDwDG.js",
 "./assets/CutViewer-BJI2TP7m.js",
 "./assets/DrawerBoxPage-9uqiFLIf.js",
 "./assets/DrawerBoxPage-DEWi7r_A.css",
 "./assets/DrawingSet-DqS5RKVo.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Ddbv_aNP.js",
 "./assets/FeatureMenu-RrzNloAN.js",
 "./assets/FitDialog-CY_Fo-rE.js",
 "./assets/FixtureCard-BGM-JF5O.js",
 "./assets/FridgePanelDialog-9DJx1TRy.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-C1IxOO49.js",
 "./assets/HoodPage-BT3JAgRP.css",
 "./assets/HoodPage-DOTMscem.js",
 "./assets/HoodShapes-D_3QJ_Ma.js",
 "./assets/InstallPacket-BJPovVVc.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-CLdFpRsq.js",
 "./assets/JobDetailsBox-C37NJTEg.js",
 "./assets/LabelSheets-D8T9WZWT.js",
 "./assets/MachineSetup-DqKDGs0V.js",
 "./assets/MatchOverlay-DopkJaCI.js",
 "./assets/MaterialSwap-CgdlnIkU.js",
 "./assets/MeasureRoom-CLoV9Iv7.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-CBfTpTnt.js",
 "./assets/NotComplete-CG7gXUkd.js",
 "./assets/OrbitControls-CchZAuNP.js",
 "./assets/OrdersView-C4PDOvA5.js",
 "./assets/PartPicture-DejeYIoD.js",
 "./assets/PatternDialog-DtNw6-Tc.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BQssFqzT.js",
 "./assets/PurchasePanel-DGS862ca.js",
 "./assets/QuoteDialog-HCDPwDKM.js",
 "./assets/ReportDialog-r2iR96Pb.js",
 "./assets/RevisionsPanel-Cle-V2Pt.js",
 "./assets/Room3D-CFxsFc3T.js",
 "./assets/RoomPanel--kjIbvSo.js",
 "./assets/RoomPlan-BbX-86SS.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-mZFGtbWO.js",
 "./assets/SawPlanView-DXroWtab.js",
 "./assets/SetUpCnc-Dw51088A.js",
 "./assets/ShapeCard-BDKRJq9v.js",
 "./assets/ShapeMark-BtOpMVxK.js",
 "./assets/ShopDrawingsDialog-Cdw0txfJ.js",
 "./assets/ShopFloor-DiZotVzc.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-C0Vy4fO2.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-rpBhidIV.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-D-SWuK6k.js",
 "./assets/TallDoorsDialog-D8aoZyEF.js",
 "./assets/WallEditor-Du8Rgm3Y.js",
 "./assets/WallElevation-B6yPtw4l.js",
 "./assets/WeekView-DdPsi023.js",
 "./assets/WhatYouMake-DI-8tMDr.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-BNeCIxcI.js",
 "./assets/backupRun-Bk0_qnmW.js",
 "./assets/bad-spots-T_p5AIx8.js",
 "./assets/brep-hnIxiq0q.js",
 "./assets/build-sheet-SvrCATzl.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-D9wqGjVS.js",
 "./assets/change-order-BzOwjjFm.js",
 "./assets/changelog-1Csid86F.js",
 "./assets/cnc-D_yKm9EX.js",
 "./assets/commands-Vi9NTIgR.js",
 "./assets/commands-h0mSFWkn.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-BXZzRzWE.js",
 "./assets/detail-CAcIzXGI.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-CIZurY-S.js",
 "./assets/engine-C3RbHff6.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-D7387L8H.js",
 "./assets/gaps-CLgRyn2z.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-B71W3Ea6.js",
 "./assets/hoodParts-PBDP-F6f.js",
 "./assets/index-BICDfb9T.js",
 "./assets/index-CjegUHqb.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-qRZefhyO.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Y_rwk_Pm.js",
 "./assets/model-DZHlCAiL.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/node.browser-BoyJaWM-.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-D1_aIpEU.js",
 "./assets/partOutlines-BHSUpxdM.js",
 "./assets/parts-af1IKzEh.js",
 "./assets/pattern-IOHtuC3y.js",
 "./assets/photos-DXEGqNQ5.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-DAFATi1F.js",
 "./assets/plugins-J_T_GVKo.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Dh-USWpI.js",
 "./assets/price-book-DYFbi4V5.js",
 "./assets/priceBookStore-ByB52YQI.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Bcw5_7vz.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-Q0FK4uAa.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-CeQk7GO8.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-B0G180Ps.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-kTBo7mfJ.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DB6G3Jzd.js",
 "./assets/sketchExport-DCbg8eWg.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BymkULWQ.js",
 "./assets/syncRun-CwcfB5n3.js",
 "./assets/syncStatus-CP3h2mdQ.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Di1GRdS_.js",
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
