// CabinetCAD 0.7.165: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.165-8a36b6b8";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-T4J8hfmH.js",
 "./assets/AccessoryPicker-BQEeHlw4.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BTik85NW.js",
 "./assets/ArrangeTools-DURHPGzk.js",
 "./assets/AssistantPanel-B6uoZDu9.js",
 "./assets/BackupPlace-DY9XvA3w.js",
 "./assets/BallparkDialog-DOJsfwVW.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DnG5dofC.js",
 "./assets/BuildSheets-2FU2XZd9.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-DO5uVp9F.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-Bg3wltcI.js",
 "./assets/CabinetDrawing-BNiGhVV9.js",
 "./assets/CabinetParts-o18Q2PqQ.js",
 "./assets/CadImport-DI8YZkIZ.js",
 "./assets/CarveDialog-LFL6Zzv7.js",
 "./assets/CheatSheet-B6sVWqpt.js",
 "./assets/CncPanel-CLPwxFe_.js",
 "./assets/CncQuoteDialog-CIS1r890.js",
 "./assets/CncZonePage-B1nkdyte.css",
 "./assets/CncZonePage-BLhFR8l2.js",
 "./assets/CommandBox-Kcm4pRxt.js",
 "./assets/CommunityPanel-Cs-U2I9T.js",
 "./assets/CutListView-Dcmz0iJJ.js",
 "./assets/CutViewer-BYzsY9mU.js",
 "./assets/DrawerBoxPage-DaatR_fN.js",
 "./assets/DrawingSet-CUqijJF2.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Y3TK49Hk.js",
 "./assets/FeatureMenu-CV_X4KTN.js",
 "./assets/FitDialog-C5D1fyOq.js",
 "./assets/FixtureCard-acvooaB2.js",
 "./assets/FridgePanelDialog-CVwEzqCV.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CSE6w5HS.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-r_BmVqro.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DLu4BBNc.js",
 "./assets/InteriorEditor-DgvU8IhY.js",
 "./assets/JobDetailsBox-DLD0gsep.js",
 "./assets/LabelSheets-DanV7lUt.js",
 "./assets/MachineSetup-D1I6i78x.js",
 "./assets/MatchOverlay-CZFnfk8G.js",
 "./assets/MaterialSwap-9y-HJnYd.js",
 "./assets/MeasureRoom-CE0t38Dl.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DukWBbgq.js",
 "./assets/MoneyViews-nHm-fJM0.js",
 "./assets/NotComplete-COpR15rT.js",
 "./assets/OrdersView-B0JNh9jK.js",
 "./assets/PartPicture-DIk-fko9.js",
 "./assets/PatternDialog-Dj-JITe6.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Bo72EUli.js",
 "./assets/PurchasePanel-DmBBM70K.js",
 "./assets/QuoteDialog-CD2Iu86u.js",
 "./assets/ReportDialog-BhYPJ36W.js",
 "./assets/RevisionsPanel-DnNuJavQ.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BVVtW-iN.js",
 "./assets/RoomPanel-Cl_j_IqZ.js",
 "./assets/RoomPlan-CFXiU9od.js",
 "./assets/RunSheets-CP5AwPGo.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Dc6-K0MT.js",
 "./assets/SetUpCnc-CnEPfjim.js",
 "./assets/ShapeCard-DwfhSBim.js",
 "./assets/ShapeMark-DmNo7GRH.js",
 "./assets/ShopDrawingsDialog-ByAVzjo7.js",
 "./assets/ShopFloor-BE0y_gKR.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-Cq-OFgqr.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DcS2slPG.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CoggOYaH.js",
 "./assets/TallDoorsDialog-5IMIu15z.js",
 "./assets/WallEditor-DE_ptaL-.js",
 "./assets/WallElevation-DkJ7FREg.js",
 "./assets/WeekView-91mSaBHf.js",
 "./assets/WhatYouMake-CL4UUWLu.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DjcOfIta.js",
 "./assets/backupRun-J5d_afkA.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-DKxGmEhZ.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-R6029uBV.js",
 "./assets/change-order-Ww8zISl-.js",
 "./assets/changelog-nlb75kMd.js",
 "./assets/cnc-24G55_Mh.js",
 "./assets/commands-C3T0Ccie.js",
 "./assets/commands-Du3UU5by.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-B_pZxELa.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BLS72gCk.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DKGNiX7b.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DsEP7nCm.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-zCO_9N2y.js",
 "./assets/index-CePtevQ4.css",
 "./assets/index-D7Lxl3dx.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BSdYsA9c.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BqDTr1zo.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-BrejJWZZ.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-C7lJP1rn.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-CyrBbPQa.js",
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
 "./assets/plugins-CSve3H11.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CwUOJy6F.js",
 "./assets/price-book-lg1m3NBJ.js",
 "./assets/priceBookStore-ySjhJrt9.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DnZJ4OH_.js",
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
 "./assets/shopViews-DJW104LE.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-Ck36XVvE.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BTWcyYcO.js",
 "./assets/syncRun-CMn659ka.js",
 "./assets/syncStatus-CXC_bjKe.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BBHbqD8b.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DW4ydMS8.js",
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
