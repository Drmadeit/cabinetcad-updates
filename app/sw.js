// CabinetCAD 0.7.107: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.107-87b76e83";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-iZxsesVc.js",
 "./assets/AccessoryPicker-_f64tyXX.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-Dc311ICz.js",
 "./assets/ArrangeTools-xQpgJ73L.js",
 "./assets/AssistantPanel-DcchamUD.js",
 "./assets/BackupPlace-BGqnh-J8.js",
 "./assets/BallparkDialog-0UU2OhyD.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-ByTHB47J.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Du6lSdQj.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-BAvaGTRO.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DnJMguBr.js",
 "./assets/CabinetDrawing-BpOLpACz.js",
 "./assets/CabinetParts-CDhnJX3e.js",
 "./assets/CadImport-DCO-5Fvx.js",
 "./assets/CarveDialog-CwsuIKvV.js",
 "./assets/CheatSheet-yBvF7njc.js",
 "./assets/CncPanel-CAB4gTpB.js",
 "./assets/CncQuoteDialog-CR_WiwGv.js",
 "./assets/CommandBox-070WHBaC.js",
 "./assets/CommunityPanel-BmEj3OFp.js",
 "./assets/CutListView-D8Q278eF.js",
 "./assets/CutViewer-DyTlxwXG.js",
 "./assets/DrawerBoxPage-C5hERlVa.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-CX215Gpd.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-0eS2sAbw.js",
 "./assets/FeatureMenu-BgMq6G7w.js",
 "./assets/FitDialog-DCKOPVf4.js",
 "./assets/FixtureCard-BNC1kiaQ.js",
 "./assets/FridgePanelDialog-BHfSmH8N.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CAcBZQZb.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-CkTziMyv.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-F81uTiAj.js",
 "./assets/InteriorEditor-DtLzsC3J.js",
 "./assets/JobDetailsBox-BnksheFW.js",
 "./assets/LabelSheets-CJugsUl5.js",
 "./assets/MachineSetup-C4y0A9DC.js",
 "./assets/MatchOverlay-CrQRc459.js",
 "./assets/MaterialSwap-CMoRp7kg.js",
 "./assets/MeasureRoom-Dl0d9r5q.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-Cm-77_gg.js",
 "./assets/MoneyViews-DcliEHQJ.js",
 "./assets/NotComplete-DoxL_EPt.js",
 "./assets/OrdersView-9DcHW15n.js",
 "./assets/PartPicture-DZxnk5R4.js",
 "./assets/PatternDialog-o_MXVzMH.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-GKs13AYq.js",
 "./assets/PurchasePanel-CRxUDc3v.js",
 "./assets/QuoteDialog-BhX-kaC9.js",
 "./assets/ReportDialog-BipRCnuE.js",
 "./assets/RevisionsPanel-CW0OcfQj.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-Dtj7f9LX.js",
 "./assets/RoomPanel-CCZLTzK-.js",
 "./assets/RoomPlan-B1L5qRCF.js",
 "./assets/RunSheets-BqCg9mTQ.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-p2r8HChZ.js",
 "./assets/SetUpCnc-CtX6NA_U.js",
 "./assets/ShapeCard-CoK_TIcR.js",
 "./assets/ShapeMark-QWNBgWhR.js",
 "./assets/ShopDrawingsDialog-DF8t-QVJ.js",
 "./assets/ShopFloor-5p9ebBzn.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-DC5L0ZsN.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-D9NEdmbJ.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-D11BN4lN.js",
 "./assets/TallDoorsDialog-BvVSsKMi.js",
 "./assets/WallEditor-BXhows0h.js",
 "./assets/WallElevation-umTLpoDV.js",
 "./assets/WeekView-BoVBuFyX.js",
 "./assets/WhatYouMake-CC7y7WFy.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-C3JhRFRI.js",
 "./assets/backupRun-BjVmG4tR.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-CCELBT75.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DsjIdbJ_.js",
 "./assets/change-order-Cx3JjcsC.js",
 "./assets/changelog-DFUg-S4a.js",
 "./assets/cnc-CG-jGNLy.js",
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
 "./assets/drawnStockNow-D0Hp3ck2.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DtW6KirL.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-JXyPRH6X.js",
 "./assets/index-BUVYIHRJ.css",
 "./assets/index-DuKxFrap.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-CE96yDOB.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-gs7fKUoq.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-D_eE73FY.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DZmoYSSJ.js",
 "./assets/outlinesOut-sPCaMuHB.js",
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
 "./assets/plugins-CHiQU7kU.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DngTG6XM.js",
 "./assets/price-book-Cwul-gXi.js",
 "./assets/priceBookStore-CdLP9Xts.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-k6hACUpB.js",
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
 "./assets/shopViews-DoeWEd6E.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-_spYJMAh.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BE1CWG2N.js",
 "./assets/syncRun-D2VpM8gZ.js",
 "./assets/syncStatus-40pyb3PP.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-vGw7yddp.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-X0hb9QBJ.js",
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
