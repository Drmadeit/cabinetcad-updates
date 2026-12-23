// CabinetCAD 0.7.356: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.356-ac0f2100";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-evbGr6gt.js",
 "./assets/AccessoryPicker-D0vmeE0p.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BV94LylR.js",
 "./assets/ArrangeTools-CBn0hfLV.js",
 "./assets/AssistantPanel-DimtXv8H.js",
 "./assets/BackupPlace-CoHS-nnf.js",
 "./assets/BallparkDialog-WZ0S7AGK.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DTFrCVHN.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CtRhZVK6.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-DPddwtPy.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-Dx2Zb_4S.js",
 "./assets/CabinetDrawing-D9dYTqfS.js",
 "./assets/CabinetParts-DUs6ear6.js",
 "./assets/CadImport-zAxf9V_1.js",
 "./assets/CarveDialog-DiCy-SAZ.js",
 "./assets/CheatSheet-CAr5kquL.js",
 "./assets/CncPanel-uprKrp0I.js",
 "./assets/CncQuoteDialog-CUzk3iK-.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-CEPIt_go.js",
 "./assets/CommandBox-FxdpjI_9.js",
 "./assets/CommunityPanel-BSzqTBr0.js",
 "./assets/CutListView-BRcqDFJC.js",
 "./assets/CutViewer-Bq3iLtah.js",
 "./assets/DrawerBoxPage-Fc5VR5IU.js",
 "./assets/DrawingSet-BSHrr8Fr.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CBvzdtiD.js",
 "./assets/FeatureMenu-D9SRnc4r.js",
 "./assets/FitDialog-DS67Km13.js",
 "./assets/FixtureCard-DdHlhRZf.js",
 "./assets/FridgePanelDialog-pg8HxCNt.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-C9qOwDk-.js",
 "./assets/HoodPage-D_i7ThNi.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-LuD-Angb.js",
 "./assets/InstallPacket-B3jHUrdh.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-CAr40k-J.js",
 "./assets/IslandBack-DcMBle7G.js",
 "./assets/JobDetailsBox-BaWq-EdO.js",
 "./assets/LabelSheets-BimSP3Cj.js",
 "./assets/MachineSetup-BLCKqi0V.js",
 "./assets/MatchOverlay-DzZXNqa3.js",
 "./assets/MaterialSwap-DQxjvq6P.js",
 "./assets/MeasureRoom-ByvDRP-H.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-_XfweTlC.js",
 "./assets/MoneyViews-Fcb-k8nX.js",
 "./assets/NotComplete-CTlSbE1k.js",
 "./assets/OrdersView-fYIllfHa.js",
 "./assets/PartPicture-B6_PXvm_.js",
 "./assets/PatternDialog-Bal9-8l9.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DHGA2qxl.js",
 "./assets/PurchasePanel-_4zRcr4v.js",
 "./assets/QuoteDialog-Borf--WI.js",
 "./assets/ReportDialog-Mh1Qk44p.js",
 "./assets/RevisionsPanel-4R-Qz0gz.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-D9wXxcFQ.js",
 "./assets/RoomPanel-DaCr3Xb4.js",
 "./assets/RoomPlan-CC0CdRiK.js",
 "./assets/RunSheets-BuOsFhLv.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DnnTF9rb.js",
 "./assets/SetUpCnc-QzAfN3df.js",
 "./assets/ShapeCard-DGbRi-_0.js",
 "./assets/ShapeMark-hQM_F0BG.js",
 "./assets/ShopDrawingsDialog-DLpAldVZ.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-DBi27aVy.js",
 "./assets/ShortcutSheet-DkIY2r7r.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-WTqG57i8.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BGHKsjm8.js",
 "./assets/TallDoorsDialog-DCH7TCr6.js",
 "./assets/WallEditor-OFi7EBB2.js",
 "./assets/WallElevation-DdW4Z7zr.js",
 "./assets/WeekView-hbI5YDDH.js",
 "./assets/WhatYouMake-DjhgRgGt.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-VZV_3y2f.js",
 "./assets/assistant-rufQwmTc.js",
 "./assets/backupRun-BH75xbjP.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-DBlPjPtD.js",
 "./assets/bought-cabinets-DJiGqWM2.js",
 "./assets/brep-Da73yCqr.js",
 "./assets/build-sheet-C-T5jmux.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BmQzuFcf.js",
 "./assets/change-order-BdTUt0R0.js",
 "./assets/changelog-DCYMqtp8.js",
 "./assets/cnc-DUd2HK_e.js",
 "./assets/commands-B5Fpqqvh.js",
 "./assets/commands-CBXeKrJ5.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CACzDPau.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DEZpPXka.js",
 "./assets/drawer-box-NIy_ZzNK.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-BkS0HnPW.js",
 "./assets/engine-CmC_RwQJ.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-DM3YuRPv.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BeB_2N3v.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DwWyvnae.js",
 "./assets/hood-builder-Coh-R8hi.js",
 "./assets/hoodParts-B72JDb6I.js",
 "./assets/host-DRAJJolE.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-BYJOYJcI.js",
 "./assets/interior-Dn9H1Y34.js",
 "./assets/island-back-e7raWlWS.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-6aAZyZL0.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BDOYQLOD.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-CrfGLboL.js",
 "./assets/model-CK2ZvaKZ.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-BZWIxDGX.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/on-cnc-BS28GTPB.js",
 "./assets/outlinesOut-CxclJ_Fn.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-DZopIVNk.js",
 "./assets/photos-BYIG1mmn.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-Bkokt1_6.js",
 "./assets/plugin-DpL_LTTN.js",
 "./assets/plugins-DeVsb75D.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DrKIMQKc.js",
 "./assets/price-book-Bc_XdQJB.js",
 "./assets/priceBookStore-DDQAPkxS.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-oEvlcRdO.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BRh3KM-c.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BzEh8h3D.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-DhGWPMT5.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-uMjjjxQP.js",
 "./assets/sheets-CTtdaRRi.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DxDILyww.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-sv0ZDR6J.js",
 "./assets/sketchExport-BdMM5hqy.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DqLN8mHw.js",
 "./assets/syncRun-BHUKUlA7.js",
 "./assets/syncStatus-sHQMZ-m8.js",
 "./assets/template-DCM8PDR0.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-c0m-GWYl.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BQ74xDbr.js",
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
