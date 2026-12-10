// CabinetCAD 0.7.124: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.124-4d887776";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-Z5_AyByy.js",
 "./assets/AccessoryPicker-b0EmwFyf.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CwVZLzqX.js",
 "./assets/ArrangeTools-DEkoGThD.js",
 "./assets/AssistantPanel-CADZQFSC.js",
 "./assets/BackupPlace-D28ZZbp0.js",
 "./assets/BallparkDialog-gSW5FgV2.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DwMs4cyo.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DIZBqd6h.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-BA_yf7hK.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-C-3Gqnrp.js",
 "./assets/CabinetDrawing-CgrH-_b9.js",
 "./assets/CabinetParts-D4PjwTZY.js",
 "./assets/CadImport-4MES3Rui.js",
 "./assets/CarveDialog-Bx-84THM.js",
 "./assets/CheatSheet-Tkb_c4BM.js",
 "./assets/CncPanel-DHRy-oWY.js",
 "./assets/CncQuoteDialog-DglHgX9o.js",
 "./assets/CommandBox-DV4QafTq.js",
 "./assets/CommunityPanel-CNJ8g6bQ.js",
 "./assets/CutListView-WftjH4qe.js",
 "./assets/CutViewer-BxWeVysY.js",
 "./assets/DrawerBoxPage-CJJZxdhB.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-CyS5ZT2A.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CaBFOEY1.js",
 "./assets/FeatureMenu-B_GGOVZ4.js",
 "./assets/FitDialog-BzTnWuJ5.js",
 "./assets/FixtureCard-BCZjzDtn.js",
 "./assets/FridgePanelDialog-BQcluVPV.js",
 "./assets/HardwarePicker-BQ0NS1UC.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CXNYPgOF.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-7IL6u0TD.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-DBXkA2vk.js",
 "./assets/JobDetailsBox-BZZdz3sP.js",
 "./assets/LabelSheets-CBvEN4gL.js",
 "./assets/MachineSetup-BPX2-4ZE.js",
 "./assets/MatchOverlay-CrOxus21.js",
 "./assets/MaterialSwap-D2Q9rBHH.js",
 "./assets/MeasureRoom-BjxsSLo8.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BJnuaMwC.js",
 "./assets/MoneyViews-BsbOiEoz.js",
 "./assets/NotComplete-Ca1DpIeP.js",
 "./assets/OrdersView-ALVAhD8C.js",
 "./assets/PartPicture-Kp2eijn4.js",
 "./assets/PatternDialog-C2JbC0ov.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-cjMB6-Jz.js",
 "./assets/PurchasePanel-DevDy8hh.js",
 "./assets/QuoteDialog-BakQZtay.js",
 "./assets/ReportDialog-ATqWsL2e.js",
 "./assets/RevisionsPanel-DohgUIA_.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CKiUwsGO.js",
 "./assets/RoomPanel-M1NmbXzV.js",
 "./assets/RoomPlan-CYQIeldh.js",
 "./assets/RunSheets-CpfkKPJo.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DWJyPH1H.js",
 "./assets/SetUpCnc-wkSmSHNY.js",
 "./assets/ShapeCard-BYhdiVmS.js",
 "./assets/ShapeMark-BphNFclY.js",
 "./assets/ShopDrawingsDialog-BUeGuhe0.js",
 "./assets/ShopFloor-D8_vjpbB.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-e-QghyfZ.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-Crku0bjj.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BULyWcWj.js",
 "./assets/TallDoorsDialog-t9h3Ni6D.js",
 "./assets/WallEditor-BsI1k0O9.js",
 "./assets/WallElevation-ClxbR-VR.js",
 "./assets/WeekView-eSMV0Ne2.js",
 "./assets/WhatYouMake-brdwehil.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-j7uuWepL.js",
 "./assets/backupRun-B7ZQ7OrE.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-CZzZL0Wa.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-8_IJp2yF.js",
 "./assets/change-order-Df8pDQtc.js",
 "./assets/changelog-D8DjCZDm.js",
 "./assets/cnc-DZeC1H5c.js",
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
 "./assets/drawnStockNow-CcUVG8PP.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-c3dECJ3b.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-uttvquMt.js",
 "./assets/index-BnYf91Ss.css",
 "./assets/index-n_RY6QMN.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-CE96yDOB.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-xv4PidAi.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-m_lQwg8n.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CpR_Jxr1.js",
 "./assets/outlinesOut-eMehu_2f.js",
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
 "./assets/plugins-Cqm1zjtB.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CqVJhTvo.js",
 "./assets/price-book-BppWIscs.js",
 "./assets/priceBookStore-z-mtSLV0.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-D5_65HE2.js",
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
 "./assets/shopViews-Dk-DSkVD.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-B3YFWbdg.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CWNS_uJh.js",
 "./assets/syncRun-B99DnqAO.js",
 "./assets/syncStatus-BRPMB0JD.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-uaVFQYY_.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BlzT0994.js",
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
