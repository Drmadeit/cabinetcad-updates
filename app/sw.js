// CabinetCAD 0.7.168: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.168-cf8ebdd9";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CCBPfjkT.js",
 "./assets/AccessoryPicker-CsPpjw4z.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-B3bIiFec.js",
 "./assets/ArrangeTools-CdymU7B1.js",
 "./assets/AssistantPanel-DElQ7Wvv.js",
 "./assets/BackupPlace-B18p11R4.js",
 "./assets/BallparkDialog-C7A-Pb3p.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Dk7ko1SL.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BHJn4WBf.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BIrdMF-q.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BwzMRJNq.js",
 "./assets/CabinetDrawing-Dzji2hKx.js",
 "./assets/CabinetParts-z84GFeMk.js",
 "./assets/CadImport-BLIOIEor.js",
 "./assets/CarveDialog-veCbIKPC.js",
 "./assets/CheatSheet-BzqnA07a.js",
 "./assets/CncPanel-BcyV-rbt.js",
 "./assets/CncQuoteDialog-BzGSmRgC.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-J89SlrJm.js",
 "./assets/CommandBox-C-Hex6Uk.js",
 "./assets/CommunityPanel-cR3eBVW2.js",
 "./assets/CutListView-nAZuSiWd.js",
 "./assets/CutViewer-CB6AV1-Z.js",
 "./assets/DrawerBoxPage-DBLJT1pc.js",
 "./assets/DrawingSet-ChYQa5wH.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CrWiNp01.js",
 "./assets/FeatureMenu-BmFlcOwr.js",
 "./assets/FitDialog-CXnFIG3i.js",
 "./assets/FixtureCard-D2KuU2IE.js",
 "./assets/FridgePanelDialog-Bx4NodIJ.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DtVaTOua.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DX5kIELf.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-BQH_cbAU.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-_6e4mMV-.js",
 "./assets/JobDetailsBox-C19O-j71.js",
 "./assets/LabelSheets-CM8VfkKg.js",
 "./assets/MachineSetup-DnMisfH0.js",
 "./assets/MatchOverlay-BJI_YzAc.js",
 "./assets/MaterialSwap-rpViP18s.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-rpQ7kPTO.js",
 "./assets/Model3D-DDHhS-bZ.js",
 "./assets/MoneyViews-CPbKj11w.js",
 "./assets/NotComplete-2hTLeIMk.js",
 "./assets/OrdersView-OH5sVcCy.js",
 "./assets/PartPicture-4PlI38Gc.js",
 "./assets/PatternDialog-Clq1AzaU.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DB7ps-n_.js",
 "./assets/PurchasePanel-hdAZafws.js",
 "./assets/QuoteDialog-Kf3jrIna.js",
 "./assets/ReportDialog-Bl-n9Qlz.js",
 "./assets/RevisionsPanel-CETd5xe7.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CCXT2VUV.js",
 "./assets/RoomPanel-CgBGDRC6.js",
 "./assets/RoomPlan-BO8eKOL8.js",
 "./assets/RunSheets-0mkbZNEA.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DhDUpMRN.js",
 "./assets/SetUpCnc-gKXt-a3h.js",
 "./assets/ShapeCard-DKUpiYOP.js",
 "./assets/ShapeMark-DorughYe.js",
 "./assets/ShopDrawingsDialog-sklwoneb.js",
 "./assets/ShopFloor-DBYLt5X8.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-B0JK6wlh.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CIDGnb1k.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-Cnt7eVOI.js",
 "./assets/TallDoorsDialog-BRm6Dwuw.js",
 "./assets/WallEditor-DkxGCavh.js",
 "./assets/WallElevation-SA4qMP2L.js",
 "./assets/WeekView-C7tW2nsb.js",
 "./assets/WhatYouMake-x_4mWdI-.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-Ch9fd_sf.js",
 "./assets/backupRun-3khKHzjk.js",
 "./assets/bad-spots-CQ13mpSq.js",
 "./assets/brep-BDjXwI4e.js",
 "./assets/build-sheet-BfaxW9XF.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-Cq1jMwps.js",
 "./assets/change-order-BdbMOMSK.js",
 "./assets/changelog-B8HMFSkW.js",
 "./assets/cnc-BYN8lpo0.js",
 "./assets/commands-C3T0Ccie.js",
 "./assets/commands-Ct0wEtom.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-Cy1w-cRU.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BLS72gCk.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-Cqz2r4M9.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-C9n3ryhm.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-BrVuTW72.js",
 "./assets/index-CePtevQ4.css",
 "./assets/index-DNqJLs3I.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-CjyesX7G.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CsXHaBDw.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-Coz_59Iv.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-Cd_PSuwy.js",
 "./assets/outlinesOut-BGViLmus.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-Cq7DAyM-.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-C8MmmGj5.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-kaoOLIRG.js",
 "./assets/plugins-EKKINV8I.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-1iajRykj.js",
 "./assets/price-book-RKHIHZSS.js",
 "./assets/priceBookStore-DMr6NVXk.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BPaVHh-_.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-CDh48Sk-.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-BzUTV3D_.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-DGjAh5w5.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-qfLjPMKH.js",
 "./assets/sketchExport-Cbt4SCXc.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CfHlFiUf.js",
 "./assets/syncRun-Ct63gJt3.js",
 "./assets/syncStatus-BtG7iS_A.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DNNBn0sG.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-B8stpDYF.js",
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
