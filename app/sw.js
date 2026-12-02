// CabinetCAD 0.7.5: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.5-ed875e46";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-C1IHg13J.js",
 "./assets/AccessoryPicker-CPL81qrP.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DUb_MCIT.js",
 "./assets/ArrangeTools-Cfb99X-5.js",
 "./assets/AssistantPanel-HSiQldUj.js",
 "./assets/BackupPlace-ps7cVMBk.js",
 "./assets/BallparkDialog-B_cF8KQT.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CuBzQzGG.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DnUQkV6R.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-BbbHkdjS.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BXmKid4e.js",
 "./assets/CabinetDrawing-CHEWFyg6.js",
 "./assets/CabinetParts-l8jhD91g.js",
 "./assets/CadImport-CBPVZLNc.js",
 "./assets/CarveDialog-Dtap5ZjV.js",
 "./assets/CheatSheet-Cs4Hzsso.js",
 "./assets/CncPanel-Dy5U4VkH.js",
 "./assets/CncQuoteDialog-B_p5MNY0.js",
 "./assets/CommandBox-AInDsgun.js",
 "./assets/CommunityPanel-E3_w7Ksi.js",
 "./assets/CutListView-5e5EZ4oP.js",
 "./assets/CutViewer-BhoN8yiN.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-Cku8AlW7.js",
 "./assets/DrawingSet-CATeSQty.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BmWGq5CB.js",
 "./assets/FeatureMenu-B-yI6Ngg.js",
 "./assets/FitDialog-CyskSETc.js",
 "./assets/FixtureCard-Q_n59RIN.js",
 "./assets/FridgePanelDialog-nrlT3Ej0.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-BvF8G3J7.js",
 "./assets/HoodPage-CUiJzQ5t.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-B2RCfwnw.js",
 "./assets/InstallPacket-CikQAyQr.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-Up8NOkLK.js",
 "./assets/JobDetailsBox-pXXKTGyx.js",
 "./assets/LabelSheets-DiL0D_XZ.js",
 "./assets/MachineSetup-IWHZWzNl.js",
 "./assets/MatchOverlay-YnmMYjAp.js",
 "./assets/MaterialSwap-GfqibRgC.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-a5Z0nxIz.js",
 "./assets/Model3D-C31xPUJP.js",
 "./assets/MoneyViews-DzCc7tyP.js",
 "./assets/NotComplete-Cbi5tdrg.js",
 "./assets/OrdersView-CgHsRqTu.js",
 "./assets/PartPicture-DOXZyO3H.js",
 "./assets/PatternDialog-C2G3GFqQ.js",
 "./assets/Photos-B0sjMKeH.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-BcmOv-te.js",
 "./assets/QuoteDialog-_QBQ3Ous.js",
 "./assets/ReportDialog-CUuvfoXq.js",
 "./assets/RevisionsPanel-BLsc35_v.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-yKr54L3i.js",
 "./assets/RoomPanel-BPrcbJak.js",
 "./assets/RoomPlan-Zvet0UzS.js",
 "./assets/RunSheets-6WADJKWx.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-kEXvwoOv.js",
 "./assets/SetUpCnc-D7zSCEYC.js",
 "./assets/ShapeCard-An1rNQhr.js",
 "./assets/ShapeMark-dvoREthL.js",
 "./assets/ShopDrawingsDialog-D7XX5Bus.js",
 "./assets/ShopFloor-Dr3sbjto.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-B4uckjp1.js",
 "./assets/SignOffDialog-176F1XP-.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BFGxM_cp.js",
 "./assets/TallDoorsDialog-BW72pE17.js",
 "./assets/WallEditor-B_zka9fk.js",
 "./assets/WallElevation-Cv_dsWLm.js",
 "./assets/WeekView-C_rtp79v.js",
 "./assets/WhatYouMake-DXRbVb2m.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-Dzi3KN2r.js",
 "./assets/backupRun-Cc7Ekq3v.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-ChnOrkUZ.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-BxkDamQg.js",
 "./assets/change-order-1A2Y_sSu.js",
 "./assets/changelog-DCKITLdm.js",
 "./assets/cnc-YK6hRcZU.js",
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
 "./assets/drawnStockNow-FlhHFwjJ.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-3qce9V2Q.js",
 "./assets/hoodParts-4fBVS2QO.js",
 "./assets/index-3GXngGhl.css",
 "./assets/index-CiI9wmPc.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-Bdx_zIIc.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-C6ScrnIM.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-Yw0dGPtE.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-COFAJKz_.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-Des8D14L.js",
 "./assets/outlinesOut-BTFp0jyo.js",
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
 "./assets/plugins-7sQgEDlM.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CC7da1Zg.js",
 "./assets/price-book-DGD2zsZE.js",
 "./assets/priceBookStore-de8L2QJh.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Cju-VmwS.js",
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
 "./assets/shopViews-IuEzdk-9.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-Dgegs9-P.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-jKl2ctEA.js",
 "./assets/syncRun-CQ5hsmAS.js",
 "./assets/syncStatus-PI8rPBED.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-C2iDRp5O.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DS3HFuv-.js",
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
