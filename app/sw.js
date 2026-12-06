// CabinetCAD 0.7.54: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.54-6870343a";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CIzhL7ap.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccessoryPicker-vEgKe-y7.js",
 "./assets/AccountPlace-tFtSpecq.js",
 "./assets/ArrangeTools-BTB4eMrX.js",
 "./assets/AssistantPanel-ukpfR-zj.js",
 "./assets/BackupPlace-6Z_X1hBR.js",
 "./assets/BallparkDialog-DY40H48Q.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-B9_0Zuux.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-TaH5nf1g.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-TJ9D3mOF.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-D-9Qsy4g.js",
 "./assets/CabinetDrawing-DPiJtOe5.js",
 "./assets/CabinetParts-BUL84UXx.js",
 "./assets/CadImport-DfRyc1Qh.js",
 "./assets/CarveDialog-CaVjRblH.js",
 "./assets/CheatSheet-DNWG8A2J.js",
 "./assets/CncPanel-CswW1xCH.js",
 "./assets/CncQuoteDialog-iQ-es4SQ.js",
 "./assets/CommandBox-Bo43o17X.js",
 "./assets/CommunityPanel-9-6CgHtb.js",
 "./assets/CutListView-f-sx9qF-.js",
 "./assets/CutViewer-KTMMekZV.js",
 "./assets/DrawerBoxPage-BE5EPG-L.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-NHptubb8.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-1W_FnuAy.js",
 "./assets/FeatureMenu-DRXBmgO-.js",
 "./assets/FitDialog-WoHGE43K.js",
 "./assets/FixtureCard-B0Tbfkv8.js",
 "./assets/FridgePanelDialog-DMwzcGHt.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-BkKuQ8Xp.js",
 "./assets/HoodPage-B4v3XhJL.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-KAf5Tf7e.js",
 "./assets/InteriorEditor-zoBJchs6.js",
 "./assets/JobDetailsBox-CPovtc8J.js",
 "./assets/LabelSheets-D5nw0e1H.js",
 "./assets/MachineSetup-C8J1fOle.js",
 "./assets/MatchOverlay-Lv64EpFX.js",
 "./assets/MaterialSwap-BC_Nxgt2.js",
 "./assets/MeasureRoom-CUiyqu9N.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BxWWk5Sj.js",
 "./assets/MoneyViews-DhsvL-WB.js",
 "./assets/NotComplete-tlqGv6_z.js",
 "./assets/OrdersView-Bz-v6RE6.js",
 "./assets/PartPicture-ClBzHsVl.js",
 "./assets/PatternDialog-wFuIWLmo.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CTklr3iB.js",
 "./assets/PurchasePanel-SrUa_5xg.js",
 "./assets/QuoteDialog-DI6tEsiX.js",
 "./assets/ReportDialog-D0MJekZS.js",
 "./assets/RevisionsPanel-DwWybHbb.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DElWcJpe.js",
 "./assets/RoomPanel-BD8zSuzE.js",
 "./assets/RoomPlan-sjSzgU8R.js",
 "./assets/RunSheets-Bgyc09CR.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Buy4fuWx.js",
 "./assets/SetUpCnc-B1Qdug7G.js",
 "./assets/ShapeCard-BA0snirF.js",
 "./assets/ShapeMark-BGgxVLj-.js",
 "./assets/ShopDrawingsDialog-D3WCMB6Y.js",
 "./assets/ShopFloor-BGsZ-4j-.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-B9z88oUj.js",
 "./assets/SignOffDialog-BW-rT8zp.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-B-VjUbo5.js",
 "./assets/TallDoorsDialog-Bn5Xjs38.js",
 "./assets/WallEditor-DtV8z-mN.js",
 "./assets/WallElevation-BafoQ12p.js",
 "./assets/WeekView-CNbzLMNA.js",
 "./assets/WhatYouMake-BJY7gORo.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BSmuoJ36.js",
 "./assets/backupRun-CwK5gN4n.js",
 "./assets/bad-spots-DR0vK-RK.js",
 "./assets/brep-UYQHlZNb.js",
 "./assets/build-sheet-Bc63LTZP.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-Dcki9bND.js",
 "./assets/change-order-CYGNyGaY.js",
 "./assets/changelog-j7SHdwgo.js",
 "./assets/cnc-BWdttb5g.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/commands-DKPZI0y5.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-Brxx7lgl.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DW5msqnH.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-BEuKmGXC.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CwHiipUc.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-DpA-PJej.js",
 "./assets/index-B5skjSF7.js",
 "./assets/index-Dn_W5D1P.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DbydGRT2.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-_JJK8V8m.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-D9mo2opi.js",
 "./assets/outlinesOut-wYANVP4O.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-BFdgc4Dn.js",
 "./assets/pattern-DIpbPPOC.js",
 "./assets/photos-D3iryZzw.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-f6EG5ztt.js",
 "./assets/plugins-D0B-FMLh.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-B0QYe1Rc.js",
 "./assets/price-book-92THXJE4.js",
 "./assets/priceBookStore-BD7d-eGN.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DDnECqrC.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-DH4ZiIWr.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-D3VZx8Ql.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-R8HvFrnI.js",
 "./assets/sketchExport-BGeHSVph.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CmFuUMn5.js",
 "./assets/syncRun-DHwcBfKH.js",
 "./assets/syncStatus-Dk0P6-51.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BU_O2Ogd.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BMi8jkKe.js",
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
