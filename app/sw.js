// CabinetCAD 0.7.1: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.1-fc952023";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-B2A9bc_C.js",
 "./assets/AccessoryPicker-DClG73Fj.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DYO3LJJS.js",
 "./assets/ArrangeTools-wiNFM35Q.js",
 "./assets/AssistantPanel-5gjC3qtL.js",
 "./assets/BackupPlace-9ZeviVg5.js",
 "./assets/BallparkDialog-CqWBl_8W.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-B0iT4i2o.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Ba0BeHYb.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-BERA9vE6.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-C818XBv4.js",
 "./assets/CabinetDrawing-Dm1lUOjl.js",
 "./assets/CabinetParts-n7F2gviU.js",
 "./assets/CadImport-RYZ6Ox31.js",
 "./assets/CarveDialog-D_knypfU.js",
 "./assets/CheatSheet-CuEH5AMX.js",
 "./assets/CncPanel-DxW_57-2.js",
 "./assets/CncQuoteDialog-B_feFUe3.js",
 "./assets/CommandBox-DWOvMUWz.js",
 "./assets/CommunityPanel-Dsf1RW6M.js",
 "./assets/CutListView-DeKYMYkm.js",
 "./assets/CutViewer-BXQ7bAG_.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-CwCHBQtr.js",
 "./assets/DrawingSet-BUMaO-jh.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DyLp8D_C.js",
 "./assets/FeatureMenu-DZOV2jS5.js",
 "./assets/FitDialog-DSzuS3vB.js",
 "./assets/FixtureCard-C8XkJOAc.js",
 "./assets/FridgePanelDialog-CdzXPifr.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-Ddzi4TbD.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-nq_GKEzC.js",
 "./assets/HoodShapes-B2RCfwnw.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-Sw2dfBdV.js",
 "./assets/InteriorEditor-BaMpLj8M.js",
 "./assets/JobDetailsBox-DZyNEmvs.js",
 "./assets/LabelSheets-CDRpV67Q.js",
 "./assets/MachineSetup-DujoM_VC.js",
 "./assets/MatchOverlay-BiCiuPw4.js",
 "./assets/MaterialSwap-BmqsbHyI.js",
 "./assets/MeasureRoom-Dyn_VEAT.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-_6Yq82bV.js",
 "./assets/MoneyViews-BJ9WCRmX.js",
 "./assets/NotComplete-D_1dcPly.js",
 "./assets/OrdersView-Bzm_VmTj.js",
 "./assets/PartPicture-Da_lHbNV.js",
 "./assets/PatternDialog-UWf4-Uwz.js",
 "./assets/Photos-5OXBlSrC.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-CfQaTpzS.js",
 "./assets/QuoteDialog-B1-5SYsn.js",
 "./assets/ReportDialog-BoLjGduP.js",
 "./assets/RevisionsPanel-DKtAPrxC.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-Ctt5OQhK.js",
 "./assets/RoomPanel-cWjXbJch.js",
 "./assets/RoomPlan-Dp7sGSbw.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-yolcyFo6.js",
 "./assets/SawPlanView-BoORhq88.js",
 "./assets/SetUpCnc-BORnGtbl.js",
 "./assets/ShapeCard-BbxGV97-.js",
 "./assets/ShapeMark-BOYQFNzr.js",
 "./assets/ShopDrawingsDialog-LuHCAFSR.js",
 "./assets/ShopFloor-DJEi-CRp.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-_bDy4Y13.js",
 "./assets/SignOffDialog-Bj2rjoFZ.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BRlss7Vf.js",
 "./assets/TallDoorsDialog-WwbdS_BP.js",
 "./assets/WallEditor-DL5iW0Vi.js",
 "./assets/WallElevation-LP_DPQQ3.js",
 "./assets/WeekView-D19D0y-I.js",
 "./assets/WhatYouMake-C6tMBBJW.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-BYd2_c4t.js",
 "./assets/backupRun-Bm1ODf9f.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-CWooAlO0.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-BHToQH62.js",
 "./assets/change-order-DWWdhVbX.js",
 "./assets/changelog-CvB8uIdl.js",
 "./assets/cnc-CDYaKowZ.js",
 "./assets/commands-BCZHt664.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-CTQPEOgU.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-CsC4qEBV.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-3qce9V2Q.js",
 "./assets/hoodParts-DqQXfThH.js",
 "./assets/index-BSkfbP1Q.js",
 "./assets/index-C10zQ_f-.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BirMAwFQ.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-C6ScrnIM.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-CGyRzHEl.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-COFAJKz_.js",
 "./assets/node.browser-BODYWDYq.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-DzDETOY6.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-L6o-Dyq1.js",
 "./assets/pattern-C9Gj9oNG.js",
 "./assets/photos-D3iryZzw.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-f6EG5ztt.js",
 "./assets/plugins-C-1sOol0.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-B6IFvaIA.js",
 "./assets/price-book-C_-MiJcV.js",
 "./assets/priceBookStore-Czz_AvTZ.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CSWnTJ6Y.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-CeQk7GO8.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-ld4X1VXE.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-wMwH1Zpz.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-C6X_84Sq.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Dbc3tP9t.js",
 "./assets/syncRun-BlwzPLGx.js",
 "./assets/syncStatus-EkpScyxi.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BIVSZypV.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-D3i5fBIq.js",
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
