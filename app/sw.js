// CabinetCAD 0.7.109: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.109-c03c68bb";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-Bggse4n4.js",
 "./assets/AccessoryPicker-CsTAxckc.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-lTz1g_CU.js",
 "./assets/ArrangeTools-yx3pbU-3.js",
 "./assets/AssistantPanel-e7fQ8ilD.js",
 "./assets/BackupPlace-C2uPqxEw.js",
 "./assets/BallparkDialog-Cp5tbAIG.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DkqvL1CY.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-FQnK6qTV.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-K9IvC9bw.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-C6jzcA0s.js",
 "./assets/CabinetDrawing-DYSHD29I.js",
 "./assets/CabinetParts-Dk9zcQR7.js",
 "./assets/CadImport-Cgvw2NzX.js",
 "./assets/CarveDialog-BmOaQdRI.js",
 "./assets/CheatSheet-DbbGq16I.js",
 "./assets/CncPanel-CWC1UY0K.js",
 "./assets/CncQuoteDialog-Crp0h5vB.js",
 "./assets/CommandBox-DzfsiDzJ.js",
 "./assets/CommunityPanel-ClWs_rdj.js",
 "./assets/CutListView-oWgodJlj.js",
 "./assets/CutViewer-DKORH3OM.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-CrePCDh1.js",
 "./assets/DrawingSet-CGrGf4Gx.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-C-PyOyA3.js",
 "./assets/FeatureMenu-BmdLrvS6.js",
 "./assets/FitDialog-9Md7HSsp.js",
 "./assets/FixtureCard-BnjpgEYX.js",
 "./assets/FridgePanelDialog-CjC84kT4.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CKyBtbPl.js",
 "./assets/HoodPage-C5Bz19_I.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-Nqz8sSio.js",
 "./assets/InteriorEditor-CtZBv9Ao.js",
 "./assets/JobDetailsBox-DuJ1UrPm.js",
 "./assets/LabelSheets-Cz-siyFv.js",
 "./assets/MachineSetup--dprnTjC.js",
 "./assets/MatchOverlay-CHnf1pjc.js",
 "./assets/MaterialSwap-CSbBDb6E.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-UmvIEXJv.js",
 "./assets/Model3D-AkZ5yyBM.js",
 "./assets/MoneyViews-BJ2u8Gqy.js",
 "./assets/NotComplete-BiMgpSjj.js",
 "./assets/OrdersView-Bz7ZZ2ef.js",
 "./assets/PartPicture-qqTitT4a.js",
 "./assets/PatternDialog-D5CiB8wC.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CfXA0_ZL.js",
 "./assets/PurchasePanel-B-ZHyt1f.js",
 "./assets/QuoteDialog-BUA2wlMC.js",
 "./assets/ReportDialog-Bn4oFHut.js",
 "./assets/RevisionsPanel-CDeI1LzB.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-OHNv_Dlg.js",
 "./assets/RoomPanel-CVkKSj61.js",
 "./assets/RoomPlan-DvGF7IfC.js",
 "./assets/RunSheets-C4YvvnQv.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Do_TTMGu.js",
 "./assets/SetUpCnc-B8oFXJeQ.js",
 "./assets/ShapeCard-CrvTfweX.js",
 "./assets/ShapeMark-BZsiDFZj.js",
 "./assets/ShopDrawingsDialog-Bz-ccc12.js",
 "./assets/ShopFloor-C7GFp48E.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-BumuhyVp.js",
 "./assets/SignOffDialog-BHbKGy8l.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DRTD8Azr.js",
 "./assets/TallDoorsDialog-4Ek2atK-.js",
 "./assets/WallEditor-C6qeB9dl.js",
 "./assets/WallElevation-Czxeke2G.js",
 "./assets/WeekView-DPsVcfpi.js",
 "./assets/WhatYouMake-BlfkRchE.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-4i2yEdFg.js",
 "./assets/backupRun-Vu2Lzz7z.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-D0h9wbbC.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BbZUENkW.js",
 "./assets/change-order-BOHw9-xh.js",
 "./assets/changelog-Bp-HU36m.js",
 "./assets/cnc-Bi4cYra8.js",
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
 "./assets/drawnStockNow-DMw5yh8-.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-jFIoVI2Q.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-mLfGd8nv.js",
 "./assets/index-BQ4qYl5I.js",
 "./assets/index-BUVYIHRJ.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-CE96yDOB.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BkLeKg_6.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-BT05GNq6.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DxpCskXd.js",
 "./assets/outlinesOut-OKVhCQdi.js",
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
 "./assets/plugins-BCZDXmRK.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-26rd5UaL.js",
 "./assets/price-book-BpDgFpFv.js",
 "./assets/priceBookStore-CgpuH3Fb.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-B7-uZ1CR.js",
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
 "./assets/shopViews-CaJhuzo1.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-FrSv8eCN.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-k6sjYHrY.js",
 "./assets/syncRun-zoSSLQDy.js",
 "./assets/syncStatus-AHb9v_VC.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-m4Gp37HL.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-SiSEpoVL.js",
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
