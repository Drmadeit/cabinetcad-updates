// CabinetCAD 0.6.64: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.64-26e0a479";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccountPlace-C3Mkx6WH.js",
 "./assets/AssistantPanel-C0OywBfd.js",
 "./assets/BackupPlace-CSXrYqj4.js",
 "./assets/BallparkDialog-B-XFYqiL.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CwDQnYiA.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-KnEOtfcf.js",
 "./assets/BuildersPage-BHxQVPhD.js",
 "./assets/BuildersPage-BXbNQFCY.css",
 "./assets/BuiltInDialog-SrIgyY-n.js",
 "./assets/CabinetDrawing-k8wg2tgR.js",
 "./assets/CabinetParts-BLjabOXJ.js",
 "./assets/CadImport-CgxAcrFs.js",
 "./assets/CarveDialog-BClbpC2B.js",
 "./assets/CheatSheet-Cu05Qtn2.js",
 "./assets/CncPanel-DxACUgi8.js",
 "./assets/CommandBox-jDVkm_rR.js",
 "./assets/CommunityPanel-Pc2US4pp.js",
 "./assets/CutListView-Cgb08FMX.js",
 "./assets/CutViewer-BcMGvkuY.js",
 "./assets/DrawerBoxPage-9Gydlsll.js",
 "./assets/DrawerBoxPage-pPt3rtqO.css",
 "./assets/DrawingSet-C9WJ_N7K.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DK1NBs23.js",
 "./assets/FeatureMenu-KGqmHSeY.js",
 "./assets/FitDialog-k4xrA32K.js",
 "./assets/FixtureCard-vGtvAkol.js",
 "./assets/FridgePanelDialog-IW_i6go-.js",
 "./assets/HardwarePicker-BjLohCkv.js",
 "./assets/HardwarePicker-BkaR6pG4.css",
 "./assets/HoodPage-SPje9Yxn.js",
 "./assets/InstallPacket-BnEBLjwe.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-Bi1M352G.js",
 "./assets/JobDetailsBox-Be4d2wyP.js",
 "./assets/LabelSheets-CMEPRl0k.js",
 "./assets/MachineSetup-DPTXyhDt.js",
 "./assets/MatchOverlay-CMoa3BaG.js",
 "./assets/MaterialSwap-DKKuaA2g.js",
 "./assets/MeasureRoom-C4RmvnpJ.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-3nCzd3bf.js",
 "./assets/NotComplete-2pPnbJ6f.js",
 "./assets/OrbitControls-CchZAuNP.js",
 "./assets/OrdersView-B4bICEBa.js",
 "./assets/PartPicture-DlNpnfdo.js",
 "./assets/PatternDialog-CU-EmX8Z.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-y83bjI3D.js",
 "./assets/PurchasePanel-Fy4uLDsv.js",
 "./assets/QuoteDialog-CrCq6jZb.js",
 "./assets/ReportDialog-vGZgKVRb.js",
 "./assets/RevisionsPanel-NBN_Av0F.js",
 "./assets/Room3D-Do-XJx_q.js",
 "./assets/RoomPanel-Dsim6nU4.js",
 "./assets/RoomPlan-Ch2PlKY4.js",
 "./assets/RunSheets-BGnPHXOc.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BD8JBjl9.js",
 "./assets/SetUpCnc-DX9Low10.js",
 "./assets/ShapeCard-T67zmpVZ.js",
 "./assets/ShapeMark-BijoRTSA.js",
 "./assets/ShopDrawingsDialog-N49mPbts.js",
 "./assets/ShopFloor-DTSIzB6y.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-nvkVydzi.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CHkMxnZq.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-Cfx4Lcgf.js",
 "./assets/Tablet-L2Z_OwdD.js",
 "./assets/TallDoorsDialog-BJA3XGCW.js",
 "./assets/WallEditor-C2JoEHvy.js",
 "./assets/WallElevation-DvSU0zPw.js",
 "./assets/WeekView-BYvsJWmj.js",
 "./assets/WhatYouMake-Bms3gccB.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-Uh5eXdyH.js",
 "./assets/backupRun-qiKTXt25.js",
 "./assets/bad-spots-CWIp7Vf7.js",
 "./assets/book-BkaBO7p9.js",
 "./assets/brep-YfFX73tW.js",
 "./assets/build-sheet-DyCYRAjg.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-DAbT1pO3.js",
 "./assets/change-order-CxVdYIkM.js",
 "./assets/changelog-Bpeygfll.js",
 "./assets/commands-BZDfKQRA.js",
 "./assets/commands-rOyKIyTE.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-BDcpXPB6.js",
 "./assets/design-BxXyolEY.js",
 "./assets/detail-RPY90e55.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-C1asNqCL.js",
 "./assets/engine-B3W9wjJo.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BdRsEW33.js",
 "./assets/feature-BEYg6ez4.js",
 "./assets/gaps-BUO-M1ok.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hoodParts-CRV8KFsO.js",
 "./assets/index-CTY6V-KI.css",
 "./assets/index-FbhKItUj.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-u3OQjixN.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/make-room-Dr8SsQdh.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-CKlb9OYf.js",
 "./assets/model-DjPU3Jm-.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nesting-tp4Vhu9i.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-cXgUyy21.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/partOutlines-BHSUpxdM.js",
 "./assets/parts-BC2had2v.js",
 "./assets/pattern-BwRNaw_x.js",
 "./assets/photos-CP_SATFz.js",
 "./assets/pick-DMGUF-4K.js",
 "./assets/plan-marks-Mnonk1UN.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-W15X4BkP.js",
 "./assets/price-book-3rR62fPc.js",
 "./assets/priceBookStore-CO3WeAmW.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DpxV1DbM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-fkJA3eP-.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-CeQk7GO8.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-D413i7uh.js",
 "./assets/shopViews-C6liwBRf.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BfCFOZvC.js",
 "./assets/sketchExport-DQ9elPLi.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-B6ABYyFO.js",
 "./assets/syncRun-m9lADc5_.js",
 "./assets/syncStatus-BYceXdD3.js",
 "./assets/takeoff-DAXd65sM.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BxhhRwAL.js",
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
