// CabinetCAD 0.7.340: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.340-eba413f0";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-V32MlJ1k.js",
 "./assets/AccessoryPicker-e1UZyYvn.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DUzuf7az.js",
 "./assets/ArrangeTools-AUkBWOZv.js",
 "./assets/AssistantPanel-C7ghlhFn.js",
 "./assets/BackupPlace-C1KCCm2c.js",
 "./assets/BallparkDialog-D21y5uIN.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DWQQXS7R.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DFc0QYhh.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-DrBfxClW.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DQ47lHPK.js",
 "./assets/CabinetDrawing-D4fB0qQv.js",
 "./assets/CabinetParts-DS2tf4CW.js",
 "./assets/CadImport-B9Koo4KD.js",
 "./assets/CarveDialog-CsLXSGUH.js",
 "./assets/CheatSheet-CDPozk_9.js",
 "./assets/CncPanel-C-SIV4Yo.js",
 "./assets/CncQuoteDialog-DCpQAS_S.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-D06DQVPb.js",
 "./assets/CommandBox-6bOn0Je2.js",
 "./assets/CommunityPanel-CzoMebM_.js",
 "./assets/CutListView-BR4dhAby.js",
 "./assets/CutViewer-Cnzpz0cb.js",
 "./assets/DrawerBoxPage-Bt0qgY0H.js",
 "./assets/DrawingSet-COvsp-kE.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DuJLykCn.js",
 "./assets/FeatureMenu-DxgQpYZf.js",
 "./assets/FitDialog-B9EeQlgV.js",
 "./assets/FixtureCard-DFHZ-zC5.js",
 "./assets/FridgePanelDialog-sfC-gyW7.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DnEwyivI.js",
 "./assets/HoodPage-DZjG4XNe.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-CKB4XPu6.js",
 "./assets/InstallPacket-BDjW8EzR.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-GD0QvqK_.js",
 "./assets/IslandBack-O_Dnvr0S.js",
 "./assets/JobDetailsBox-D5bBrKRx.js",
 "./assets/LabelSheets-B_C0FTch.js",
 "./assets/MachineSetup-DrtK2I-G.js",
 "./assets/MatchOverlay-Sv1lLXwg.js",
 "./assets/MaterialSwap-CyJRnt5Z.js",
 "./assets/MeasureRoom-DkNclaHu.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-XdnZshD9.js",
 "./assets/MoneyViews-BkYNIr9Y.js",
 "./assets/NotComplete-Buc-AKkQ.js",
 "./assets/OrdersView-DMrdIli3.js",
 "./assets/PartPicture-D3LGLrUn.js",
 "./assets/PatternDialog-Dtu4sHri.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-GWFdg3Gj.js",
 "./assets/PurchasePanel-B9-trQwa.js",
 "./assets/QuoteDialog-QfZE4IOW.js",
 "./assets/ReportDialog-D3avVnT8.js",
 "./assets/RevisionsPanel-C4DHytwA.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DNJaZ3fe.js",
 "./assets/RoomPanel-SNMMnG6D.js",
 "./assets/RoomPlan-UEI4PTcZ.js",
 "./assets/RunSheets-J2-cuebt.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-KfMx5Q6y.js",
 "./assets/SetUpCnc-BSXOsjcM.js",
 "./assets/ShapeCard-BJtWxB1n.js",
 "./assets/ShapeMark-OKxFoJ_8.js",
 "./assets/ShopDrawingsDialog-DG9iOSwJ.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-C8MvKwnr.js",
 "./assets/ShortcutSheet-w02UQNeS.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-D6c_TBo6.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-xfUSebGC.js",
 "./assets/TallDoorsDialog-lhF8_8yR.js",
 "./assets/WallEditor-D9uCcoGr.js",
 "./assets/WallElevation-BOcR87YG.js",
 "./assets/WeekView-B5DiqBlJ.js",
 "./assets/WhatYouMake-gPgHDspq.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-B9BaHorD.js",
 "./assets/assistant-DsT3r_UD.js",
 "./assets/backupRun-YpeBs4q-.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-BYn8ylGx.js",
 "./assets/bought-cabinets-C-U3gqK-.js",
 "./assets/brep-DKtxm2ON.js",
 "./assets/build-sheet-BOTLfTYa.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CQhSfBDh.js",
 "./assets/change-order-AlAwqBxb.js",
 "./assets/changelog-BA3QIar9.js",
 "./assets/cnc-BQJ8VBXx.js",
 "./assets/commands-BKQSBTpp.js",
 "./assets/commands-WpcDmvy-.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CACzDPau.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BJzUF--y.js",
 "./assets/drawer-box-NIy_ZzNK.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-CP32GijT.js",
 "./assets/engine-CsXhHRzW.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-xz1TbYzC.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-gmfB2S_a.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DC1eFSFm.js",
 "./assets/hood-builder-C8qK1aAV.js",
 "./assets/hoodParts-CIaifRtR.js",
 "./assets/host-DP2pQu9g.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-Bks6NcG6.js",
 "./assets/interior-C88ju3Tk.js",
 "./assets/island-back-BJVJFmm9.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BRS50f7r.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CuBXGezz.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmDxm5pr.js",
 "./assets/model-DBWG33kV.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-B7uKRe7R.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/on-cnc-BXsnGozg.js",
 "./assets/outlinesOut-BqLkcjWX.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-Bhxt7sAb.js",
 "./assets/photos-BbyE-hr2.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-DbfadBTX.js",
 "./assets/plugin-bgskbKi_.js",
 "./assets/plugins-xQ4akyCw.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-RyjPPE2F.js",
 "./assets/price-book-Tv--lHPJ.js",
 "./assets/priceBookStore-_NIbiTrv.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-BRRWpw6R.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BMGyu_ZI.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-RoBwW8fs.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-CYsNFlzH.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-DRxkS8gU.js",
 "./assets/sheets-FAKA9Zmr.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-TVW-gTDW.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DRUINQc6.js",
 "./assets/sketchExport-DZP61Z-z.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DOR84IiZ.js",
 "./assets/syncRun-cGbXkOjS.js",
 "./assets/syncStatus-B6zNvQ-k.js",
 "./assets/template-Dq6J8xWg.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-CpAb0KrG.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-D9suQKtg.js",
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
