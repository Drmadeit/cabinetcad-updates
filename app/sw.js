// CabinetCAD 0.7.145: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.145-656c33fd";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BHmKcte4.js",
 "./assets/AccessoryPicker-BS0AQdvY.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-THhJ10rl.js",
 "./assets/ArrangeTools-M5kL_4P0.js",
 "./assets/AssistantPanel-DOhPNLIH.js",
 "./assets/BackupPlace-Bi8Tt8Cy.js",
 "./assets/BallparkDialog-CfGh4n2B.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-B_D0lFFV.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DqCNtFHm.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-b1M6NRxi.js",
 "./assets/BuiltInDialog-rMX4Xi7D.js",
 "./assets/CabinetDrawing-DAT1GB2U.js",
 "./assets/CabinetParts-BxjNaD3a.js",
 "./assets/CadImport-DeSRSO1_.js",
 "./assets/CarveDialog-Be3V68wO.js",
 "./assets/CheatSheet-BJI2Z6jS.js",
 "./assets/CncPanel-YAbUCnm4.js",
 "./assets/CncQuoteDialog-DT0o0wED.js",
 "./assets/CncZonePage-8gH4HWOO.css",
 "./assets/CncZonePage-BQnzQV2S.js",
 "./assets/CommandBox-DRoGL6vl.js",
 "./assets/CommunityPanel-DLCMiIx_.js",
 "./assets/CutListView-DK7IrmgN.js",
 "./assets/CutViewer-CnYrCkg1.js",
 "./assets/DrawerBoxPage-BANx_UHh.js",
 "./assets/DrawingSet-C-KrQQZG.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BqSc1NbV.js",
 "./assets/FeatureMenu-Cex6BE94.js",
 "./assets/FitDialog-D90Rpm9e.js",
 "./assets/FixtureCard-Dfgsntep.js",
 "./assets/FridgePanelDialog-D6USagcr.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-B_jc45XK.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-CuOabf45.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Bq6O-gx9.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-DMa5Z9KM.js",
 "./assets/JobDetailsBox-CmcuWFBR.js",
 "./assets/LabelSheets-Bt16R1n1.js",
 "./assets/MachineSetup-BI613r_f.js",
 "./assets/MatchOverlay-BKo72-id.js",
 "./assets/MaterialSwap-BMT42EbA.js",
 "./assets/MeasureRoom-DyVkQ9he.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-PTFcrBOa.js",
 "./assets/MoneyViews-DRwZ9JZD.js",
 "./assets/NotComplete-BB1GZ2GQ.js",
 "./assets/OrdersView-Bbhj2fCS.js",
 "./assets/PartPicture-CvnPCnFE.js",
 "./assets/PatternDialog-BR2h7t6z.js",
 "./assets/Photos-B3Weo6DX.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-BAqCzaUP.js",
 "./assets/QuoteDialog-DWGfyRrx.js",
 "./assets/ReportDialog-BtD2QQ-M.js",
 "./assets/RevisionsPanel-DyMvmZHd.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BRtIB7eh.js",
 "./assets/RoomPanel-DuyqFy_B.js",
 "./assets/RoomPlan-BnJMIGQn.js",
 "./assets/RunSheets-DLbKE0_a.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-D3DQxKCa.js",
 "./assets/SetUpCnc-CH-QKIou.js",
 "./assets/ShapeCard-Xde6rmcM.js",
 "./assets/ShapeMark-Dpdw1Zh4.js",
 "./assets/ShopDrawingsDialog-DKHnRon9.js",
 "./assets/ShopFloor-JCNOR1yh.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-BvT2Yc66.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-Cr7v9y2G.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BRo084kp.js",
 "./assets/TallDoorsDialog-Y3KgNvxF.js",
 "./assets/WallEditor-BAScX0Rx.js",
 "./assets/WallElevation-DBlnifu1.js",
 "./assets/WeekView-CE1rQ_-V.js",
 "./assets/WhatYouMake-Cxi930nT.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-D6V0gt5q.js",
 "./assets/backupRun-MKwImSHk.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-D0pIgrAi.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CCTIqhwJ.js",
 "./assets/change-order-BLQgauUK.js",
 "./assets/changelog-CBWeLOEw.js",
 "./assets/cnc-FozBjrCa.js",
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
 "./assets/drawnStockNow-C5l4fEQl.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-F_DhX-jy.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-BdwOxwCT.js",
 "./assets/index-BFqwNhDQ.js",
 "./assets/index-CLkXkH_m.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BSdYsA9c.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-B0y2d2Be.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-BUf6wwB8.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-D8H3db98.js",
 "./assets/outlinesOut-NDbrhu3w.js",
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
 "./assets/plugins-B5-fb2At.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-D5ox2VBW.js",
 "./assets/price-book-Cd_tU0uM.js",
 "./assets/priceBookStore-CTzmGpd_.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BtYDeG27.js",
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
 "./assets/shopViews-Blcuh7J4.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-BVf4hLDg.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Cqv_aOsg.js",
 "./assets/syncRun-CCFhdO1A.js",
 "./assets/syncStatus-DbVkkFi2.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-D2ek3NXE.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BdZuNclR.js",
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
