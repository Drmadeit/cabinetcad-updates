// CabinetCAD 0.7.45: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.45-ceb9ae57";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CK4Q6Bnb.js",
 "./assets/AccessoryPicker-BmJ_kwY-.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BPQJ71Ff.js",
 "./assets/ArrangeTools-BvavA36Q.js",
 "./assets/AssistantPanel-DXeMMR5b.js",
 "./assets/BackupPlace-BrjTuTgr.js",
 "./assets/BallparkDialog-B23KChPF.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Dfgfwdit.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DAYFPIJa.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-aYjVoVtC.js",
 "./assets/BuiltInDialog-BTcQftN7.js",
 "./assets/CabinetDrawing-sMHliqkC.js",
 "./assets/CabinetParts-DihpHbSq.js",
 "./assets/CadImport-BsfoFc7K.js",
 "./assets/CarveDialog-DDgwmDzs.js",
 "./assets/CheatSheet-M4HCspNZ.js",
 "./assets/CncPanel-hEzkEAJo.js",
 "./assets/CncQuoteDialog-Du-n2MBB.js",
 "./assets/CommandBox-DA9VXgCi.js",
 "./assets/CommunityPanel-CV8D3Uzb.js",
 "./assets/CutListView-Di7KLxnk.js",
 "./assets/CutViewer-DZle8WgB.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-CuvyvmVB.js",
 "./assets/DrawingSet-jk866Ivd.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-C7GVD1Wv.js",
 "./assets/FeatureMenu-DdK_5PAb.js",
 "./assets/FitDialog-BNZ5neSu.js",
 "./assets/FixtureCard-CXmazX9z.js",
 "./assets/FridgePanelDialog-DkRz4o_2.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-D_l9wi0M.js",
 "./assets/HoodPage-BFbCgwqG.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-MBFlfu57.js",
 "./assets/InteriorEditor-BSMOY5cV.js",
 "./assets/JobDetailsBox-BF7yNCgN.js",
 "./assets/LabelSheets-Ci1gg01L.js",
 "./assets/MachineSetup-BXHqZ7dB.js",
 "./assets/MatchOverlay-BWqk8fho.js",
 "./assets/MaterialSwap-CEfRXfvO.js",
 "./assets/MeasureRoom-CXE4fpBU.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BHEtch0V.js",
 "./assets/MoneyViews-DhX8J3E9.js",
 "./assets/NotComplete-DL8sHZJk.js",
 "./assets/OrdersView-z4o3MDBS.js",
 "./assets/PartPicture-DjTvh8bA.js",
 "./assets/PatternDialog-BavAXWr9.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-NZK9dcwC.js",
 "./assets/PurchasePanel-B2etb_bM.js",
 "./assets/QuoteDialog-DrLyviJg.js",
 "./assets/ReportDialog-vH7WDUbO.js",
 "./assets/RevisionsPanel-DinGypeZ.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CBfeOb8g.js",
 "./assets/RoomPanel-CZIlCumJ.js",
 "./assets/RoomPlan-BFZPVNFy.js",
 "./assets/RunSheets-CiORd5xT.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DsQYCctn.js",
 "./assets/SetUpCnc-Czv8FRF9.js",
 "./assets/ShapeCard-CIMJv12l.js",
 "./assets/ShapeMark-Beu1ovC8.js",
 "./assets/ShopDrawingsDialog-BtubYln9.js",
 "./assets/ShopFloor-BBhHv73Q.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-DDmmhhgO.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-D3YfPOgx.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-_9tA6bwt.js",
 "./assets/TallDoorsDialog-DX5Qit85.js",
 "./assets/WallEditor-Dqu8o4rQ.js",
 "./assets/WallElevation-B7dVrIZm.js",
 "./assets/WeekView-C3v2RWOe.js",
 "./assets/WhatYouMake-4jF_bzw6.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BSF5J9Qr.js",
 "./assets/backupRun-BeqO7KMr.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-u4xPW_oz.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-Cr6jjqT1.js",
 "./assets/change-order-CLn4cU2I.js",
 "./assets/changelog-R6F_59_8.js",
 "./assets/cnc-DkyL1vz0.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/commands-D6c57faM.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-CTQPEOgU.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DW5msqnH.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-BhGxzl6m.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CDXg2mWC.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-DZaizNQ-.js",
 "./assets/index-Bio0qtY3.css",
 "./assets/index-CljOut38.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BVGGHbks.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-BDXslXAw.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-Fzfcq6EH.js",
 "./assets/outlinesOut-DxISsca7.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-L6o-Dyq1.js",
 "./assets/pattern-C9Gj9oNG.js",
 "./assets/photos-D3iryZzw.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-f6EG5ztt.js",
 "./assets/plugins-CS2Fwd1a.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-B7zdUT-K.js",
 "./assets/price-book-DWJJ1JKD.js",
 "./assets/priceBookStore-CzOdzKpw.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DjOND-KC.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-ld4X1VXE.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-CpCasLxm.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-CKiGKOw1.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BhzqMhwj.js",
 "./assets/syncRun-DLOOHBUU.js",
 "./assets/syncStatus-ExWApT5G.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-Cgg87UAy.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DXM-23CU.js",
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
