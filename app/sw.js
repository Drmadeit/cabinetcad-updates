// CabinetCAD 0.7.351: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.351-03902e54";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-Dpz3JsSX.js",
 "./assets/AccessoryPicker-CLfe5KXJ.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CPseDe43.js",
 "./assets/ArrangeTools-BkiVZLfh.js",
 "./assets/AssistantPanel-DiuuUm0-.js",
 "./assets/BackupPlace-ChWxHUiz.js",
 "./assets/BallparkDialog-B2C1eRle.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Vc54a8Tc.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-kI4zlD-w.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-DHzCqDRk.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DGGjM7Re.js",
 "./assets/CabinetDrawing-CCVj8fgL.js",
 "./assets/CabinetParts-CP61i-qM.js",
 "./assets/CadImport-DezTLD2G.js",
 "./assets/CarveDialog-DZw21vRt.js",
 "./assets/CheatSheet-BaCey9l_.js",
 "./assets/CncPanel-CNy2jR-Q.js",
 "./assets/CncQuoteDialog-Cl9-p-fi.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-Cs467q84.js",
 "./assets/CommandBox-Dx2SYOfj.js",
 "./assets/CommunityPanel-CKE1kGZk.js",
 "./assets/CutListView-DLM7nkHV.js",
 "./assets/CutViewer-CNQ4hcYN.js",
 "./assets/DrawerBoxPage-CnY7ybvj.js",
 "./assets/DrawingSet-C-5dFgAa.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BmOGm9RP.js",
 "./assets/FeatureMenu-DQ62ww25.js",
 "./assets/FitDialog-LiyJ0D9b.js",
 "./assets/FixtureCard-VJKlQTYt.js",
 "./assets/FridgePanelDialog-CXY_nvaY.js",
 "./assets/HardwarePicker-2Ij3HW0y.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodPage-Z_spLbU7.js",
 "./assets/HoodShapes-LuD-Angb.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DyYEowtH.js",
 "./assets/InteriorEditor-D-9cpBxi.js",
 "./assets/IslandBack-DDjL6IRf.js",
 "./assets/JobDetailsBox-BxV08H3i.js",
 "./assets/LabelSheets-CPSVU2yW.js",
 "./assets/MachineSetup-CPoB0MB4.js",
 "./assets/MatchOverlay-BhTRB4Na.js",
 "./assets/MaterialSwap-DPY4Blya.js",
 "./assets/MeasureRoom-CcEcEs40.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-Cu1yoTJD.js",
 "./assets/MoneyViews-bWA-NEbf.js",
 "./assets/NotComplete-B074aoYx.js",
 "./assets/OrdersView-BFQQdjtm.js",
 "./assets/PartPicture-DZb4fvrA.js",
 "./assets/PatternDialog-DKeJQzxb.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-OUKkCcWc.js",
 "./assets/PurchasePanel-Dyhwwilh.js",
 "./assets/QuoteDialog-Buwxx_pD.js",
 "./assets/ReportDialog-BtVBx1ns.js",
 "./assets/RevisionsPanel-B-8197Cg.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CBiFTnDp.js",
 "./assets/RoomPanel-C4gRMmSl.js",
 "./assets/RoomPlan-B74FHZZm.js",
 "./assets/RunSheets-BxLiwmBU.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Cq9iDFxX.js",
 "./assets/SetUpCnc-b2ZayK2v.js",
 "./assets/ShapeCard-g1YejzjZ.js",
 "./assets/ShapeMark-VJS7XlMJ.js",
 "./assets/ShopDrawingsDialog-C70ft4PS.js",
 "./assets/ShopFloor-B2N7LPs8.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShortcutSheet-COwRjMz1.js",
 "./assets/SignOffDialog-C-_4YGfr.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-jYZ8PpRo.js",
 "./assets/TallDoorsDialog-BPjniNd-.js",
 "./assets/WallEditor-DIw5HpYW.js",
 "./assets/WallElevation-DOAfcQp2.js",
 "./assets/WeekView-_eyrkCCu.js",
 "./assets/WhatYouMake-0XiFltEI.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-BJeKXAxP.js",
 "./assets/assistant-9f-v6I40.js",
 "./assets/backupRun-DPwv8aC0.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-DpWA4_ph.js",
 "./assets/bought-cabinets-DJiGqWM2.js",
 "./assets/brep-Da73yCqr.js",
 "./assets/build-sheet-C-T5jmux.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DoFMhCSp.js",
 "./assets/change-order-k_zCtBSu.js",
 "./assets/changelog-C5WD--o1.js",
 "./assets/cnc-DiKD4MM_.js",
 "./assets/commands-CBXeKrJ5.js",
 "./assets/commands-Tk3CfJYe.js",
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
 "./assets/drawnStockNow-DtpbBORp.js",
 "./assets/engine-CmC_RwQJ.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-DMuD77sl.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BeB_2N3v.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-D0lXEcO2.js",
 "./assets/hood-builder-Coh-R8hi.js",
 "./assets/hoodParts-Dt_Hm5q6.js",
 "./assets/host-CcDX_yuo.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-eodPjkpS.js",
 "./assets/interior-Dn9H1Y34.js",
 "./assets/island-back-wK_oHgAq.js",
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
 "./assets/node.browser-B63X5822.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/on-cnc-BS28GTPB.js",
 "./assets/outlinesOut-BSlUAl7v.js",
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
 "./assets/plugin-PtE_65MD.js",
 "./assets/plugins-BC0AFr0E.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-C7XmFQq7.js",
 "./assets/price-book-CYQkmMAh.js",
 "./assets/priceBookStore-BwahEIa0.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-Mali2ttE.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DQ4MAzzR.js",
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
 "./assets/sheets-doYXL7oc.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DxDILyww.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-sv0ZDR6J.js",
 "./assets/sketchExport-CGk2w5Bf.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-COXtMLI6.js",
 "./assets/syncRun-DXRGl_Md.js",
 "./assets/syncStatus-zFGi4Wy9.js",
 "./assets/template-DCM8PDR0.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-Bhyodfbw.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DlRkr0KO.js",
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
