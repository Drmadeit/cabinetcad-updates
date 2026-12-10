// CabinetCAD 0.7.114: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.114-4494fe54";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CnQ6rCZJ.js",
 "./assets/AccessoryPicker-DXOIXE70.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DzxKxTRE.js",
 "./assets/ArrangeTools-CQcnbtql.js",
 "./assets/AssistantPanel-CO7Pr_In.js",
 "./assets/BackupPlace-OkOaezdL.js",
 "./assets/BallparkDialog-DNQqUabo.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CofWlbgd.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BqeKimNY.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-Bm8rxQFt.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BHeaFK1K.js",
 "./assets/CabinetDrawing-CJ80PCaX.js",
 "./assets/CabinetParts-jTJ_XSQ4.js",
 "./assets/CadImport-y9vIX_Ik.js",
 "./assets/CarveDialog-Ddp0tj45.js",
 "./assets/CheatSheet-DeaTwloj.js",
 "./assets/CncPanel-CScCDGbW.js",
 "./assets/CncQuoteDialog-BFq6JnkU.js",
 "./assets/CommandBox-CmfREJET.js",
 "./assets/CommunityPanel-CSz6XuEH.js",
 "./assets/CutListView-DwIhMMUc.js",
 "./assets/CutViewer-XlieTKCb.js",
 "./assets/DrawerBoxPage-BqUVtnfi.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-CN-rAP9G.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DNowXJdV.js",
 "./assets/FeatureMenu-FE1EPaTO.js",
 "./assets/FitDialog-BZxCrw5n.js",
 "./assets/FixtureCard-CJgzi9GM.js",
 "./assets/FridgePanelDialog-DnxKHoB4.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-BlE14nCc.js",
 "./assets/HoodPage-CRZ-0ZNq.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-0RFaKspS.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-ROFpSEqf.js",
 "./assets/JobDetailsBox-xO2DnwfM.js",
 "./assets/LabelSheets-CAwzpeRQ.js",
 "./assets/MachineSetup-_INpTi1R.js",
 "./assets/MatchOverlay-ClWvjYIM.js",
 "./assets/MaterialSwap-D6ftOAJ6.js",
 "./assets/MeasureRoom-CMPolXyP.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-C6CBgP1d.js",
 "./assets/MoneyViews-CpXAsqVe.js",
 "./assets/NotComplete-BqB5YE-e.js",
 "./assets/OrdersView-Do-rimjP.js",
 "./assets/PartPicture-C707KW6v.js",
 "./assets/PatternDialog-CiYJViFa.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DG_6vILw.js",
 "./assets/PurchasePanel-afWuDfRx.js",
 "./assets/QuoteDialog-DJN2U-xI.js",
 "./assets/ReportDialog-FhyV211D.js",
 "./assets/RevisionsPanel-BbWMFZ-c.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-Yn3E0M-i.js",
 "./assets/RoomPanel-B8FWm4x7.js",
 "./assets/RoomPlan-CmItZJbt.js",
 "./assets/RunSheets-BZhHnbTT.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-D26zAHhe.js",
 "./assets/SetUpCnc-DafiijEf.js",
 "./assets/ShapeCard-CXux_MbA.js",
 "./assets/ShapeMark-BaVDYCJI.js",
 "./assets/ShopDrawingsDialog-D47_3W_3.js",
 "./assets/ShopFloor-CubCgtsi.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-CN5o40eV.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-sZ-iQp_c.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-aURNiPx-.js",
 "./assets/TallDoorsDialog-D476rXp-.js",
 "./assets/WallEditor-xCuj1qU2.js",
 "./assets/WallElevation-Dsr3y2FN.js",
 "./assets/WeekView-B3iwZfSS.js",
 "./assets/WhatYouMake-CtscdnT8.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DT3ngcnN.js",
 "./assets/backupRun-vCP2rfTQ.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-DFDtK21b.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CfRLL-BR.js",
 "./assets/change-order-C7BnUUQo.js",
 "./assets/changelog-CXECfNfg.js",
 "./assets/cnc-BjAEoPkX.js",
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
 "./assets/drawnStockNow-BACfjquL.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BsukV8-w.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-Be968Mld.js",
 "./assets/index-CP4gB6-6.js",
 "./assets/index-ClU2Al_k.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-CE96yDOB.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BMIt9Jxh.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-Vq_mA-cn.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-bPOPO8xY.js",
 "./assets/outlinesOut-BhKvxi3s.js",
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
 "./assets/plugins-BGbfztfv.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-B1_iqKkZ.js",
 "./assets/price-book-Dfsb3wv0.js",
 "./assets/priceBookStore-CBxzhcge.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-C9ZS1zCh.js",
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
 "./assets/shopViews-B4AImEfS.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-DpVZMlKU.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-C5OBpXS8.js",
 "./assets/syncRun-BQNcdmGe.js",
 "./assets/syncStatus-q1whRqVw.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BAy448dT.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-ByRE1ber.js",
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
