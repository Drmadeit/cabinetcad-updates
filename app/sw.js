// CabinetCAD 0.7.122: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.122-a2e04b36";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-5Z1HkpO4.js",
 "./assets/AccessoryPicker-B0zuAn0Y.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-8sz3lwyP.js",
 "./assets/ArrangeTools-45SslvU6.js",
 "./assets/AssistantPanel-ChNmo_GC.js",
 "./assets/BackupPlace-j-KH4OtK.js",
 "./assets/BallparkDialog-D3mKNwlG.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CZyh36ZC.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CNZydxhY.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-C2JQJi3G.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DtbKrxwh.js",
 "./assets/CabinetDrawing-n3fplFlj.js",
 "./assets/CabinetParts-BVh0ORfy.js",
 "./assets/CadImport-DgFesqYP.js",
 "./assets/CarveDialog-Dk41gwQ9.js",
 "./assets/CheatSheet-D_aR9z34.js",
 "./assets/CncPanel-KS7saPMf.js",
 "./assets/CncQuoteDialog-DmhbbZxt.js",
 "./assets/CommandBox-D6lWxqEW.js",
 "./assets/CommunityPanel-UX0OvFbw.js",
 "./assets/CutListView-DCUDLx_O.js",
 "./assets/CutViewer-BJs2uIFI.js",
 "./assets/DrawerBoxPage-Be2LlpKj.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-It9O5aea.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-C9RSiqTH.js",
 "./assets/FeatureMenu-uqysLcIs.js",
 "./assets/FitDialog-BolWIgaa.js",
 "./assets/FixtureCard-BDax7GY7.js",
 "./assets/FridgePanelDialog-BaNNhEr6.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CHVNpWdq.js",
 "./assets/HoodPage-CADwmWyI.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-bulcDg0u.js",
 "./assets/InteriorEditor-HCGQUPVB.js",
 "./assets/JobDetailsBox-DAIzTPOM.js",
 "./assets/LabelSheets-DfoqK7hE.js",
 "./assets/MachineSetup-CICye8-P.js",
 "./assets/MatchOverlay-CdmP7Z2n.js",
 "./assets/MaterialSwap-DgLNDzcb.js",
 "./assets/MeasureRoom-DJCpS6kh.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-C70GyMD6.js",
 "./assets/MoneyViews-5YBLhLWy.js",
 "./assets/NotComplete-DuYSdLHd.js",
 "./assets/OrdersView-B9PexfmI.js",
 "./assets/PartPicture-BK8V37Jx.js",
 "./assets/PatternDialog-BQldgOlq.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DTEX-78U.js",
 "./assets/PurchasePanel-DDBMVVkX.js",
 "./assets/QuoteDialog-CRSOpzgK.js",
 "./assets/ReportDialog-CPOFXMz_.js",
 "./assets/RevisionsPanel-BFc02fTi.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BivdLLso.js",
 "./assets/RoomPanel-Din7YNPV.js",
 "./assets/RoomPlan-8vvqBBns.js",
 "./assets/RunSheets-Dj5Brn5q.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DsRLKqDs.js",
 "./assets/SetUpCnc-DPO6w1mX.js",
 "./assets/ShapeCard-CJm84-KU.js",
 "./assets/ShapeMark-dXPpzrWA.js",
 "./assets/ShopDrawingsDialog-DuH8nfWE.js",
 "./assets/ShopFloor-D8z5L-xD.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-QqkZiM1f.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DWbmKEwo.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DKbeVyoo.js",
 "./assets/TallDoorsDialog-D2JIh2gE.js",
 "./assets/WallEditor-DBSExz-q.js",
 "./assets/WallElevation-BX9kaPtB.js",
 "./assets/WeekView-DDipKYYC.js",
 "./assets/WhatYouMake-CNtuudIF.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-V1rLCV3P.js",
 "./assets/backupRun-StLFDWqH.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-DGDRpUrr.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-B8Cmj1KA.js",
 "./assets/change-order-vzzjz9hJ.js",
 "./assets/changelog-oKw1V250.js",
 "./assets/cnc-B_XsKwsZ.js",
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
 "./assets/drawnStockNow-BPNt0MFV.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-8wGD1pHa.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-D1_FoRfM.js",
 "./assets/index-BnYf91Ss.css",
 "./assets/index-CqIx-pmv.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-CE96yDOB.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-5UO7nM4x.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-BGIu_4W3.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-7LFmUCd0.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-D-5Dg08B.js",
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
 "./assets/plugins-CXszZ4RG.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BGwc0ebq.js",
 "./assets/price-book-RMZ1LGmo.js",
 "./assets/priceBookStore-BXMi6vnj.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-C0oVTbzH.js",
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
 "./assets/shopViews-cKZR_XJt.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-DsV0k8Rf.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-1yd1s9Ga.js",
 "./assets/syncRun-CQKxYVEF.js",
 "./assets/syncStatus-D7tLfRUP.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-Ck-tIbYZ.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-C1b7zn5v.js",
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
