// CabinetCAD 0.7.216: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.216-43a65a09";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-r6GtlbdR.js",
 "./assets/AccessoryPicker-BdKieUPJ.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-D0f5GVP9.js",
 "./assets/ArrangeTools-D0cHmmDg.js",
 "./assets/AssistantPanel-DZK5Aiti.js",
 "./assets/BackupPlace-B89Q1KzX.js",
 "./assets/BallparkDialog-vtmtstlc.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-IZQy1OWt.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-dQyThE3D.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-bYZgpOlc.js",
 "./assets/BuiltInDialog-B-Ssu7N2.js",
 "./assets/CabinetDrawing-CkwJJcfS.js",
 "./assets/CabinetParts-1hWbKKlC.js",
 "./assets/CadImport-BjfpnlU6.js",
 "./assets/CarveDialog-DdFct7Ps.js",
 "./assets/CheatSheet-CyoQvcss.js",
 "./assets/CncPanel-vOyv-sFG.js",
 "./assets/CncQuoteDialog-BHZVOndS.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DAGc2aZZ.js",
 "./assets/CommandBox-DbGTku2Q.js",
 "./assets/CommunityPanel-BAxFsAO8.js",
 "./assets/CutListView-BX2eghOB.js",
 "./assets/CutViewer-C0-MQWwE.js",
 "./assets/DrawerBoxPage-Cp5yWOgz.js",
 "./assets/DrawingSet-7VoS3K6F.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CPNnVtrV.js",
 "./assets/FeatureMenu-DwqAG4kG.js",
 "./assets/FitDialog-j-BXKCpQ.js",
 "./assets/FixtureCard-ON61zput.js",
 "./assets/FridgePanelDialog-DlLXkYZo.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-BrNqUdET.js",
 "./assets/HoodPage-CSZ_2BR7.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DqofAGI4.js",
 "./assets/InteriorEditor-CvkhZ9WQ.js",
 "./assets/JobDetailsBox-DkT7O2DB.js",
 "./assets/LabelSheets-C0uBkmYK.js",
 "./assets/MachineSetup-C-KJWhEU.js",
 "./assets/MatchOverlay-UM9fpEEs.js",
 "./assets/MaterialSwap-EFQNiHX0.js",
 "./assets/MeasureRoom-BYrPeODE.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-C6p678g6.js",
 "./assets/MoneyViews-C2uKuuJu.js",
 "./assets/NotComplete-nVlsJrva.js",
 "./assets/OrdersView-B_gjqUk_.js",
 "./assets/PartPicture-DRaVt5jI.js",
 "./assets/PatternDialog-DN8L7D8Y.js",
 "./assets/Photos-0_dbW1xs.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-DV9RhaFI.js",
 "./assets/QuoteDialog-BD4SpIez.js",
 "./assets/ReportDialog-DpCjxI1b.js",
 "./assets/RevisionsPanel-B8GzfPgL.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-C2wpmShY.js",
 "./assets/RoomPanel-Gb-qDu6r.js",
 "./assets/RoomPlan-DR5JbbRh.js",
 "./assets/RunSheets-BJVo4CST.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BK_9q-ou.js",
 "./assets/SetUpCnc-CJSMtONk.js",
 "./assets/ShapeCard-CJUKQNxR.js",
 "./assets/ShapeMark-Ct1CwKDV.js",
 "./assets/ShopDrawingsDialog-pNJMnbMO.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-Ctc5wEtQ.js",
 "./assets/ShortcutSheet-BYt-Pknd.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-D3DYBZgC.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-Dyr83yam.js",
 "./assets/TallDoorsDialog-D48yCNfu.js",
 "./assets/WallEditor-xQbB_edJ.js",
 "./assets/WallElevation-Dk9pc8ll.js",
 "./assets/WeekView-BNfn4Vin.js",
 "./assets/WhatYouMake-CPM6eLXv.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-uRuOpax8.js",
 "./assets/backupRun-C2vqPqNu.js",
 "./assets/bad-spots-CNefhflG.js",
 "./assets/brep-DXRsS4g9.js",
 "./assets/build-sheet-BJSfgwUj.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-B7wVidWU.js",
 "./assets/change-order-CkWu-3Rq.js",
 "./assets/changelog-CbZn48Gt.js",
 "./assets/cnc-CQ_plmTR.js",
 "./assets/commands-C1TN3B3R.js",
 "./assets/commands-DGsZHBOR.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-fStHml3J.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BMFomenC.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-CB6i0NXd.js",
 "./assets/engine-BhgmzgAE.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-CTWyTPAR.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BYRHLpwF.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-BlX47pJQ.js",
 "./assets/index-CEYxoxPe.css",
 "./assets/index-CxwPzi9B.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-CoX58f9y.js",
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
 "./assets/node.browser-BVelEIt0.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-B8LSJK9P.js",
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
 "./assets/plugins-CqcvGALX.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BspOLm_8.js",
 "./assets/price-book-BEBMnUqZ.js",
 "./assets/priceBookStore-5BbDRUIy.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-COYJvZeT.js",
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
 "./assets/sketchExport-UEkcuDbg.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-QzhxyXFo.js",
 "./assets/syncRun-BzcFL24K.js",
 "./assets/syncStatus-DoAD1XwW.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DC8cKiie.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BayF1efP.js",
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
