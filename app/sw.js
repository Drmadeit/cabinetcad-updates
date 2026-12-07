// CabinetCAD 0.7.70: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.70-2eae5fd9";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-Druys12A.js",
 "./assets/AccessoryPicker-C-QyEwMY.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-B26Sue-f.js",
 "./assets/ArrangeTools-D3NTBv2t.js",
 "./assets/AssistantPanel-DNpjl1iL.js",
 "./assets/BackupPlace-YEE40VQk.js",
 "./assets/BallparkDialog-DnGmn_qM.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DnDJouyX.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BsFhQ2Nd.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-C-kM3bH-.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BkLE1gu0.js",
 "./assets/CabinetDrawing-Cijgy_HZ.js",
 "./assets/CabinetParts-BzLpf1-S.js",
 "./assets/CadImport-BQsTt05h.js",
 "./assets/CarveDialog-J0OOX45c.js",
 "./assets/CheatSheet-Bgunb185.js",
 "./assets/CncPanel-DgMi7JUv.js",
 "./assets/CncQuoteDialog-zElNIH7b.js",
 "./assets/CommandBox-DrzILZKP.js",
 "./assets/CommunityPanel-CMoYrm8B.js",
 "./assets/CutListView-B0EiP9aJ.js",
 "./assets/CutViewer--FGMhOGx.js",
 "./assets/DrawerBoxPage-BmsRRYcp.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-D_kp1Dtk.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-j0-V9UQw.js",
 "./assets/FeatureMenu-BQ_924sX.js",
 "./assets/FitDialog-CEqgvbU8.js",
 "./assets/FixtureCard-BRtlWZNQ.js",
 "./assets/FridgePanelDialog-CoN9PbMD.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CMjxGQ0b.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-bk6oA8wX.js",
 "./assets/HoodShapes-Dbx63aJO.js",
 "./assets/InstallPacket-B-4KI28X.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-BHj_G0ZI.js",
 "./assets/JobDetailsBox-DeD_7PI1.js",
 "./assets/LabelSheets-DLYzVrAJ.js",
 "./assets/MachineSetup-8kd6Y49Y.js",
 "./assets/MatchOverlay-CKS4UN52.js",
 "./assets/MaterialSwap-xbg2zRpW.js",
 "./assets/MeasureRoom-B7wphpeC.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-CWC6ONcH.js",
 "./assets/MoneyViews-Ca7C-cXo.js",
 "./assets/NotComplete-CsLclCXE.js",
 "./assets/OrdersView-B_BxdCMt.js",
 "./assets/PartPicture-DALp0vP4.js",
 "./assets/PatternDialog-SI62HNt-.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DNaIkrMG.js",
 "./assets/PurchasePanel-mCocQu0a.js",
 "./assets/QuoteDialog-MN6XNx-Q.js",
 "./assets/ReportDialog-Ce81pun8.js",
 "./assets/RevisionsPanel-B_a07Pv6.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-m8lPqxpR.js",
 "./assets/RoomPanel-D2i1T5hJ.js",
 "./assets/RoomPlan-nJhid-Aw.js",
 "./assets/RunSheets-DOZTBHlN.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BlLiqOpE.js",
 "./assets/SetUpCnc-C8E1HdXa.js",
 "./assets/ShapeCard-BGWx2QLx.js",
 "./assets/ShapeMark-DjZeg8pQ.js",
 "./assets/ShopDrawingsDialog-DcmtN382.js",
 "./assets/ShopFloor-Di0qBQ0G.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-UGK4aIoC.js",
 "./assets/SignOffDialog-0sI-Ngdf.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CLOxq9vK.js",
 "./assets/TallDoorsDialog-DivmU_c-.js",
 "./assets/WallEditor-7nr8v2me.js",
 "./assets/WallElevation-CQ9nePXw.js",
 "./assets/WeekView-CZYw8maA.js",
 "./assets/WhatYouMake-CLHT0eav.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-CiZY5PjT.js",
 "./assets/backupRun-BHNC6wVK.js",
 "./assets/bad-spots-ssHj0_Cq.js",
 "./assets/brep-CDtU7vXa.js",
 "./assets/build-sheet-B5Xmh1ck.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-TqBfHICo.js",
 "./assets/change-order-CqSyzfpt.js",
 "./assets/changelog-B-X7fpBY.js",
 "./assets/cnc-B5jiySRQ.js",
 "./assets/commands-C7flxJip.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-CLXvGbRI.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DW5msqnH.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-1z5LHMGC.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Brs5dWA2.js",
 "./assets/hood-builder-CTJiK-NB.js",
 "./assets/hoodParts-DUGclElE.js",
 "./assets/index-CXVL9wAe.css",
 "./assets/index-DKRRZvG_.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-zN-Td42T.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-DCJ5zoIo.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-D7REIGBZ.js",
 "./assets/outlinesOut-CeJ1o-7b.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-BYkMLCHJ.js",
 "./assets/pattern-B4siTfGj.js",
 "./assets/photos-D3iryZzw.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-f6EG5ztt.js",
 "./assets/plugins-CNxfLjCm.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-C0XDqeCS.js",
 "./assets/price-book-pHaX9MGf.js",
 "./assets/priceBookStore-DavhVcCD.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-1ZScnVAf.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-C49qPZTl.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-CsSZMueA.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-B0zdIhbc.js",
 "./assets/sketchExport-B2in4WX1.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CtdJV9uz.js",
 "./assets/syncRun-RvyzzyPk.js",
 "./assets/syncStatus-BmhtVlvM.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BZPhdKvg.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-D5K6M0BN.js",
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
