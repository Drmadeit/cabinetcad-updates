// CabinetCAD 0.7.86: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.86-d30a64ba";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BPWfl5hN.js",
 "./assets/AccessoryPicker-CDLdhsWb.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DQW_a3t8.js",
 "./assets/ArrangeTools-BQV6Y26c.js",
 "./assets/AssistantPanel-B2NF11BN.js",
 "./assets/BackupPlace-kxiojEzT.js",
 "./assets/BallparkDialog-Z6DcMOOq.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BzssiKio.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-x3QwlZO1.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-BScpi4fA.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-yWfrUzo3.js",
 "./assets/CabinetDrawing-Kx4FW6sI.js",
 "./assets/CabinetParts-Ly7K72F4.js",
 "./assets/CadImport-C7YaQh5x.js",
 "./assets/CarveDialog-CcW_5iz6.js",
 "./assets/CheatSheet-Dl2bRwmk.js",
 "./assets/CncPanel-Cp2AzumJ.js",
 "./assets/CncQuoteDialog-Sj17FJzT.js",
 "./assets/CommandBox-DJZcxr7e.js",
 "./assets/CommunityPanel-CZa5y2Y3.js",
 "./assets/CutListView-Bj7iRHF2.js",
 "./assets/CutViewer-BTnAFbcs.js",
 "./assets/DrawerBoxPage-29POd7Lt.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-DN361i7n.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-t9pDKyI0.js",
 "./assets/FeatureMenu-uxMqMv4B.js",
 "./assets/FitDialog-Df5h_gGr.js",
 "./assets/FixtureCard-BsrvxiCu.js",
 "./assets/FridgePanelDialog-Cjuwz87n.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-Cy-Zd7hC.js",
 "./assets/HoodPage-BZQGKgM8.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-Dbx63aJO.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DBySYPwx.js",
 "./assets/InteriorEditor-BHwTbmyH.js",
 "./assets/JobDetailsBox-DoCU6Qog.js",
 "./assets/LabelSheets-CHb3Kfki.js",
 "./assets/MachineSetup-CZ2TLacS.js",
 "./assets/MatchOverlay-Csa7OebK.js",
 "./assets/MaterialSwap-TEDCYQI5.js",
 "./assets/MeasureRoom-CGD6j0kD.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-wDfLxBhw.js",
 "./assets/MoneyViews-Dm-5AeQ3.js",
 "./assets/NotComplete-bq827MYf.js",
 "./assets/OrdersView-BW4I92AT.js",
 "./assets/PartPicture-Bx2DKTER.js",
 "./assets/PatternDialog-BuOK2tpW.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-PkdyNdXm.js",
 "./assets/PurchasePanel-CURGoeoM.js",
 "./assets/QuoteDialog-8xqnRONk.js",
 "./assets/ReportDialog-RBeStgLg.js",
 "./assets/RevisionsPanel-DSRkBsGK.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-OPdi7_-r.js",
 "./assets/RoomPanel-B1Fotxd4.js",
 "./assets/RoomPlan-OUccZWlI.js",
 "./assets/RunSheets-BtzSWojP.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BAl0-tCj.js",
 "./assets/SetUpCnc-IBghFpF1.js",
 "./assets/ShapeCard-CuyzRC6K.js",
 "./assets/ShapeMark-B2f40q8c.js",
 "./assets/ShopDrawingsDialog-Cil3qpCA.js",
 "./assets/ShopFloor-BGtI6y4x.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-DGVuxoZo.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-D4AGa4nd.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CmJZ5b81.js",
 "./assets/TallDoorsDialog-DhEFp1bU.js",
 "./assets/WallEditor-C0AJGC8d.js",
 "./assets/WallElevation-BigdO3ty.js",
 "./assets/WeekView-BSdn89tl.js",
 "./assets/WhatYouMake-DmTLRRZ3.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-CfDHeqYT.js",
 "./assets/backupRun-DYUfBrTF.js",
 "./assets/bad-spots-ssHj0_Cq.js",
 "./assets/brep-CDtU7vXa.js",
 "./assets/build-sheet-CZGN_C7W.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-DR5vA7aG.js",
 "./assets/change-order-D3v0d8lC.js",
 "./assets/changelog-Cmfb_pLC.js",
 "./assets/cnc-Cc2dLiNA.js",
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
 "./assets/drawnStockNow-DhpPKVh5.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CDc58XvE.js",
 "./assets/hood-builder-CTJiK-NB.js",
 "./assets/hoodParts-DdTu4Vz5.js",
 "./assets/index-_fKtxqBf.js",
 "./assets/index-duPOP23_.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DTBSZ6so.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-Dljo-jek.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-D174wmbj.js",
 "./assets/outlinesOut-Bv-mHlnE.js",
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
 "./assets/plugins-DMzSCZtR.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-_A32qt29.js",
 "./assets/price-book-qY0yXFjE.js",
 "./assets/priceBookStore-aQcm1SnP.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CTXtUcA3.js",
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
 "./assets/shopViews-Cvx5WLVO.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-B0zdIhbc.js",
 "./assets/sketchExport-BMPzxeBZ.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DSv17ZGE.js",
 "./assets/syncRun-D2OL_lCQ.js",
 "./assets/syncStatus-oTzZneZD.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-UidTVlJF.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-yl6SZzp1.js",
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
