// CabinetCAD 0.7.93: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.93-8de3a4d7";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CiEixlIO.js",
 "./assets/AccessoryPicker-CMJHSIkD.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BokKccuv.js",
 "./assets/ArrangeTools-BqYBhXuD.js",
 "./assets/AssistantPanel-Dj7zRRn3.js",
 "./assets/BackupPlace-C0PcsS_J.js",
 "./assets/BallparkDialog-BUMLG438.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-C-dm43xy.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-D2V0-S0b.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-DqfY5Olb.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-B8sGH77V.js",
 "./assets/CabinetDrawing-DZ52O_E8.js",
 "./assets/CabinetParts-DnU2dJRh.js",
 "./assets/CadImport-ltGBNJrU.js",
 "./assets/CarveDialog-C7z2fnSO.js",
 "./assets/CheatSheet-6CTbYvUY.js",
 "./assets/CncPanel-7ZoIgdJo.js",
 "./assets/CncQuoteDialog-0SiU1ylH.js",
 "./assets/CommandBox-DAgg3kSo.js",
 "./assets/CommunityPanel-AQFrar4t.js",
 "./assets/CutListView-Nt1mk0Gh.js",
 "./assets/CutViewer-CRbGh1n5.js",
 "./assets/DrawerBoxPage-CR2kFwPp.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-bLILFglS.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BcOZgNG-.js",
 "./assets/FeatureMenu-C4odXhR8.js",
 "./assets/FitDialog-BJ9DxYZu.js",
 "./assets/FixtureCard-pCgIIdvH.js",
 "./assets/FridgePanelDialog-BFRx8SVm.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-BuZMn_kj.js",
 "./assets/HoodPage-CFxCz6YO.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DB-AK92B.js",
 "./assets/InteriorEditor-B71DB2pW.js",
 "./assets/JobDetailsBox-XiNbnIc6.js",
 "./assets/LabelSheets-B9DI2wuY.js",
 "./assets/MachineSetup-BIa2odrd.js",
 "./assets/MatchOverlay-BwAmoB2L.js",
 "./assets/MaterialSwap-OOaAVqCS.js",
 "./assets/MeasureRoom-CBijZ1dy.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BdV2gbWS.js",
 "./assets/MoneyViews-CKMqTQCG.js",
 "./assets/NotComplete-Bgr_-T-R.js",
 "./assets/OrdersView-Qb02e_M2.js",
 "./assets/PartPicture-CU1E2WKg.js",
 "./assets/PatternDialog-DA8V3Z45.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CEBfXgXI.js",
 "./assets/PurchasePanel-DXTxXTQM.js",
 "./assets/QuoteDialog-D7wnT9KR.js",
 "./assets/ReportDialog-BRKp4-Ff.js",
 "./assets/RevisionsPanel-BEIhCHJ4.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-Cb8q8m_A.js",
 "./assets/RoomPanel-p-IURqaI.js",
 "./assets/RoomPlan-DrZXg0Xn.js",
 "./assets/RunSheets-Br8QlCKM.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-C0Xm2DNS.js",
 "./assets/SetUpCnc-GiyRXlHs.js",
 "./assets/ShapeCard-buE1KedI.js",
 "./assets/ShapeMark-BRy5A6P0.js",
 "./assets/ShopDrawingsDialog-ot60fQ0g.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShopFloor-zZ0rAk-b.js",
 "./assets/ShortcutSheet-DMzwJ8aK.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DMQCPnNM.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DHr9qVl9.js",
 "./assets/TallDoorsDialog-Ja1qPdW5.js",
 "./assets/WallEditor-B62dxJDg.js",
 "./assets/WallElevation-CZshoIQB.js",
 "./assets/WeekView-NwhCmiVk.js",
 "./assets/WhatYouMake-CRLEZXXT.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-CWCZZJ3w.js",
 "./assets/backupRun-JPGNLm91.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-BlH6XOmV.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CIbVi_b2.js",
 "./assets/change-order-DJaB2_5B.js",
 "./assets/changelog-CoZmQLpG.js",
 "./assets/cnc-mV4ZZx2O.js",
 "./assets/commands-C3T0Ccie.js",
 "./assets/commands-D9VxHH-Y.js",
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
 "./assets/drawnStockNow-BU6y74Gw.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CIX80Wh1.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-D38Y-5Rx.js",
 "./assets/index-Bjt3zqrR.js",
 "./assets/index-DNpz1ob7.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-DWZXa8nD.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BghE7-Pt.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-EnOAzv90.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-BnyhSMkG.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-Bwguq-lK.js",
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
 "./assets/plugins-BVduMNp3.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CnrZtV2D.js",
 "./assets/price-book-oVsYd30p.js",
 "./assets/priceBookStore-C-yqhNo_.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-C7E2zdl6.js",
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
 "./assets/shopViews-o73nwJ-j.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-CCohN4sO.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DHNMCv4B.js",
 "./assets/syncRun-BRGqC0X-.js",
 "./assets/syncStatus-Dvj0fSTI.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-D4EgdCrZ.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-JzsJ94fI.js",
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
