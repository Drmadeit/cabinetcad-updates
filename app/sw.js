// CabinetCAD 0.7.41: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.41-31c8fdb4";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-D_p7jFCB.js",
 "./assets/AccessoryPicker-Cqsj39Xf.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BFq7dFko.js",
 "./assets/ArrangeTools-DRubEP_1.js",
 "./assets/AssistantPanel-9XBx8QD9.js",
 "./assets/BackupPlace-BWLF2haY.js",
 "./assets/BallparkDialog-CnK1kawU.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DVHAfBKO.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DX2KVj7i.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-Dm0ioOeb.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CKKMJu8C.js",
 "./assets/CabinetDrawing-CDoKdV9n.js",
 "./assets/CabinetParts-YRgT12r8.js",
 "./assets/CadImport-ZDNJ8mcY.js",
 "./assets/CarveDialog-BoyZTuVI.js",
 "./assets/CheatSheet-2OE-5ymI.js",
 "./assets/CncPanel-DNJx3nPg.js",
 "./assets/CncQuoteDialog-B-S1y8k_.js",
 "./assets/CommandBox-QLoENgEl.js",
 "./assets/CommunityPanel-D2W06TUN.js",
 "./assets/CutListView-BY9P8EmT.js",
 "./assets/CutViewer-CdNoV5aJ.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-QuAMz1_z.js",
 "./assets/DrawingSet-C-2Y05gR.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CyRpFVGy.js",
 "./assets/FeatureMenu-UGP3JDGS.js",
 "./assets/FitDialog-CeAuPae9.js",
 "./assets/FixtureCard-BUdVuZie.js",
 "./assets/FridgePanelDialog-IeWzk3Oh.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-D8EOeeUb.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-IeD9kEh2.js",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-BQypyJ77.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-MW1ZPZwb.js",
 "./assets/JobDetailsBox-CwHvQuyi.js",
 "./assets/LabelSheets-CepY6v80.js",
 "./assets/MachineSetup-DJ0oLbyd.js",
 "./assets/MatchOverlay-Cx7-7NMn.js",
 "./assets/MaterialSwap-BZQ4Sez_.js",
 "./assets/MeasureRoom-CZqmcHFH.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-CBZz4O7X.js",
 "./assets/MoneyViews-BfQVMIYu.js",
 "./assets/NotComplete-CuZYbfkD.js",
 "./assets/OrdersView-CN4gBi8l.js",
 "./assets/PartPicture-BXkqQvSN.js",
 "./assets/PatternDialog-CGDQDlKO.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Cj_82cR2.js",
 "./assets/PurchasePanel-DBGkvS3B.js",
 "./assets/QuoteDialog-BjQV39uE.js",
 "./assets/ReportDialog-CTG_01dN.js",
 "./assets/RevisionsPanel-D-nenSgo.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-nVvJwF-V.js",
 "./assets/RoomPanel-DXTJooF5.js",
 "./assets/RoomPlan-LSXFewV2.js",
 "./assets/RunSheets-CZRuINkp.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Dahr10tQ.js",
 "./assets/SetUpCnc-BJp5atph.js",
 "./assets/ShapeCard-F42wZqMU.js",
 "./assets/ShapeMark-Cdax0z3B.js",
 "./assets/ShopDrawingsDialog-CS3xwaUM.js",
 "./assets/ShopFloor-BBOgFvc5.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-BnDTyZq3.js",
 "./assets/SignOffDialog-BQUKxklY.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-D9Q6To1-.js",
 "./assets/TallDoorsDialog-0Q0FQ2LA.js",
 "./assets/WallEditor-C40BCOek.js",
 "./assets/WallElevation-Dh70_FoX.js",
 "./assets/WeekView-9WWrZkuK.js",
 "./assets/WhatYouMake-C8s800_a.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-Ba9ddN7Y.js",
 "./assets/backupRun-BoxrYQVZ.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-y8BfiJ6v.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-CIWc1EtF.js",
 "./assets/change-order-DtNQHx31.js",
 "./assets/changelog-CVj28ObP.js",
 "./assets/cnc-B3xhqPq6.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/commands-D6c57faM.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-CTQPEOgU.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DW5msqnH.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-BhGEt7n-.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-JUM06te-.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-PfAgFe9D.js",
 "./assets/index-D_ObakT-.css",
 "./assets/index-rTRZGbn_.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-C5TUKs-F.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-BxAjEz-1.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DYt3v_uj.js",
 "./assets/outlinesOut-DFn5RXlJ.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-L6o-Dyq1.js",
 "./assets/pattern-C9Gj9oNG.js",
 "./assets/photos-D3iryZzw.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-f6EG5ztt.js",
 "./assets/plugins-CMMWkE_V.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-VnoMw_Ut.js",
 "./assets/price-book-D4wruq99.js",
 "./assets/priceBookStore-GmdfqTr5.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-8xegEQN0.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-ld4X1VXE.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-nVOLrXlf.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-BgwIN_m5.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DHtFpJ-b.js",
 "./assets/syncRun-DfN2mdAG.js",
 "./assets/syncStatus-DO-6rTRE.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-D-IfLzPW.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-c2rrjdLD.js",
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
