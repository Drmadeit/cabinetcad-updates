// CabinetCAD 0.6.69: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.69-7c2b8b44";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccountPlace-CRuPnOM6.js",
 "./assets/AssistantPanel-CkjRHnWb.js",
 "./assets/BackupPlace-BlVKHgt2.js",
 "./assets/BallparkDialog-Dvr6X0TN.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-lwQSwrcB.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CJYjJJtA.js",
 "./assets/BuildersPage-BXbNQFCY.css",
 "./assets/BuildersPage-DEm9HLK1.js",
 "./assets/BuiltInDialog-q_j9Q2T_.js",
 "./assets/CabinetDrawing-CbbEgGOf.js",
 "./assets/CabinetParts-DUiPzQgm.js",
 "./assets/CadImport-CGiyroxk.js",
 "./assets/CarveDialog-D9trWsnw.js",
 "./assets/CheatSheet-BGqOmx74.js",
 "./assets/CncPanel-DU-87b_A.js",
 "./assets/CommandBox-CLa7isOL.js",
 "./assets/CommunityPanel-Cq3tWd3h.js",
 "./assets/CutListView-BrMI9ktd.js",
 "./assets/CutViewer-DvW3Pxd_.js",
 "./assets/DrawerBoxPage-DT4TI2yn.js",
 "./assets/DrawerBoxPage-pPt3rtqO.css",
 "./assets/DrawingSet-C2L-9pgH.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DudKKIUS.js",
 "./assets/FeatureMenu-DcbjL7lU.js",
 "./assets/FitDialog-CPy1oz7H.js",
 "./assets/FixtureCard-B_pHAFGT.js",
 "./assets/FridgePanelDialog-Bgr1Itpg.js",
 "./assets/HardwarePicker-BkaR6pG4.css",
 "./assets/HardwarePicker-CQr6Z9Om.js",
 "./assets/HoodPage-Bv7L44KN.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-D-l53Z24.js",
 "./assets/InteriorEditor-B32hlbiA.js",
 "./assets/JobDetailsBox-Bkl8mRfE.js",
 "./assets/LabelSheets-WXR2M1Iy.js",
 "./assets/MachineSetup-XKovCwzY.js",
 "./assets/MatchOverlay-Db2xO9G2.js",
 "./assets/MaterialSwap-Ch13bv7b.js",
 "./assets/MeasureRoom-BZKvSCL9.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-CoNqYjPg.js",
 "./assets/NotComplete-BAA_l5ha.js",
 "./assets/OrbitControls-CchZAuNP.js",
 "./assets/OrdersView-_DiJV0oV.js",
 "./assets/PartPicture-CaQoUF2-.js",
 "./assets/PatternDialog-HxMy1XtC.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-C6zjaQdt.js",
 "./assets/PurchasePanel--b2YI9Ib.js",
 "./assets/QuoteDialog-BYq8OinT.js",
 "./assets/ReportDialog-GMADks-r.js",
 "./assets/RevisionsPanel-D5SHR7NV.js",
 "./assets/Room3D-BS1zOtEx.js",
 "./assets/RoomPanel-BvB97TdR.js",
 "./assets/RoomPlan-DU723av2.js",
 "./assets/RunSheets-CpA0ucSK.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-B22SBjlN.js",
 "./assets/SetUpCnc-Cv3gempW.js",
 "./assets/ShapeCard-qDTpIPu8.js",
 "./assets/ShapeMark-BoGrIuuO.js",
 "./assets/ShopDrawingsDialog-BglZfdF9.js",
 "./assets/ShopFloor-CmNN55qJ.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-Dqj1Yt_k.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-H4vI7cFA.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-Cfx4Lcgf.js",
 "./assets/Tablet-DSJ1auW3.js",
 "./assets/TallDoorsDialog-DSprLmn2.js",
 "./assets/WallEditor-CgqHlhQr.js",
 "./assets/WallElevation-CIca6oIL.js",
 "./assets/WeekView-CAttzpCA.js",
 "./assets/WhatYouMake-BpH4HvFC.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-V3vEuzCR.js",
 "./assets/backupRun-BpOROCd0.js",
 "./assets/bad-spots-B419nlkn.js",
 "./assets/brep-CNpSKqxP.js",
 "./assets/build-sheet-BYwmelfd.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-B_S88_vY.js",
 "./assets/change-order-B-gGWoLj.js",
 "./assets/changelog-BLub2DX2.js",
 "./assets/cnc-BSBSdtBb.js",
 "./assets/commands-BakO55iS.js",
 "./assets/commands-Bi3HOgwd.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-CpXX-KKI.js",
 "./assets/design-BxXyolEY.js",
 "./assets/detail-B_Vj5XWL.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-CNiOZg2a.js",
 "./assets/engine-CR4MKaWK.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BdRsEW33.js",
 "./assets/feature-35pdXO22.js",
 "./assets/gaps-DVSffM6B.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-D_Tr4Q_p.js",
 "./assets/hoodParts-DMprilfL.js",
 "./assets/index-C1cdv-NB.css",
 "./assets/index-DbVGbj7E.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BxkLYF_C.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-BS7RiM0A.js",
 "./assets/model-Bw74-SaH.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/node.browser-BP0u9Zlk.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/partOutlines-BHSUpxdM.js",
 "./assets/parts-Bs0HMVtS.js",
 "./assets/pattern-BwRNaw_x.js",
 "./assets/photos-GRzZUXoA.js",
 "./assets/plan-marks-J5Ze13-8.js",
 "./assets/plugins-CITLLlXv.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-ClBig-CZ.js",
 "./assets/price-book-DZlgcQaH.js",
 "./assets/priceBookStore-BbUWEzJP.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DrO_RHba.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-DN2kMk1b.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-CeQk7GO8.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-CsOyn2TL.js",
 "./assets/shopViews-DqtKzURM.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DbVO51Gm.js",
 "./assets/sketchExport-BizDdzWF.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-B_QcVvU5.js",
 "./assets/syncRun-C6tiftnq.js",
 "./assets/syncStatus-CVdXV02R.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-noaVFLt6.js",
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
