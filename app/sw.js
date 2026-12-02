// CabinetCAD 0.7.6: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.6-7ea4d69c";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BM_4S0aB.js",
 "./assets/AccessoryPicker-DjNwlcXb.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CRyQ201m.js",
 "./assets/ArrangeTools-BtcbtpvO.js",
 "./assets/AssistantPanel-D56bekHp.js",
 "./assets/BackupPlace-XvpDeEZi.js",
 "./assets/BallparkDialog-Dos1G2XF.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BQN_7QO9.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CqrXWaI-.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-Bc4WqTWh.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-7qAKIR_t.js",
 "./assets/CabinetDrawing-cfijGPLE.js",
 "./assets/CabinetParts-da03oBY8.js",
 "./assets/CadImport-Dh4aZ0tD.js",
 "./assets/CarveDialog-BQcP22-J.js",
 "./assets/CheatSheet-DoiI60IF.js",
 "./assets/CncPanel-DrKdcefO.js",
 "./assets/CncQuoteDialog-CfQZVdd_.js",
 "./assets/CommandBox-aaqP8CSv.js",
 "./assets/CommunityPanel-aQRTdpbh.js",
 "./assets/CutListView-CZWz3ykI.js",
 "./assets/CutViewer-DWOK_ITL.js",
 "./assets/DrawerBoxPage-C9ugOkmb.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-CCv4ie-w.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-jLeeLfTD.js",
 "./assets/FeatureMenu-BBQ61mde.js",
 "./assets/FitDialog-jcSqgRwt.js",
 "./assets/FixtureCard-BYHQ-lAl.js",
 "./assets/FridgePanelDialog-Crm9pU-w.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CKKlI1dY.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DkO6jiBL.js",
 "./assets/HoodShapes-B2RCfwnw.js",
 "./assets/InstallPacket-BnAYq7Df.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-BOYIvSAc.js",
 "./assets/JobDetailsBox-BLoZOc_L.js",
 "./assets/LabelSheets-BcCJnVZB.js",
 "./assets/MachineSetup-BGN4uKA1.js",
 "./assets/MatchOverlay-D2FVWtzJ.js",
 "./assets/MaterialSwap-4MO0A5eU.js",
 "./assets/MeasureRoom-BJzlAj1N.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-Dd524u8e.js",
 "./assets/MoneyViews-ClqndIX0.js",
 "./assets/NotComplete-wrv6HyN3.js",
 "./assets/OrdersView-CWICFjEA.js",
 "./assets/PartPicture-rtS4w6G7.js",
 "./assets/PatternDialog-CKJL-HPi.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BhVl0ZM2.js",
 "./assets/PurchasePanel-BQQKCplQ.js",
 "./assets/QuoteDialog-C1ykJiTU.js",
 "./assets/ReportDialog-DA63ayd7.js",
 "./assets/RevisionsPanel-Tq4oKCek.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-Rr77QtJm.js",
 "./assets/RoomPanel-53P_iOlG.js",
 "./assets/RoomPlan-DpTwuUdZ.js",
 "./assets/RunSheets-B7tDcqsT.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-IqEXg8OP.js",
 "./assets/SetUpCnc-D8dsnQxt.js",
 "./assets/ShapeCard-3sevxx7b.js",
 "./assets/ShapeMark-CgU9OyJA.js",
 "./assets/ShopDrawingsDialog-DrnN53fB.js",
 "./assets/ShopFloor-DxOXcwF6.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-BUTcxX1E.js",
 "./assets/SignOffDialog-0GkxwD0C.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CM2bRT9J.js",
 "./assets/TallDoorsDialog-UUalTMRp.js",
 "./assets/WallEditor-CbU8_eAx.js",
 "./assets/WallElevation-BBiUsG-1.js",
 "./assets/WeekView-T9TXJyKz.js",
 "./assets/WhatYouMake-BABfsJ9t.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-CBumOba_.js",
 "./assets/backupRun-B68zxS__.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-E83R4tiQ.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-CeVwfz3c.js",
 "./assets/change-order-Da2QbE0K.js",
 "./assets/changelog-5tZmq21P.js",
 "./assets/cnc-BhxfN0gz.js",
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
 "./assets/door-order-DW5msqnH.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DK7choT5.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-3qce9V2Q.js",
 "./assets/hoodParts-44NFps8i.js",
 "./assets/index-3GXngGhl.css",
 "./assets/index-CuK6jyim.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BDPmO1qA.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-C6ScrnIM.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-BaBHgqlp.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-COFAJKz_.js",
 "./assets/node.browser-BzO_evSs.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-B-YGT-ya.js",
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
 "./assets/plugins-UJNHUHxM.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Dh8QxK4v.js",
 "./assets/price-book-BR7c6nnQ.js",
 "./assets/priceBookStore-BWLzzg8E.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-D4picWaI.js",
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
 "./assets/shopViews-fMlpUuBk.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-DkhHTFBq.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CdlpNSTL.js",
 "./assets/syncRun-DVeYf5G_.js",
 "./assets/syncStatus-BLiiitam.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BmPm7ozl.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BRWtFnBh.js",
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
