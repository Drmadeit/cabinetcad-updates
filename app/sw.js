// CabinetCAD 0.7.119: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.119-93df1308";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DZp-bHsy.js",
 "./assets/AccessoryPicker-DrmUmILv.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-C9T-Slqo.js",
 "./assets/ArrangeTools-Blay1DmU.js",
 "./assets/AssistantPanel-Dc4Qonn-.js",
 "./assets/BackupPlace-CP-jewl0.js",
 "./assets/BallparkDialog-C-z6uZT-.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-K2khc9LM.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Bvj6Dlte.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-DpXRdOtk.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DNMELIv-.js",
 "./assets/CabinetDrawing-Cj9LzXFu.js",
 "./assets/CabinetParts-BoXUNMgg.js",
 "./assets/CadImport-DoSvaEgO.js",
 "./assets/CarveDialog-B87Q1aCz.js",
 "./assets/CheatSheet-JCrX3VeX.js",
 "./assets/CncPanel-CR_EqENq.js",
 "./assets/CncQuoteDialog-25daovKz.js",
 "./assets/CommandBox-BTse2sXo.js",
 "./assets/CommunityPanel-BvAiOBsL.js",
 "./assets/CutListView-BROvhIPi.js",
 "./assets/CutViewer-DdXbVmhh.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-dBMwpSEu.js",
 "./assets/DrawingSet-BnD-LhGH.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CU9_2DDd.js",
 "./assets/FeatureMenu-xcpVM3OQ.js",
 "./assets/FitDialog-unSHV4ET.js",
 "./assets/FixtureCard-B2bz3SVJ.js",
 "./assets/FridgePanelDialog-CZaJeg3o.js",
 "./assets/HardwarePicker-1KxdmPAf.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DCohoXPJ.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-BOztqsJm.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-DzLmlU4b.js",
 "./assets/JobDetailsBox-BDK0hupz.js",
 "./assets/LabelSheets-D0zfIHM0.js",
 "./assets/MachineSetup-D67IgLAA.js",
 "./assets/MatchOverlay-COXnvA6B.js",
 "./assets/MaterialSwap-8BI-yJSi.js",
 "./assets/MeasureRoom-BvXMbk96.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DEAj-Eh9.js",
 "./assets/MoneyViews-Dtzzz3jw.js",
 "./assets/NotComplete-DGU6aTqT.js",
 "./assets/OrdersView-BYXgFCFX.js",
 "./assets/PartPicture-B3mBbJXz.js",
 "./assets/PatternDialog-CUaevUj2.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DGPB46NH.js",
 "./assets/PurchasePanel-wgyzfbc7.js",
 "./assets/QuoteDialog-DxI7dAD8.js",
 "./assets/ReportDialog-Dd-9YLnA.js",
 "./assets/RevisionsPanel-D-NLa-bx.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-Bh3p7CAg.js",
 "./assets/RoomPanel-B2Hhsvrq.js",
 "./assets/RoomPlan-B2NFDZ_w.js",
 "./assets/RunSheets-CIukGNkI.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-B5NZCxYL.js",
 "./assets/SetUpCnc-BTQEvvzG.js",
 "./assets/ShapeCard-3pc_TfqY.js",
 "./assets/ShapeMark-DdH3J6Mx.js",
 "./assets/ShopDrawingsDialog-Cm9b4zBm.js",
 "./assets/ShopFloor-B5EgZSau.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-DmqEMwR-.js",
 "./assets/SignOffDialog-BI64g5SB.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BzvFYo_O.js",
 "./assets/TallDoorsDialog-CJ2yb_i5.js",
 "./assets/WallEditor-DuzK0pBy.js",
 "./assets/WallElevation-BuaBNLc_.js",
 "./assets/WeekView-DrfMe_la.js",
 "./assets/WhatYouMake-CcF1a-Or.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-4yoBwX9L.js",
 "./assets/backupRun-BOclw-TZ.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-Du6uaWUA.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-Bz-jDn0B.js",
 "./assets/change-order-BnThR007.js",
 "./assets/changelog-KYSkwXRC.js",
 "./assets/cnc-CMkr3pRC.js",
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
 "./assets/drawnStockNow-Dlbo31Ld.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-EI-JxLbY.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-B_S49a6i.js",
 "./assets/index-BnYf91Ss.css",
 "./assets/index-pE_hikPQ.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-CE96yDOB.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-D2rb-RNG.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-BpA2tCsy.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-BXcHuC-K.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-Bfe97Oey.js",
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
 "./assets/plugins-D1OwGvF3.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BfBjrq_d.js",
 "./assets/price-book-BBLQDHAU.js",
 "./assets/priceBookStore-DmQB4_hE.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DctHwv8F.js",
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
 "./assets/shopViews-B_XjFiRS.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-AhmmC023.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-C_jn-eO-.js",
 "./assets/syncRun-DMe-bk0i.js",
 "./assets/syncStatus-CQDDr-ev.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DmlvTCW-.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DNNUNtwm.js",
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
