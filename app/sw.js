// CabinetCAD 0.6.85: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.85-cb0dc70d";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoryPicker-BVCUU1Nq.js",
 "./assets/AccessoryPicker-DNXOGto6.css",
 "./assets/AccountPlace-DuzhE06V.js",
 "./assets/ArrangeTools-B9Uk8yiD.js",
 "./assets/AssistantPanel-DHvs-poQ.js",
 "./assets/BackupPlace-CgY5jfO0.js",
 "./assets/BallparkDialog-Clmg9uxJ.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-RYHYQ6Tj.js",
 "./assets/BuildSheets-7QJXjwVE.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuilderShell-B5oQL5rp.css",
 "./assets/BuilderShell-NGukNDpa.js",
 "./assets/BuildersPage-C8V72v4u.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DIQOQ9TZ.js",
 "./assets/CabinetDrawing-1kfuxgCO.js",
 "./assets/CabinetParts-BWgqjnCa.js",
 "./assets/CadImport-BbVT8str.js",
 "./assets/CarveDialog-MlfaQJa6.js",
 "./assets/CheatSheet-DqDCfMA_.js",
 "./assets/CncPanel-CMJO0IyN.js",
 "./assets/CommandBox-DJSqRI5h.js",
 "./assets/CommunityPanel-ZsIjuE34.js",
 "./assets/CutListView-CiAwEmXB.js",
 "./assets/CutViewer-CHSFxyCk.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-a7dTGO6f.js",
 "./assets/DrawingSet-D4rcOyMe.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BTuh_YQh.js",
 "./assets/FeatureMenu-DAR0ZiVF.js",
 "./assets/FitDialog-De3kgZQ9.js",
 "./assets/FixtureCard-Bvdx9L2K.js",
 "./assets/FridgePanelDialog-C8YNVJAv.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-UsIYNHbw.js",
 "./assets/HoodPage-C5IOaw3_.js",
 "./assets/HoodPage-OZj_Bi-K.css",
 "./assets/HoodShapes-BrKkgAns.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-Do7IDcgg.js",
 "./assets/InteriorEditor-B6vIsyjl.js",
 "./assets/JobDetailsBox-DRbvdxHA.js",
 "./assets/LabelSheets-DgePOTel.js",
 "./assets/MachineSetup-B_G7Xaqf.js",
 "./assets/MatchOverlay-D3WOGAIB.js",
 "./assets/MaterialSwap-DvlVE1xv.js",
 "./assets/MeasureRoom-BAL5bJsQ.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-BC7u69rf.js",
 "./assets/NotComplete-BiC3M8Fv.js",
 "./assets/OrdersView-BEK5TPY9.js",
 "./assets/PartPicture-C3Q7H1JN.js",
 "./assets/PatternDialog-LV3v0XyA.js",
 "./assets/Photos-5BOK86Ai.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-C2LpLhlF.js",
 "./assets/QuoteDialog-wovRBxoT.js",
 "./assets/ReportDialog-C_u2mJrG.js",
 "./assets/RevisionsPanel-DYdTZUlK.js",
 "./assets/Room3D-BP4L1AOV.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-BrpSCn5d.js",
 "./assets/RoomPlan-CohoKFpa.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-_srRGqgz.js",
 "./assets/SawPlanView-DIKOfOIh.js",
 "./assets/SetUpCnc-BAJweEie.js",
 "./assets/ShapeCard-D_CpeeHR.js",
 "./assets/ShapeMark-BlBvH7Yg.js",
 "./assets/ShopDrawingsDialog-C3CzxavY.js",
 "./assets/ShopFloor-DciAihSc.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-BwXT8Vtm.js",
 "./assets/SignOffDialog-B35gyko6.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-ytKPc5Zv.js",
 "./assets/TallDoorsDialog-DsTteHBO.js",
 "./assets/WallEditor-B-xcYpHj.js",
 "./assets/WallElevation-DeuLWOYP.js",
 "./assets/WeekView-BG6q64bu.js",
 "./assets/WhatYouMake-DNriEHB-.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-DNZXuGxd.js",
 "./assets/backupRun-CSWpwvKN.js",
 "./assets/bad-spots-DF9pGuqi.js",
 "./assets/brep-DogwRpeb.js",
 "./assets/build-sheet-Ceoh6V3G.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-D1rMopcz.js",
 "./assets/change-order-C0eXQFst.js",
 "./assets/changelog-JwvUjjlB.js",
 "./assets/cnc-idPk9UmL.js",
 "./assets/commands-CHLmcxsv.js",
 "./assets/commands-IQkzO8B-.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-CTQPEOgU.js",
 "./assets/detail-D01tHflb.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-BIlmyBU9.js",
 "./assets/engine-CbKVXTMK.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BIavyiuF.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-C69JxYpW.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-DfUnWqZh.js",
 "./assets/hoodParts-BRbi2tST.js",
 "./assets/index-D89qiH2f.js",
 "./assets/index-DFI0JJTE.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DI6wPBeF.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-0sLXchoX.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Bhf65mDH.js",
 "./assets/model-VqT92dgI.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-COFAJKz_.js",
 "./assets/node.browser-BgcdDniQ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-DzDETOY6.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-BF2kW7vk.js",
 "./assets/pattern-C9Gj9oNG.js",
 "./assets/photos-BB7UrEhG.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BgoykvaQ.js",
 "./assets/plugins-WYG27Byt.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CFTnQdhl.js",
 "./assets/price-book-i5gYv-BW.js",
 "./assets/priceBookStore-BkAn8dea.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DnzdTdP8.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-u2GACT1-.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-CeQk7GO8.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-DVALaf-C.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-Bat3Bgdu.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Bi07T5PU.js",
 "./assets/sketchExport-CAll3Ka5.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BRs1hALS.js",
 "./assets/syncRun-Bet5-dpH.js",
 "./assets/syncStatus-DkdoubIV.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BakcgvJg.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BY5phkTK.js",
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
