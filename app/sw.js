// CabinetCAD 0.7.79: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.79-45f0e891";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-B_n8C0js.js",
 "./assets/AccessoryPicker-DQsoJQ6V.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DDi493kH.js",
 "./assets/ArrangeTools-BDxgp8Lp.js",
 "./assets/AssistantPanel-C4SyiqZ3.js",
 "./assets/BackupPlace-DgIi17Mm.js",
 "./assets/BallparkDialog-thakwLYC.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CQrm15sQ.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BM8Zbuyc.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-KhBUG7SA.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-paTeyhPW.js",
 "./assets/CabinetDrawing-Ccj_UU6c.js",
 "./assets/CabinetParts-f86UPK1u.js",
 "./assets/CadImport-8hNYu6qG.js",
 "./assets/CarveDialog-CXjmKdwy.js",
 "./assets/CheatSheet-qK9l_olX.js",
 "./assets/CncPanel-Q5315vYk.js",
 "./assets/CncQuoteDialog-qp_XQFK_.js",
 "./assets/CommandBox-Bc5Q27bY.js",
 "./assets/CommunityPanel-CNCmiTJ9.js",
 "./assets/CutListView-oh72Gi8P.js",
 "./assets/CutViewer-O2c5PlbR.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-DITYyHAI.js",
 "./assets/DrawingSet-B9_Bp5Lp.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-C9Rb-L5Q.js",
 "./assets/FeatureMenu-Crm7lMbR.js",
 "./assets/FitDialog-CZUY8qIT.js",
 "./assets/FixtureCard-CH9xY2OM.js",
 "./assets/FridgePanelDialog-TxVMhp7x.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CpttLYbr.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-PUPmGxB5.js",
 "./assets/HoodShapes-Dbx63aJO.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-Cy_VZ8Nq.js",
 "./assets/InteriorEditor-DF-kKP4p.js",
 "./assets/JobDetailsBox-VkG1qC4f.js",
 "./assets/LabelSheets-_eEn2dlz.js",
 "./assets/MachineSetup-B4mo6NDf.js",
 "./assets/MatchOverlay-mBiWUwKD.js",
 "./assets/MaterialSwap-AoQEQ-DR.js",
 "./assets/MeasureRoom-CPYx2SVp.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-B7JdAgg3.js",
 "./assets/MoneyViews-DPTt-LUi.js",
 "./assets/NotComplete-CpgioqKe.js",
 "./assets/OrdersView-WVnf6FHK.js",
 "./assets/PartPicture-DLvHj-b2.js",
 "./assets/PatternDialog-BP_yYsOu.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-IH1FnHmB.js",
 "./assets/PurchasePanel-dDUrB_vy.js",
 "./assets/QuoteDialog-CWBGYsZE.js",
 "./assets/ReportDialog-CASppmVW.js",
 "./assets/RevisionsPanel-Dot3TrQu.js",
 "./assets/Room3D-2y0sH6EW.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-Cl7ci3Kc.js",
 "./assets/RoomPlan-C5Jh0yLb.js",
 "./assets/RunSheets-RWRSBD3L.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BB2i0c8a.js",
 "./assets/SetUpCnc-ioNEWFPb.js",
 "./assets/ShapeCard-Bg1J30B5.js",
 "./assets/ShapeMark-Dhr66nZZ.js",
 "./assets/ShopDrawingsDialog-D5mSDUg1.js",
 "./assets/ShopFloor-Dmz6a6nZ.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-CsmAxjse.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-IeJr2suB.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-ul4SGzjA.js",
 "./assets/TallDoorsDialog-DL9MBE6h.js",
 "./assets/WallEditor-llDpB0t8.js",
 "./assets/WallElevation-CJ2VX4-y.js",
 "./assets/WeekView-CgACOX3Q.js",
 "./assets/WhatYouMake-DyOO3s4Y.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-CqJOyQ9K.js",
 "./assets/backupRun-DWfJXPpa.js",
 "./assets/bad-spots-ssHj0_Cq.js",
 "./assets/brep-CDtU7vXa.js",
 "./assets/build-sheet-8LL89n6o.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-CNPFiZfQ.js",
 "./assets/change-order-BJtR0IRh.js",
 "./assets/changelog-D_3Zghbp.js",
 "./assets/cnc-CNGEdDuq.js",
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
 "./assets/drawnStockNow-ChxU9YWb.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CtK4rLpk.js",
 "./assets/hood-builder-CTJiK-NB.js",
 "./assets/hoodParts-CNBPce6M.js",
 "./assets/index-CzY5bPHa.css",
 "./assets/index-DKsgc2QL.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BGvTffYX.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-B19esgeH.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-lYBjcJUK.js",
 "./assets/outlinesOut-CrQE_LH3.js",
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
 "./assets/plugins-BlKw9o3-.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CODzrAw3.js",
 "./assets/price-book-DYefak_2.js",
 "./assets/priceBookStore-C4_wnWg3.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CR14ULM5.js",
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
 "./assets/shopViews-CJa1ibRh.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-B0zdIhbc.js",
 "./assets/sketchExport-DOJqz3lr.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DKisclUd.js",
 "./assets/syncRun-BOoJMkec.js",
 "./assets/syncStatus-DV67geJl.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-W5Wf7NAg.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BAsaNun7.js",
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
