// CabinetCAD 0.7.113: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.113-40b2ed43";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DWSrWwwb.js",
 "./assets/AccessoryPicker-2OojODDe.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-HQo6ymHk.js",
 "./assets/ArrangeTools-C0HvIgB-.js",
 "./assets/AssistantPanel-9SgVcUid.js",
 "./assets/BackupPlace-nFKCzKFs.js",
 "./assets/BallparkDialog-DX2oHqos.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-usPSqdSt.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BRCLE7v9.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-BKDXydqv.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CXWf-OIP.js",
 "./assets/CabinetDrawing-BY5K-ydf.js",
 "./assets/CabinetParts-D9p7coPw.js",
 "./assets/CadImport-Cbn1AE40.js",
 "./assets/CarveDialog-ChEsJLNG.js",
 "./assets/CheatSheet-DNskvwsD.js",
 "./assets/CncPanel-CT-VPpf5.js",
 "./assets/CncQuoteDialog-Y3KNW0_e.js",
 "./assets/CommandBox-Dm_0RU7y.js",
 "./assets/CommunityPanel-1RNY0s8P.js",
 "./assets/CutListView-DOmE41zN.js",
 "./assets/CutViewer-Bea5rL4i.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-Cd86mNDG.js",
 "./assets/DrawingSet-C-1KXnB-.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BYfUWkjv.js",
 "./assets/FeatureMenu-BcY5QTBg.js",
 "./assets/FitDialog-Bgb--ec_.js",
 "./assets/FixtureCard-Bw5-7cxR.js",
 "./assets/FridgePanelDialog-DKbJlS1e.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-C-T6r3c_.js",
 "./assets/HoodPage-BSWg9nBA.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DOFMILQG.js",
 "./assets/InteriorEditor-d1bzgmPY.js",
 "./assets/JobDetailsBox-C6ZcYS4F.js",
 "./assets/LabelSheets-CuS2rbaa.js",
 "./assets/MachineSetup-DqEK_oov.js",
 "./assets/MatchOverlay-74J2ysw2.js",
 "./assets/MaterialSwap-5sUYh_ZK.js",
 "./assets/MeasureRoom-C0mdLUp4.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DpRDq5yX.js",
 "./assets/MoneyViews-BaejpCHj.js",
 "./assets/NotComplete-BgzsFEQ7.js",
 "./assets/OrdersView-CYOXQtRE.js",
 "./assets/PartPicture-2XhgbYNM.js",
 "./assets/PatternDialog-4wktzLxA.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DRQeF-5f.js",
 "./assets/PurchasePanel-DDw5pRl7.js",
 "./assets/QuoteDialog-_qGMZ64T.js",
 "./assets/ReportDialog-DOgihR3A.js",
 "./assets/RevisionsPanel-ByjFkhB9.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-VWXMh-uN.js",
 "./assets/RoomPanel-B2advHDd.js",
 "./assets/RoomPlan-CGIk2Ygf.js",
 "./assets/RunSheets-B-qkV0Zz.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-C2J1fOHE.js",
 "./assets/SetUpCnc-D3_bsbS6.js",
 "./assets/ShapeCard-DuLPXkdZ.js",
 "./assets/ShapeMark-SGWtiuc6.js",
 "./assets/ShopDrawingsDialog-BZ_ScykC.js",
 "./assets/ShopFloor-ByU5MwAc.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-rq4FZKuU.js",
 "./assets/SignOffDialog-1G6lS6AJ.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CgeNBvik.js",
 "./assets/TallDoorsDialog-CEAxbDXp.js",
 "./assets/WallEditor-DHsBwcI_.js",
 "./assets/WallElevation-Dy_eASnw.js",
 "./assets/WeekView-BzKOpunA.js",
 "./assets/WhatYouMake-U2f1oZ1U.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-CLUmR6-y.js",
 "./assets/backupRun-DaccwTel.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-Cn-CQOTu.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-k5zNw3-W.js",
 "./assets/change-order-D94QcJ2Y.js",
 "./assets/changelog-BBPwSdEv.js",
 "./assets/cnc-Ti5OEQXf.js",
 "./assets/commands-C3T0Ccie.js",
 "./assets/commands-C4EzJIP7.js",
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
 "./assets/drawnStockNow-B2-icgy_.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BSGBzOoE.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-BFOAHxyJ.js",
 "./assets/index-ClU2Al_k.css",
 "./assets/index-DFDbJ2dg.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-CE96yDOB.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-B-AvBpIU.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-BiV8OzHA.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-BNXdOgKG.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-Pftv1ULQ.js",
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
 "./assets/plugins-ByEs2rdG.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-D56coEUL.js",
 "./assets/price-book-Tx40xu2V.js",
 "./assets/priceBookStore-Dfr4dH3s.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DVzTHoY5.js",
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
 "./assets/shopViews-Cc7hx6Kn.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-RCu12Uzd.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-w-gRgQ9C.js",
 "./assets/syncRun-BZL3fm-r.js",
 "./assets/syncStatus-CMVm3yNm.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-D0FK7w9I.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DcYOF4rA.js",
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
