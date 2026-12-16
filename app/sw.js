// CabinetCAD 0.7.236: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.236-15695d4f";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-7brVAyn2.js",
 "./assets/AccessoryPicker-BlKtovVh.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-Bd9oQgnt.js",
 "./assets/ArrangeTools-Bs7TsswE.js",
 "./assets/AssistantPanel-DcWCixvj.js",
 "./assets/BackupPlace-yUETvQSb.js",
 "./assets/BallparkDialog-DjHE_a3j.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-LTOuKjjR.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-br19yw9d.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BTpSz8Hg.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BA4eclPr.js",
 "./assets/CabinetDrawing-CXFOWoyv.js",
 "./assets/CabinetParts-CIoQpwm3.js",
 "./assets/CadImport-BmtagvKO.js",
 "./assets/CarveDialog-DpsbSQxi.js",
 "./assets/CheatSheet-m3oaMH2H.js",
 "./assets/CncPanel-DYScjc1M.js",
 "./assets/CncQuoteDialog-BD9wSz0s.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DGttycI1.js",
 "./assets/CommandBox-D9xul8A9.js",
 "./assets/CommunityPanel-BlwBQPqo.js",
 "./assets/CutListView-GuQpoqgc.js",
 "./assets/CutViewer-D05Jbr3r.js",
 "./assets/DrawerBoxPage-Zn9yrsHt.js",
 "./assets/DrawingSet-CliiKUVc.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-HuVpsF4Q.js",
 "./assets/FeatureMenu-DZW8m4jG.js",
 "./assets/FitDialog-5nW59FbU.js",
 "./assets/FixtureCard-YO7eNpVX.js",
 "./assets/FridgePanelDialog-qpL826JX.js",
 "./assets/HardwarePicker-BJwUc6Pq.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-L1CU2Vfv.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-CPog7JMW.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-C1klZPNW.js",
 "./assets/JobDetailsBox-DnP0v41W.js",
 "./assets/LabelSheets-BmDJzAmP.js",
 "./assets/MachineSetup-C9adsSMf.js",
 "./assets/MatchOverlay-DqCgHysh.js",
 "./assets/MaterialSwap-jvKjmVrf.js",
 "./assets/MeasureRoom-CnO02g2g.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DFsxNBtY.js",
 "./assets/MoneyViews-DrVqih0F.js",
 "./assets/NotComplete-DTqGzXH9.js",
 "./assets/OrdersView-ChjCKSFl.js",
 "./assets/PartPicture-DJWeBXzb.js",
 "./assets/PatternDialog-BYiYzm-P.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BH-0aZ35.js",
 "./assets/PurchasePanel-BQRqSaie.js",
 "./assets/QuoteDialog-BVUTQ_aB.js",
 "./assets/ReportDialog-DcV3YWq6.js",
 "./assets/RevisionsPanel-CBHKJJwM.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-Ce6_g3m-.js",
 "./assets/RoomPanel-BD64jt05.js",
 "./assets/RoomPlan-DWdICiSM.js",
 "./assets/RunSheets-BrffuOXq.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DPbTL5g-.js",
 "./assets/SetUpCnc-DMrXC5lU.js",
 "./assets/ShapeCard-CO4nc6Pj.js",
 "./assets/ShapeMark-BtLfGGtR.js",
 "./assets/ShopDrawingsDialog-xD5UEyjZ.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-DlyIkpmt.js",
 "./assets/ShortcutSheet-CurDWoiO.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DxmoRZVn.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-8cVjstfj.js",
 "./assets/TallDoorsDialog-BplTesef.js",
 "./assets/WallEditor-CraQLAJC.js",
 "./assets/WallElevation-CxQDukjD.js",
 "./assets/WeekView-07zE0hok.js",
 "./assets/WhatYouMake-Ci_knpbw.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-CKDBbGV6.js",
 "./assets/backupRun-D-BsGWI5.js",
 "./assets/bad-spots-CNefhflG.js",
 "./assets/brep-DXRsS4g9.js",
 "./assets/build-sheet-BJSfgwUj.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CSjX3V5o.js",
 "./assets/change-order-D1MAa570.js",
 "./assets/changelog-BQWGUpyk.js",
 "./assets/cnc-3UfRhkNP.js",
 "./assets/commands-DzWhn7v9.js",
 "./assets/commands-vUwzoJrL.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CO_w1kGG.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BMFomenC.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-B8SdHkZD.js",
 "./assets/engine-BhgmzgAE.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CTWyTPAR.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CNBxN_NS.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-Dh-FjD7g.js",
 "./assets/index-BcDlrGn4.js",
 "./assets/index-D5EZeMVd.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-Dc-ejNr5.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CE3_GNh3.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Bponan0N.js",
 "./assets/model-HkkueOjt.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-BrokoZ_G.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-Q9VtU2yb.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-B5qh3RPk.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-DeT1TO_f.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-DzFT8F6S.js",
 "./assets/plugins-Cvhx0Eua.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BU9FQHJA.js",
 "./assets/price-book-CO3oIVi9.js",
 "./assets/priceBookStore-CTWvwccD.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-nLD4TjXz.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-CstF-ub8.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-Dn2WYSux.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-5kDHV0gY.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-C6keTSeM.js",
 "./assets/sketchExport-DCftmpjX.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-MFgIhtB8.js",
 "./assets/syncRun-B80ePXIQ.js",
 "./assets/syncStatus-AU63oROq.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-qjIlnzFB.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-B3OwHh1h.js",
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
