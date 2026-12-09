// CabinetCAD 0.7.110: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.110-80b23ee3";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-Ci-5fdeW.js",
 "./assets/AccessoryPicker-Dmv6JT50.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BriL5GM3.js",
 "./assets/ArrangeTools-dA3NRciH.js",
 "./assets/AssistantPanel-CHSvo0zU.js",
 "./assets/BackupPlace-BNNk1K9j.js",
 "./assets/BallparkDialog-DegUu-B7.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BVxlTpvU.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-B19U9gyj.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-CrJQro8g.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CTBOM84L.js",
 "./assets/CabinetDrawing-CLNd8AYl.js",
 "./assets/CabinetParts-Cn4rIk2J.js",
 "./assets/CadImport-rr9W3h0Q.js",
 "./assets/CarveDialog-mMYyE5Mt.js",
 "./assets/CheatSheet-w5gJ-fDq.js",
 "./assets/CncPanel-CbPO15MV.js",
 "./assets/CncQuoteDialog-Cvzr52g_.js",
 "./assets/CommandBox-Vhgm7JUY.js",
 "./assets/CommunityPanel-ByX6cqyv.js",
 "./assets/CutListView-5XStlYdy.js",
 "./assets/CutViewer-CiYonlyn.js",
 "./assets/DrawerBoxPage-BoCoWYRs.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-uq7aytoa.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Dtd3JfIz.js",
 "./assets/FeatureMenu-uEyBkJIw.js",
 "./assets/FitDialog-C1iG6HEd.js",
 "./assets/FixtureCard-Dpj9Oyis.js",
 "./assets/FridgePanelDialog-BkPakiaL.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CQcTJFVo.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DKHGlDN4.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-ClKA7mqx.js",
 "./assets/InteriorEditor-B8HorX1Q.js",
 "./assets/JobDetailsBox-COpYVa10.js",
 "./assets/LabelSheets-CyxEvTw4.js",
 "./assets/MachineSetup-CMUcV_Cy.js",
 "./assets/MatchOverlay-COgead8Y.js",
 "./assets/MaterialSwap-tjaMwLcq.js",
 "./assets/MeasureRoom-BECT71Nx.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DhmgSTqq.js",
 "./assets/MoneyViews-D3HeE2fh.js",
 "./assets/NotComplete-_KBC9Zom.js",
 "./assets/OrdersView-Vhm_mKjf.js",
 "./assets/PartPicture-DFGygKp8.js",
 "./assets/PatternDialog-Mbh5Nr0U.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CTheSDDn.js",
 "./assets/PurchasePanel-C-gimVDT.js",
 "./assets/QuoteDialog-BtHnMRyH.js",
 "./assets/ReportDialog-DeAduAV1.js",
 "./assets/RevisionsPanel-CjzpB2sf.js",
 "./assets/Room3D-3f1FZGud.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel--RAZQdXI.js",
 "./assets/RoomPlan-DSCZDqsH.js",
 "./assets/RunSheets-B6coktWk.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-ol7UyxkU.js",
 "./assets/SetUpCnc-DJJHjWl-.js",
 "./assets/ShapeCard-BHUASaD2.js",
 "./assets/ShapeMark-B7Z44nYc.js",
 "./assets/ShopDrawingsDialog-DFr7Yzqp.js",
 "./assets/ShopFloor-BmPxo47q.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-BnOy5suP.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DdtNlvnG.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BXYafUBE.js",
 "./assets/TallDoorsDialog-DqP7dy6u.js",
 "./assets/WallEditor-lcyoBLx4.js",
 "./assets/WallElevation-DrFRRZz_.js",
 "./assets/WeekView-CfeRyR5a.js",
 "./assets/WhatYouMake-tI1A_d0-.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BABWJtOY.js",
 "./assets/backupRun-JhNZrY6v.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-DOoQ5c1Q.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-ct516GlR.js",
 "./assets/change-order-BjzhBCkg.js",
 "./assets/changelog-p7-KecsD.js",
 "./assets/cnc-CrYzv9AN.js",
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
 "./assets/drawnStockNow-BfzNug2J.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-kb4XBNEW.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-CacLiN0c.js",
 "./assets/index-BUVYIHRJ.css",
 "./assets/index-DUOOjSCL.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-CE96yDOB.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-PPGJRwzv.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-CMcrpS-v.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-C8NY271z.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-Dt9TvzyU.js",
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
 "./assets/plugins-CAMtkkhs.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Cwe3JXIO.js",
 "./assets/price-book-Bfnff_B4.js",
 "./assets/priceBookStore-ysf7fGe-.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BKhIN9kl.js",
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
 "./assets/shopViews-Dh2GGCA9.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-DcQDUH08.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CFdvo7qb.js",
 "./assets/syncRun-cZ08tU6l.js",
 "./assets/syncStatus-DB7uc4MR.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-cPjrpVQA.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BDZF0fjU.js",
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
