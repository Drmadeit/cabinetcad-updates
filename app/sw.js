// CabinetCAD 0.7.101: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.101-0ce5f91a";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-ChoaEOnZ.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccessoryPicker-ygNqpP77.js",
 "./assets/AccountPlace-iVr-xp8L.js",
 "./assets/ArrangeTools-CkrE_stE.js",
 "./assets/AssistantPanel-DtWt_96E.js",
 "./assets/BackupPlace-B_6u_a-8.js",
 "./assets/BallparkDialog-BOR4fKQO.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CXEv5bZd.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Dw1hHGfX.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-C69um-rA.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-Ca3eZJ0o.js",
 "./assets/CabinetDrawing-BsG8Uw67.js",
 "./assets/CabinetParts-CM-H4Ql4.js",
 "./assets/CadImport-BE1XoOuG.js",
 "./assets/CarveDialog-DudwBsOy.js",
 "./assets/CheatSheet-o25p0CCv.js",
 "./assets/CncPanel-C2ymjORa.js",
 "./assets/CncQuoteDialog-CrVShwBz.js",
 "./assets/CommandBox-Cr5OntaW.js",
 "./assets/CommunityPanel-BwmsmAdC.js",
 "./assets/CutListView-hVJH4wlU.js",
 "./assets/CutViewer-DEfMb9pD.js",
 "./assets/DrawerBoxPage-Bs8e_Xqb.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-Bkq9ybTs.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-jnN5o13c.js",
 "./assets/FeatureMenu-iXzMgQBK.js",
 "./assets/FitDialog-D4AFCVKX.js",
 "./assets/FixtureCard-BlK6Py87.js",
 "./assets/FridgePanelDialog-B5kQyZ7v.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CrD40bB8.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DlPlb7Ic.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-8pdQNZAT.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-CKv-kQ6G.js",
 "./assets/JobDetailsBox-BiaLzG96.js",
 "./assets/LabelSheets-BHTC-__4.js",
 "./assets/MachineSetup-CyGuxxU9.js",
 "./assets/MatchOverlay-BlayWwk-.js",
 "./assets/MaterialSwap-CEcBT5f5.js",
 "./assets/MeasureRoom-8cu-wflN.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-D34x_Pj8.js",
 "./assets/MoneyViews-CHyvVxVa.js",
 "./assets/NotComplete-Bh5aug_Z.js",
 "./assets/OrdersView-BTlBpFl1.js",
 "./assets/PartPicture-tBKpugfN.js",
 "./assets/PatternDialog-B_kLPDHR.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CoWDFSFI.js",
 "./assets/PurchasePanel-DBLOvKgR.js",
 "./assets/QuoteDialog-C6ya3Dph.js",
 "./assets/ReportDialog-eWII-zJ8.js",
 "./assets/RevisionsPanel-BT5KKYud.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-M-jLiDh5.js",
 "./assets/RoomPanel-C9oXPRmM.js",
 "./assets/RoomPlan-CkD1zjpf.js",
 "./assets/RunSheets-BVO_R7Lp.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-kLPASVD7.js",
 "./assets/SetUpCnc-D1uBXar1.js",
 "./assets/ShapeCard-CTI3wfCH.js",
 "./assets/ShapeMark-BtNWFeFb.js",
 "./assets/ShopDrawingsDialog-HKmwxi7Q.js",
 "./assets/ShopFloor-CeIKNO9V.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-BpkZu4aq.js",
 "./assets/SignOffDialog-B_Axk9LS.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-dXWRol9H.js",
 "./assets/TallDoorsDialog-CxzT4OIG.js",
 "./assets/WallEditor-C6ZPZcxv.js",
 "./assets/WallElevation-RzqqOTWu.js",
 "./assets/WeekView-BxDnhBNM.js",
 "./assets/WhatYouMake-DP_dImeS.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DXVY4Nsv.js",
 "./assets/backupRun-CQ-bzXak.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-Z3wJD_Dm.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DxR1t0fY.js",
 "./assets/change-order-Bj_H0Lom.js",
 "./assets/changelog-C7GWvx3v.js",
 "./assets/cnc-rtpDVJXp.js",
 "./assets/commands-C3T0Ccie.js",
 "./assets/commands-D9VxHH-Y.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-BXMpYqSr.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BLS72gCk.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-Da95HR9_.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-pdM11-23.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-CeQXRmai.js",
 "./assets/index-BUVYIHRJ.css",
 "./assets/index-lf5I7-et.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-DWZXa8nD.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DPsiLmOP.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-CaxFEYJ-.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-BCJHJKaM.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-Bp0yTDam.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-BU2WJqLu.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-C8MmmGj5.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-kaoOLIRG.js",
 "./assets/plugins-DQK3S5ys.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CVta7pcN.js",
 "./assets/price-book-COcrKRNq.js",
 "./assets/priceBookStore-gVkUFAbp.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BCqXxXZw.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-CDh48Sk-.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-BGEt2TV6.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-DYaFoB75.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-DbP4V5rG.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Bpt-hGrD.js",
 "./assets/syncRun-qsibjo_8.js",
 "./assets/syncStatus-Cw1d6_zC.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-Dm9Z5VoL.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CFF7cGH_.js",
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
