// CabinetCAD 0.7.0: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.0-56783919";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-d0obz4nY.js",
 "./assets/AccessoryPicker-B3pMxCZM.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CempLeP_.js",
 "./assets/ArrangeTools-tFL-93El.js",
 "./assets/AssistantPanel-DZIP2MN6.js",
 "./assets/BackupPlace-BOzyZDbL.js",
 "./assets/BallparkDialog-C-HuU82z.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-oHfhclxK.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Dn016GPH.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-B-Gn0-Ue.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-FnV1F0ee.js",
 "./assets/CabinetDrawing-Cjk39h_q.js",
 "./assets/CabinetParts-D0ywmyxz.js",
 "./assets/CadImport-DkweAxuE.js",
 "./assets/CarveDialog-D2upHhnY.js",
 "./assets/CheatSheet-_LKY71ms.js",
 "./assets/CncPanel-CJ7ZKxjq.js",
 "./assets/CommandBox-DbLB8ha3.js",
 "./assets/CommunityPanel-YlGY6k2h.js",
 "./assets/CutListView-VErX3Boy.js",
 "./assets/CutViewer-CM90shDJ.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-DKxkSDcQ.js",
 "./assets/DrawingSet-C0OX3AjM.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BHhJeXdC.js",
 "./assets/FeatureMenu-D-LHPJHZ.js",
 "./assets/FitDialog-CDQlis3h.js",
 "./assets/FixtureCard-B3GSI-XC.js",
 "./assets/FridgePanelDialog-DipMAAFC.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CzwG3dOq.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-D5HjhLAS.js",
 "./assets/HoodShapes-B2RCfwnw.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-WvQ4AOMX.js",
 "./assets/InteriorEditor-5-O0hne1.js",
 "./assets/JobDetailsBox-DPy5n45M.js",
 "./assets/LabelSheets-B7QzGBEB.js",
 "./assets/MachineSetup-Dg-F-z8u.js",
 "./assets/MatchOverlay-CrHaRxJf.js",
 "./assets/MaterialSwap-Aoopggxu.js",
 "./assets/MeasureRoom-L2ddxcfP.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-ClO5X9rG.js",
 "./assets/MoneyViews-DQoTNijl.js",
 "./assets/NotComplete-BQ4lVSzZ.js",
 "./assets/OrdersView-CwB4EVHI.js",
 "./assets/PartPicture-DweR9tWu.js",
 "./assets/PatternDialog-q8ps9dX_.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-KxEMjj8j.js",
 "./assets/PurchasePanel-BbKphHAK.js",
 "./assets/QuoteDialog-CwNp5DHC.js",
 "./assets/ReportDialog-BH5kAMtv.js",
 "./assets/RevisionsPanel-Di_pcwDE.js",
 "./assets/Room3D-BMNXVYsH.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-D5dI6KtG.js",
 "./assets/RoomPlan-CG7Rvn_I.js",
 "./assets/RunSheets-B_5uHuyr.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BTAFfD2K.js",
 "./assets/SetUpCnc-DNC_xxSP.js",
 "./assets/ShapeCard-DNcbOj1o.js",
 "./assets/ShapeMark-DQ1akyQZ.js",
 "./assets/ShopDrawingsDialog-1qlkpupf.js",
 "./assets/ShopFloor-BImVBY_h.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-Rj4GoXFZ.js",
 "./assets/SignOffDialog-BooA7Kls.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BoIVCfi1.js",
 "./assets/TallDoorsDialog-CvOgR-Y2.js",
 "./assets/WallEditor-6IhysHph.js",
 "./assets/WallElevation-CWgWpADL.js",
 "./assets/WeekView-Bkr-lk2g.js",
 "./assets/WhatYouMake-D04NCLwt.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-TC2p1vPy.js",
 "./assets/backupRun-7ZRiKZlA.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-TvQxob6A.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-w5EE-HGj.js",
 "./assets/change-order-C9_pJu1H.js",
 "./assets/changelog-BzlKdLpT.js",
 "./assets/cnc-B6H-SiIG.js",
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
 "./assets/drawnStockNow-DDHZ5B68.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-3qce9V2Q.js",
 "./assets/hoodParts-Znit9DzL.js",
 "./assets/index-BDqwRqnT.js",
 "./assets/index-BnH0xw4z.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-jf1xMW9j.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-C6ScrnIM.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-B1VTcLVM.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-COFAJKz_.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DErbOvZu.js",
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
 "./assets/plugins-CXDs20-I.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CWVwkGw7.js",
 "./assets/price-book-BlfsbyXh.js",
 "./assets/priceBookStore-C-LVUDHO.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-k6ad_Zvx.js",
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
 "./assets/shopViews-zQESRcLb.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-DoKNWO-X.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-OhQehuqi.js",
 "./assets/syncRun-D1vavpy_.js",
 "./assets/syncStatus-BQGJc27V.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DrHF_BIJ.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-pSrCiJ7G.js",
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
