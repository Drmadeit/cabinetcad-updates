// CabinetCAD 0.7.56: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.56-a4afbb18";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BnGnqE5C.js",
 "./assets/AccessoryPicker-CpvTyWLo.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-Cdcrk-3O.js",
 "./assets/ArrangeTools-DdIp91PX.js",
 "./assets/AssistantPanel-DdNTbiwO.js",
 "./assets/BackupPlace-DVZZnwA2.js",
 "./assets/BallparkDialog-Bn1pSACh.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DpJR9GpG.js",
 "./assets/BuildSheets-6NhXV6qx.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-CEgW9W7k.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-C7OBIy-6.js",
 "./assets/CabinetDrawing-BcEgeKNw.js",
 "./assets/CabinetParts-DYb0kWqc.js",
 "./assets/CadImport-Ddbp_YXZ.js",
 "./assets/CarveDialog-CGwFMiC2.js",
 "./assets/CheatSheet-l0clOpFw.js",
 "./assets/CncPanel-KPtDJNWB.js",
 "./assets/CncQuoteDialog-hN1pkSNU.js",
 "./assets/CommandBox-Ln6hq0nl.js",
 "./assets/CommunityPanel-KH0LDh30.js",
 "./assets/CutListView-op0IyqBS.js",
 "./assets/CutViewer-Meg1tqKb.js",
 "./assets/DrawerBoxPage-BEpkdq9O.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-Cut95zzg.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DrPM6lbm.js",
 "./assets/FeatureMenu-BCiwjcb5.js",
 "./assets/FitDialog-DeOQz1fj.js",
 "./assets/FixtureCard-K75CQnVQ.js",
 "./assets/FridgePanelDialog-0gmoc8ru.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CH8mCSei.js",
 "./assets/HoodPage-BDrazBYo.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-cZmJsJTq.js",
 "./assets/InteriorEditor-Dg2fXhH_.js",
 "./assets/JobDetailsBox-CUmwGhTF.js",
 "./assets/LabelSheets-DYeEQUwB.js",
 "./assets/MachineSetup-CKFrUGdq.js",
 "./assets/MatchOverlay-ugPculuL.js",
 "./assets/MaterialSwap-BE1d_jsC.js",
 "./assets/MeasureRoom-Dw933KvF.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-hOTXyTPq.js",
 "./assets/MoneyViews-CfJPV4Af.js",
 "./assets/NotComplete-zP6jPMU3.js",
 "./assets/OrdersView-CIE8tXxn.js",
 "./assets/PartPicture-BGcT9Euz.js",
 "./assets/PatternDialog-v3ydulFO.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-B_DGAe_e.js",
 "./assets/PurchasePanel-DuPdzOJe.js",
 "./assets/QuoteDialog-COTzT2jv.js",
 "./assets/ReportDialog-Dxi4C-cv.js",
 "./assets/RevisionsPanel-DVma3R75.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CQ-eY2oT.js",
 "./assets/RoomPanel-COQ4tCst.js",
 "./assets/RoomPlan-vUV0M9Rt.js",
 "./assets/RunSheets-CqRC_gYh.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BSa2w3eu.js",
 "./assets/SetUpCnc-BbVkBjzT.js",
 "./assets/ShapeCard-FynZIGon.js",
 "./assets/ShapeMark-DUTPVtWq.js",
 "./assets/ShopDrawingsDialog-Bvw-05rm.js",
 "./assets/ShopFloor-B2_dgdv0.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-ChSDoA--.js",
 "./assets/SignOffDialog-BLLHWZvG.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-JufCmQMF.js",
 "./assets/TallDoorsDialog-mzwg6HWl.js",
 "./assets/WallEditor-XrNgqWdu.js",
 "./assets/WallElevation-BgbfTt9u.js",
 "./assets/WeekView-BOHjOoSS.js",
 "./assets/WhatYouMake-DfcW7KQy.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-Dt4SQe0i.js",
 "./assets/backupRun-nnDia1ZW.js",
 "./assets/bad-spots-DR0vK-RK.js",
 "./assets/brep-UYQHlZNb.js",
 "./assets/build-sheet-Dt5RFA2h.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-C2bmL8Ip.js",
 "./assets/change-order-DzL4UlLS.js",
 "./assets/changelog-uVOrArp9.js",
 "./assets/cnc-QYp2D9-m.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/commands-DHQO85kG.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-Brxx7lgl.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DW5msqnH.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-CKM1vqdD.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DL0j5wNb.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-1Ri37PJP.js",
 "./assets/index-DRR1v5hi.js",
 "./assets/index-D_j2apim.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout--0CZ_GKO.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-sb9qX-JZ.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-B0ID-tBd.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-D8yFmTcE.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-BFdgc4Dn.js",
 "./assets/pattern-DIpbPPOC.js",
 "./assets/photos-D3iryZzw.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-f6EG5ztt.js",
 "./assets/plugins-TBd7IYCQ.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-DCh9vX1f.js",
 "./assets/price-vBn6z5P9.js",
 "./assets/priceBookStore-BhU0CY7k.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DteNGB-E.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-DH4ZiIWr.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-CYU3sQv8.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-R8HvFrnI.js",
 "./assets/sketchExport-CMuHQFwd.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CimVWpWU.js",
 "./assets/syncRun-Dt19sIF9.js",
 "./assets/syncStatus-C8WOnjZY.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-CizB5lZ1.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BKTG1upL.js",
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
