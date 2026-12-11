// CabinetCAD 0.7.133: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.133-08d450b9";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DH64sIOw.js",
 "./assets/AccessoryPicker-eq5AI5fJ.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-O_JkDYZS.js",
 "./assets/ArrangeTools-BGUPJ0tt.js",
 "./assets/AssistantPanel-BR7sWHDt.js",
 "./assets/BackupPlace-Dh_vqO0s.js",
 "./assets/BallparkDialog-Dr3siLPJ.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BXbzEe55.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-rhqk_ER3.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-BmXlos0z.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-f0-WIMRc.js",
 "./assets/CabinetDrawing-6BMljpDt.js",
 "./assets/CabinetParts-pfL6xWbr.js",
 "./assets/CadImport-C5sGPhn-.js",
 "./assets/CarveDialog-CEDIm8CL.js",
 "./assets/CheatSheet-B52fJTj0.js",
 "./assets/CncPanel-sHvxvRlh.js",
 "./assets/CncQuoteDialog-C-C15_Fc.js",
 "./assets/CommandBox-DGPkI_Uy.js",
 "./assets/CommunityPanel-DaCKAR1S.js",
 "./assets/CutListView-C22tf0gx.js",
 "./assets/CutViewer-Dx1gtdMd.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-DcfwHjP6.js",
 "./assets/DrawingSet-CvzkRldQ.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-GJ6ubBTL.js",
 "./assets/FeatureMenu-BCo6MhhM.js",
 "./assets/FitDialog-DfQOoLLR.js",
 "./assets/FixtureCard-CRrBK337.js",
 "./assets/FridgePanelDialog-BgpHwwPa.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-WTvP_zAv.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-Mrx-zOOh.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-CS7QV9Jb.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-BFIgn_9X.js",
 "./assets/JobDetailsBox-Ag2KWcxI.js",
 "./assets/LabelSheets-DgzXXEEA.js",
 "./assets/MachineSetup-ssgTWAZp.js",
 "./assets/MatchOverlay-ouDe8fO9.js",
 "./assets/MaterialSwap-Dmp2ajvV.js",
 "./assets/MeasureRoom-K1rn9u-j.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-Cpv9HRIf.js",
 "./assets/MoneyViews-NnC31JZw.js",
 "./assets/NotComplete-DmgFIeQJ.js",
 "./assets/OrdersView-CEUzCFuQ.js",
 "./assets/PartPicture-CHGnX3ph.js",
 "./assets/PatternDialog-CdeMYWP5.js",
 "./assets/Photos-4VGGAI2S.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-DmuaYeeI.js",
 "./assets/QuoteDialog-C3s_pdzL.js",
 "./assets/ReportDialog-DoRLYLff.js",
 "./assets/RevisionsPanel-DdASQqrd.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DhjlnJqL.js",
 "./assets/RoomPanel-SbG2c16I.js",
 "./assets/RoomPlan-BpXirGij.js",
 "./assets/RunSheets-C08I0Sdb.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DqGgXpzu.js",
 "./assets/SetUpCnc-D0-7bP-V.js",
 "./assets/ShapeCard-OaOIKjrZ.js",
 "./assets/ShapeMark-hJfLp9MR.js",
 "./assets/ShopDrawingsDialog-DD4pP1p5.js",
 "./assets/ShopFloor-Br1leYDG.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-nEaDOTfh.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DZXQrZNp.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-C2QY6ifm.js",
 "./assets/TallDoorsDialog-ih86NGUO.js",
 "./assets/WallEditor-C63d36Rp.js",
 "./assets/WallElevation-W0c2eqcB.js",
 "./assets/WeekView-DLczzUk4.js",
 "./assets/WhatYouMake-ie8wwVpc.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-Bvh5grW_.js",
 "./assets/backupRun-BqAUe0F3.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-FoRRTTBX.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CfC8Sbjz.js",
 "./assets/change-order-G4HLe_Pr.js",
 "./assets/changelog-DFD7zgUM.js",
 "./assets/cnc-CTB1hs5G.js",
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
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-CqRm1I4l.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BShp7Uy-.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-D43BOGak.js",
 "./assets/index-BOUpS3Zu.js",
 "./assets/index-BnYf91Ss.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BSdYsA9c.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-LzCwKJAr.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-Dki4mCPR.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DiWAOyn2.js",
 "./assets/outlinesOut-B2Pct-tj.js",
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
 "./assets/plugins-PoxqnV0r.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DkmBXJzg.js",
 "./assets/price-book-B70swnRP.js",
 "./assets/priceBookStore-CniQIWTz.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Dd9B1GH2.js",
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
 "./assets/shopViews-BRksdWrd.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-DedV5vIL.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DYu1vOhH.js",
 "./assets/syncRun-DmEhw7ul.js",
 "./assets/syncStatus-D-SP-O-l.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-C4otT9q2.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CWRJqrN5.js",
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
