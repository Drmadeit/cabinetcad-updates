// CabinetCAD 0.6.72: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.72-5e57b6e4";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccountPlace-CLXrhdzv.js",
 "./assets/AssistantPanel-jSj4L2WG.js",
 "./assets/BackupPlace-CNZE_vKL.js",
 "./assets/BallparkDialog-Z5H0UBXo.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Dyqb84Wq.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-_oIrpZo4.js",
 "./assets/BuildersPage-BXbNQFCY.css",
 "./assets/BuildersPage-eXSk-WiY.js",
 "./assets/BuiltInDialog-BD3nN-sq.js",
 "./assets/CabinetDrawing-BOu9GTPh.js",
 "./assets/CabinetParts-Dho9UBw3.js",
 "./assets/CadImport-D4iRmLQW.js",
 "./assets/CarveDialog-infxZ9Yl.js",
 "./assets/CheatSheet-Iznf1wRT.js",
 "./assets/CncPanel-CKxTKeu9.js",
 "./assets/CommandBox-BXdDjIyV.js",
 "./assets/CommunityPanel-xJuMSYXD.js",
 "./assets/CutListView-VoYNC7Qy.js",
 "./assets/CutViewer-C0HHg3nu.js",
 "./assets/DrawerBoxPage-BO5CDvMv.js",
 "./assets/DrawerBoxPage-pPt3rtqO.css",
 "./assets/DrawingSet-CCaZBJxO.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DQo1RFlf.js",
 "./assets/FeatureMenu-CnAKwQ7A.js",
 "./assets/FitDialog-DkX7RzAN.js",
 "./assets/FixtureCard-tieTncnP.js",
 "./assets/FridgePanelDialog-Cr9pixf8.js",
 "./assets/HardwarePicker-BkaR6pG4.css",
 "./assets/HardwarePicker-C3P7DPvR.js",
 "./assets/HoodPage-9WCOIBTZ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DSn2i3K3.js",
 "./assets/InteriorEditor-D6LfCss6.js",
 "./assets/JobDetailsBox-BkNitQoA.js",
 "./assets/LabelSheets-ByxROiv_.js",
 "./assets/MachineSetup-BpMyKCrc.js",
 "./assets/MatchOverlay-BvBSahzW.js",
 "./assets/MaterialSwap-BEVu8vsD.js",
 "./assets/MeasureRoom-BgB4ceN8.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-pEaugVVV.js",
 "./assets/NotComplete-B36LHPKX.js",
 "./assets/OrbitControls-CchZAuNP.js",
 "./assets/OrdersView-CgTeOkql.js",
 "./assets/PartPicture-C1GgzH-n.js",
 "./assets/PatternDialog-Cg_SjI5w.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-wFvpsAJM.js",
 "./assets/PurchasePanel-DFDWKCV0.js",
 "./assets/QuoteDialog-BZwZjiaL.js",
 "./assets/ReportDialog-C2evpswD.js",
 "./assets/RevisionsPanel-D-Rijrk3.js",
 "./assets/Room3D-BJ6HF_KK.js",
 "./assets/RoomPanel-CbjSHSwF.js",
 "./assets/RoomPlan-CtULQU-G.js",
 "./assets/RunSheets-DyRoCzwQ.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Bl9dy1K4.js",
 "./assets/SetUpCnc-COadmU57.js",
 "./assets/ShapeCard-CDnS-HF0.js",
 "./assets/ShapeMark-BWQzwrwA.js",
 "./assets/ShopDrawingsDialog-bcYiIkeE.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShopFloor-gaBS5dqu.js",
 "./assets/ShortcutSheet-Bgp2-zJd.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DkMaRJUA.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-Cfx4Lcgf.js",
 "./assets/Tablet-CGpPUfoQ.js",
 "./assets/TallDoorsDialog-DB2hUcC-.js",
 "./assets/WallEditor-CaPzIsPv.js",
 "./assets/WallElevation-BZAb4sqc.js",
 "./assets/WeekView-C9fOI958.js",
 "./assets/WhatYouMake-C_e7omG6.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-DssHsfxG.js",
 "./assets/backupRun-Bonjr-uz.js",
 "./assets/bad-spots-DrvGQDAn.js",
 "./assets/brep-NzivP4uk.js",
 "./assets/build-sheet-C8uBe922.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-BcfyveBr.js",
 "./assets/change-order-B4s7jDvT.js",
 "./assets/changelog-CMqWvXFm.js",
 "./assets/cnc-BtAMqgkS.js",
 "./assets/commands-DIaU-mFW.js",
 "./assets/commands-Vi9NTIgR.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-BxXyolEY.js",
 "./assets/detail-DN1H0Tod.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-0KM_pdry.js",
 "./assets/engine-C3RbHff6.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-D7387L8H.js",
 "./assets/gaps-CLgRyn2z.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-B71W3Ea6.js",
 "./assets/hoodParts-Bg91MHfu.js",
 "./assets/index-C1cdv-NB.css",
 "./assets/index-CQ6daiQx.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CzNf0t7L.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Y_rwk_Pm.js",
 "./assets/model-B7oqjKkO.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/node.browser-BVf5DLQh.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/partOutlines-BHSUpxdM.js",
 "./assets/parts-DvfLi1MH.js",
 "./assets/pattern-BwRNaw_x.js",
 "./assets/photos-DXEGqNQ5.js",
 "./assets/plan-marks-DAFATi1F.js",
 "./assets/plugins-CwLehXq4.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DUZEUrzK.js",
 "./assets/price-book-DMSA8kE6.js",
 "./assets/priceBookStore-B617e51F.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DhQ_IjfQ.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-Q0FK4uAa.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-CeQk7GO8.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-BKsgsfMh.js",
 "./assets/shopViews-CgIB4Chf.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DBxGE9ii.js",
 "./assets/sketchExport-C1dFbQEK.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CAfkOGJP.js",
 "./assets/syncRun-C_KuWku8.js",
 "./assets/syncStatus-D31oQLa9.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Ch9mYQVq.js",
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
