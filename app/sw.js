// CabinetCAD 0.6.70: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.70-455e6946";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccountPlace-BnY91D4K.js",
 "./assets/AssistantPanel-CHwMrKO9.js",
 "./assets/BackupPlace-SmYTDqJr.js",
 "./assets/BallparkDialog-BgKL-BRq.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-E6-ZPwc8.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BCBMublv.js",
 "./assets/BuildersPage-BXbNQFCY.css",
 "./assets/BuildersPage-Cvv2B1OG.js",
 "./assets/BuiltInDialog-D8pnFHin.js",
 "./assets/CabinetDrawing-BNLHru-b.js",
 "./assets/CabinetParts-CHcniR5e.js",
 "./assets/CadImport-C_Thz_uu.js",
 "./assets/CarveDialog-DAj2r2MG.js",
 "./assets/CheatSheet-Yc7d47Wh.js",
 "./assets/CncPanel-ClI8l3pv.js",
 "./assets/CommandBox-C-ui40IX.js",
 "./assets/CommunityPanel-CWs0hJw5.js",
 "./assets/CutListView-Da0jDVeF.js",
 "./assets/CutViewer-B9C2-w2b.js",
 "./assets/DrawerBoxPage-DCd4nCBn.js",
 "./assets/DrawerBoxPage-pPt3rtqO.css",
 "./assets/DrawingSet-BbaaKpIH.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-omzkfN1Z.js",
 "./assets/FeatureMenu-C87-2SyB.js",
 "./assets/FitDialog-CKR6_W_M.js",
 "./assets/FixtureCard-iWybMEiz.js",
 "./assets/FridgePanelDialog-Cygg5lC3.js",
 "./assets/HardwarePicker-BkaR6pG4.css",
 "./assets/HardwarePicker-De0r3xX0.js",
 "./assets/HoodPage-C0iKvOOD.js",
 "./assets/InstallPacket-B2_fkCGb.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-BrsFQpf1.js",
 "./assets/JobDetailsBox-Cmzw1cj9.js",
 "./assets/LabelSheets-sMVaI_U-.js",
 "./assets/MachineSetup-DuEvRthH.js",
 "./assets/MatchOverlay-Dm_nq_Ih.js",
 "./assets/MaterialSwap-BRzX3at2.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-cyaw0qz6.js",
 "./assets/MoneyViews-D1et8nOE.js",
 "./assets/NotComplete-D6M4JXkT.js",
 "./assets/OrbitControls-CchZAuNP.js",
 "./assets/OrdersView-BYn_x2Sw.js",
 "./assets/PartPicture-CLDBsAVQ.js",
 "./assets/PatternDialog-B72vhb2F.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BeeanZea.js",
 "./assets/PurchasePanel-8kLz9-gC.js",
 "./assets/QuoteDialog-DmbS-fJz.js",
 "./assets/ReportDialog-DS-H8E2E.js",
 "./assets/RevisionsPanel-CNReRkDA.js",
 "./assets/Room3D-BdfsKz3B.js",
 "./assets/RoomPanel-DdDMFwCX.js",
 "./assets/RoomPlan-BDMxyEi8.js",
 "./assets/RunSheets-C25puuUJ.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-C_OhgrC7.js",
 "./assets/SetUpCnc-Ck6akLu_.js",
 "./assets/ShapeCard-BV-RHqpA.js",
 "./assets/ShapeMark-wxTfgh00.js",
 "./assets/ShopDrawingsDialog-iD-2oilj.js",
 "./assets/ShopFloor-DD73VAd1.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-C2qo29da.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DJEcqbRs.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-Cfx4Lcgf.js",
 "./assets/Tablet-CEQLk0ak.js",
 "./assets/TallDoorsDialog-CpltSMLw.js",
 "./assets/WallEditor-Bejz0gjb.js",
 "./assets/WallElevation-CWFtaycC.js",
 "./assets/WeekView-BrQJHExC.js",
 "./assets/WhatYouMake-BjmVhHPE.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-D68mIrDp.js",
 "./assets/backupRun-CZdoA2yo.js",
 "./assets/bad-spots-B419nlkn.js",
 "./assets/brep-CNpSKqxP.js",
 "./assets/build-sheet-oJo4Byfb.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-CLf6Hxq7.js",
 "./assets/change-order-40Tk4MM9.js",
 "./assets/changelog-Bcum1cVZ.js",
 "./assets/cnc-DyNOtNvN.js",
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
 "./assets/drawnStockNow-D7bxa3-i.js",
 "./assets/engine-CR4MKaWK.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-35pdXO22.js",
 "./assets/gaps-DVSffM6B.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-B5QEVDw-.js",
 "./assets/hoodParts-BBhdpjws.js",
 "./assets/index-C1cdv-NB.css",
 "./assets/index-Ct4ZBozd.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-Dsf2CgMt.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-BS7RiM0A.js",
 "./assets/model-CS7JyYIl.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/node.browser-3LOkaDId.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/partOutlines-BHSUpxdM.js",
 "./assets/parts-Bs0HMVtS.js",
 "./assets/pattern-BwRNaw_x.js",
 "./assets/photos-GRzZUXoA.js",
 "./assets/plan-marks-J5Ze13-8.js",
 "./assets/plugins-B7rbsos1.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DqaYfyeJ.js",
 "./assets/price-book-CnHXoB58.js",
 "./assets/priceBookStore-ByY23dHo.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BLO4kRvI.js",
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
 "./assets/shopViews-CaP1-VQP.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DbVO51Gm.js",
 "./assets/sketchExport-BahoOc2a.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DAJL_4Nv.js",
 "./assets/syncRun-CXTNJ_Ib.js",
 "./assets/syncStatus-WvHf-oiG.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CqEIJ9mU.js",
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
