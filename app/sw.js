// CabinetCAD 0.7.156: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.156-ee2ffdc3";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BiIUo5u-.js",
 "./assets/AccessoryPicker-DJUtNdzn.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BBIYdicn.js",
 "./assets/ArrangeTools-tvnC2g71.js",
 "./assets/AssistantPanel-DATb9DLP.js",
 "./assets/BackupPlace-ajS_zlBv.js",
 "./assets/BallparkDialog-BiuI_5FU.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-fNo-6T_j.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-D7xUcrDp.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-B31edAAO.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DIJQh5pE.js",
 "./assets/CabinetDrawing-DlBVI3W1.js",
 "./assets/CabinetParts-CqPV0tAA.js",
 "./assets/CadImport-C5hT5CFx.js",
 "./assets/CarveDialog-CzjkgcQK.js",
 "./assets/CheatSheet-BS1gIEXi.js",
 "./assets/CncPanel-BCDxsga8.js",
 "./assets/CncQuoteDialog-CEcvemBB.js",
 "./assets/CncZonePage-B1nkdyte.css",
 "./assets/CncZonePage-Cvhey5bE.js",
 "./assets/CommandBox-CP_MRjyE.js",
 "./assets/CommunityPanel-BSC0jVOm.js",
 "./assets/CutListView-B_RJ5cTn.js",
 "./assets/CutViewer-BsdFZff0.js",
 "./assets/DrawerBoxPage-R4JjEJwh.js",
 "./assets/DrawingSet-CSlX-b8S.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Bf06P3IM.js",
 "./assets/FeatureMenu-Cu_iGCcF.js",
 "./assets/FitDialog-CgDVms2W.js",
 "./assets/FixtureCard-BhLAZBsY.js",
 "./assets/FridgePanelDialog-BDHkf5v9.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-Ci_dvdnN.js",
 "./assets/HoodPage-Ce6ew0uv.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-D-JTyNN8.js",
 "./assets/InteriorEditor-CQzj9sch.js",
 "./assets/JobDetailsBox-B7y8RxXH.js",
 "./assets/LabelSheets-Cvv0mbmO.js",
 "./assets/MachineSetup-Cglp6ls5.js",
 "./assets/MatchOverlay-DoXBozpt.js",
 "./assets/MaterialSwap-D7JumsVP.js",
 "./assets/MeasureRoom-DY8JMhNI.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-W0C3wWFQ.js",
 "./assets/MoneyViews-B9T9Tyaz.js",
 "./assets/NotComplete-CBeTVb1l.js",
 "./assets/OrdersView-BrmY07Hs.js",
 "./assets/PartPicture-BcCSibbq.js",
 "./assets/PatternDialog-CklUnT85.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BKDYH1k_.js",
 "./assets/PurchasePanel-CE3PLCj_.js",
 "./assets/QuoteDialog-_BDHT_ms.js",
 "./assets/ReportDialog-D0GgVU9M.js",
 "./assets/RevisionsPanel-BcBtPocb.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DyW-I1Ab.js",
 "./assets/RoomPanel-D4ucUZLD.js",
 "./assets/RoomPlan-CKs4nObh.js",
 "./assets/RunSheets-BhbUdQDd.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-D4HlGySN.js",
 "./assets/SetUpCnc-CDFVZ1OU.js",
 "./assets/ShapeCard-C4he7x0d.js",
 "./assets/ShapeMark-DlnsNE5v.js",
 "./assets/ShopDrawingsDialog-BkeFz0Iy.js",
 "./assets/ShopFloor-BAyOpyNa.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-nQLGksds.js",
 "./assets/SignOffDialog-BK7TgItm.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DGBpp63Q.js",
 "./assets/TallDoorsDialog-DJ7QLT5W.js",
 "./assets/WallEditor-BCcb9c9b.js",
 "./assets/WallElevation-Ddh2UwMx.js",
 "./assets/WeekView-Cm5ki-sg.js",
 "./assets/WhatYouMake-DG9KsvkP.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BRBoPcGk.js",
 "./assets/backupRun-DXeJ6bIH.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-BGVnpiAL.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CaBBn293.js",
 "./assets/change-order-NV7Mrhq3.js",
 "./assets/changelog-mGfGec23.js",
 "./assets/cnc-Bv60lPsE.js",
 "./assets/commands-C3T0Ccie.js",
 "./assets/commands-Du3UU5by.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-B_pZxELa.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BLS72gCk.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-CjNX1qZB.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Ct4o2dMm.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-BFjLSeQd.js",
 "./assets/index-BITmxm0d.js",
 "./assets/index-CePtevQ4.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BSdYsA9c.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-KPjD0I_6.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-B9koQuDx.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DzHACFyE.js",
 "./assets/outlinesOut-AVS-cW-r.js",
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
 "./assets/plugins-DAfJLHRf.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CxSfGjvk.js",
 "./assets/price-book-DCMZEzx6.js",
 "./assets/priceBookStore-CjuK5E1o.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DYP4SwTU.js",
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
 "./assets/shopViews-BFzOHx9Y.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-DCR8SGzG.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-v3R7c9oP.js",
 "./assets/syncRun-KA2F8nH1.js",
 "./assets/syncStatus-CwmmMr6e.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DqnkSbDf.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CrZNK7ub.js",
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
