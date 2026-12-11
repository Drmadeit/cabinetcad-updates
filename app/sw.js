// CabinetCAD 0.7.131: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.131-cac391aa";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BWDa5-Qa.js",
 "./assets/AccessoryPicker-B_YDhgTR.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-D1NW6sXO.js",
 "./assets/ArrangeTools-BHaTpjA1.js",
 "./assets/AssistantPanel-BURcToqB.js",
 "./assets/BackupPlace-BzH0z8Hm.js",
 "./assets/BallparkDialog-B6RYnSjt.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-hp_B3ozo.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CAgX6HyY.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-DgyoNPdJ.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CkL6c5JY.js",
 "./assets/CabinetDrawing-D1quoDOu.js",
 "./assets/CabinetParts-BKLPkCSk.js",
 "./assets/CadImport-N-Q-hgq9.js",
 "./assets/CarveDialog-BbeK8_UZ.js",
 "./assets/CheatSheet-DylSUgGa.js",
 "./assets/CncPanel-GyJTLwmU.js",
 "./assets/CncQuoteDialog-DB9mH6G9.js",
 "./assets/CommandBox-Bo_LvZP4.js",
 "./assets/CommunityPanel-BLaPYMbH.js",
 "./assets/CutListView-34KJkWQ6.js",
 "./assets/CutViewer-Bs-BjCPf.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-DcGHSfdx.js",
 "./assets/DrawingSet-4D6A4che.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-D2L9mTDt.js",
 "./assets/FeatureMenu-BLpvem5f.js",
 "./assets/FitDialog-DHx66i8B.js",
 "./assets/FixtureCard-TO-KGd7y.js",
 "./assets/FridgePanelDialog-CYUdct5L.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-BapDvCYJ.js",
 "./assets/HoodPage-C0j9D0LZ.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DP701EO2.js",
 "./assets/InteriorEditor-CrWgwi8W.js",
 "./assets/JobDetailsBox-yqpSSzbF.js",
 "./assets/LabelSheets-DekfvxBw.js",
 "./assets/MachineSetup-BQGpZyfh.js",
 "./assets/MatchOverlay-bkz9o75u.js",
 "./assets/MaterialSwap-BEEsRDZq.js",
 "./assets/MeasureRoom-Ci0WRTHt.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-YeFWfL-O.js",
 "./assets/MoneyViews-ttJRXFNW.js",
 "./assets/NotComplete-D3Pg3oRH.js",
 "./assets/OrdersView-GfVmhXFH.js",
 "./assets/PartPicture-DPOtlBh7.js",
 "./assets/PatternDialog-DwX66_wG.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-UwrmtQ_P.js",
 "./assets/PurchasePanel-Cp5af_Yq.js",
 "./assets/QuoteDialog-D-HADGWb.js",
 "./assets/ReportDialog-VYBWkIZq.js",
 "./assets/RevisionsPanel-CiTQ1hst.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BXOt6bNc.js",
 "./assets/RoomPanel-C7igNueH.js",
 "./assets/RoomPlan-xYSTDPgY.js",
 "./assets/RunSheets-DAxdDxJ_.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-XJ_oLi0X.js",
 "./assets/SetUpCnc-LAWmrQH8.js",
 "./assets/ShapeCard-grJkVjQJ.js",
 "./assets/ShapeMark-DHtYsO5X.js",
 "./assets/ShopDrawingsDialog-BL5o0F0t.js",
 "./assets/ShopFloor-98eUGAZ-.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-8Z53r1cm.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-lWW-l6JI.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-n3JQcjTP.js",
 "./assets/TallDoorsDialog-D04xAgai.js",
 "./assets/WallEditor-RlOopN65.js",
 "./assets/WallElevation-itha8c2i.js",
 "./assets/WeekView-Bye3Q6Ba.js",
 "./assets/WhatYouMake-DFcGV_Pq.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-Cfu_VO16.js",
 "./assets/backupRun-DIhX_hnf.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-CuSX34KG.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-3x5bI7nW.js",
 "./assets/change-order-Ctb7-XWt.js",
 "./assets/changelog-DSlwnWeB.js",
 "./assets/cnc-BExjeh5T.js",
 "./assets/commands-C3T0Ccie.js",
 "./assets/commands-C4EzJIP7.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-BXMpYqSr.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BLS72gCk.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-CJVYvWot.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Bhcy1YK3.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-Dn8FUFmx.js",
 "./assets/index-BnYf91Ss.css",
 "./assets/index-Ca0vVOVk.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-CE96yDOB.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-n9mIvomy.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-DF46fKRS.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DBPyPk61.js",
 "./assets/outlinesOut-BIyuy4EX.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-BU2WJqLu.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-C8MmmGj5.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-kaoOLIRG.js",
 "./assets/plugins-CFlMHT4a.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price--X0zDdie.js",
 "./assets/price-book-DK7xm3_x.js",
 "./assets/priceBookStore-DwoX0Ozo.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Dn4qy6vQ.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-CDh48Sk-.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-BGEt2TV6.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-gKwQ-iNN.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-4uFG16Kf.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-IvwGXJp5.js",
 "./assets/syncRun-CiEJERJp.js",
 "./assets/syncStatus-CLmwayY5.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-CcZoliEr.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BfxhiC5b.js",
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
