// CabinetCAD 0.7.245: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.245-75507067";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-B4ds4qde.js",
 "./assets/AccessoryPicker-C_SeTMjj.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CsiVGxHM.js",
 "./assets/ArrangeTools-B12AkKsL.js",
 "./assets/AssistantPanel-DX6p2u3E.js",
 "./assets/BackupPlace-CKmemmg_.js",
 "./assets/BallparkDialog-wFGxrdky.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CriS0t0m.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Cw7w2CkS.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-B3ckkR6k.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-i8CS2cNy.js",
 "./assets/CabinetDrawing-jqZWJt6s.js",
 "./assets/CabinetParts-BYb5_yDq.js",
 "./assets/CadImport-CUYrZPi2.js",
 "./assets/CarveDialog-gxHw3rBU.js",
 "./assets/CheatSheet-3rmo_SWE.js",
 "./assets/CncPanel-CYJteglh.js",
 "./assets/CncQuoteDialog-C_mLYsw3.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-Bn1UEIiy.js",
 "./assets/CommandBox-xjoluQua.js",
 "./assets/CommunityPanel-BYAWEAi_.js",
 "./assets/CutListView-B3WoNhbn.js",
 "./assets/CutViewer-BiXnz0l3.js",
 "./assets/DrawerBoxPage-CDUjrQ3P.js",
 "./assets/DrawingSet-CIKRmVFt.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DBZT6szc.js",
 "./assets/FeatureMenu--nqp4YW8.js",
 "./assets/FitDialog-DsEG2FhA.js",
 "./assets/FixtureCard-DBWBx35x.js",
 "./assets/FridgePanelDialog-Cn-LVZMd.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DN5Je0GX.js",
 "./assets/HoodPage-C93Ux3EL.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-CjNm3h6B.js",
 "./assets/InteriorEditor-CqmRM73G.js",
 "./assets/JobDetailsBox-BW9Oc4Oe.js",
 "./assets/LabelSheets-DBgarUix.js",
 "./assets/MachineSetup-B7zGU-0b.js",
 "./assets/MatchOverlay-BaUvIsoc.js",
 "./assets/MaterialSwap-CkdYldBM.js",
 "./assets/MeasureRoom-5D_9YjXj.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BnqihyGU.js",
 "./assets/MoneyViews-DqYgYzdQ.js",
 "./assets/NotComplete-BLf0YCOk.js",
 "./assets/OrdersView-CABMzAsy.js",
 "./assets/PartPicture-ByNDrEr2.js",
 "./assets/PatternDialog-C7VaUuaV.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DTiAILE2.js",
 "./assets/PurchasePanel-YQdDOfyX.js",
 "./assets/QuoteDialog-CP4J72mL.js",
 "./assets/ReportDialog-DC5k1fjn.js",
 "./assets/RevisionsPanel-DzladUQ8.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CgMHyFAK.js",
 "./assets/RoomPanel-CpFODzVV.js",
 "./assets/RoomPlan-DNoPlh9r.js",
 "./assets/RunSheets-CZbb5igy.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DM-QpZTr.js",
 "./assets/SetUpCnc-D5aaTV3F.js",
 "./assets/ShapeCard-DtLDVrpC.js",
 "./assets/ShapeMark-B1mj56l2.js",
 "./assets/ShopDrawingsDialog-DDuZhYAL.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-ZAAwzB4E.js",
 "./assets/ShortcutSheet-DeY9yimF.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-Cj-I8xIV.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CLJ3-6E8.js",
 "./assets/TallDoorsDialog-Bio17jAv.js",
 "./assets/WallEditor-BZ7jcYDe.js",
 "./assets/WallElevation-CONR24w5.js",
 "./assets/WeekView-LoTWUDv0.js",
 "./assets/WhatYouMake-eRPHUjWK.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BhC5AAGJ.js",
 "./assets/backupRun--1ZAzu05.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CeVwnsts.js",
 "./assets/change-order-BorNt95F.js",
 "./assets/changelog-Be3I2WWd.js",
 "./assets/cnc-CdC76E0k.js",
 "./assets/commands-Co1dOQIK.js",
 "./assets/commands-PDvvdnwe.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-DTm_8mIW.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-Pdh2K_pO.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-CySKzkUV.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-D9S3KVYd.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-KcYTbmsn.js",
 "./assets/index-CPokG2x6.css",
 "./assets/index-D8SkLhis.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BGjzxu_-.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-vH1TEuoI.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-ed8UqQd9.js",
 "./assets/model-BOO7OPuC.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-gcOHo1lt.js",
 "./assets/outlinesOut-DExnPEDG.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-bfxjCI7o.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-SOzQ1VO2.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BQryS6tk.js",
 "./assets/plugins-CRUT57wV.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-B_Onoksn.js",
 "./assets/price-book-xINWD6tU.js",
 "./assets/priceBookStore-BaJT1n86.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-C0tyuBnz.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-DZdv2OPr.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-CRlG8EAS.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-D-10Zbt1.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BwbRTibu.js",
 "./assets/sketchExport-BW6EUJ7r.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Dkzq9nH2.js",
 "./assets/syncRun-CYDMaqE2.js",
 "./assets/syncStatus-BXPJHFmp.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-CP9HQ7H6.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CQXl2CvZ.js",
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
