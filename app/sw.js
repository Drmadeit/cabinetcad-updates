// CabinetCAD 0.7.209: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.209-5d3302e7";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-B-6E0rbT.js",
 "./assets/AccessoryPicker-G-aYz1bI.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-B7T1qy96.js",
 "./assets/ArrangeTools-C2zy38hF.js",
 "./assets/AssistantPanel-DauoLtMU.js",
 "./assets/BackupPlace-CrRMwuRL.js",
 "./assets/BallparkDialog-CMJAib_-.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-8JNnU20J.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DP3qxO6n.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CfJNk2Is.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-pwgkvakW.js",
 "./assets/CabinetDrawing-BRkGMdnf.js",
 "./assets/CabinetParts-BDtBgexY.js",
 "./assets/CadImport-BBmo_7Dt.js",
 "./assets/CarveDialog-Df_UcFgm.js",
 "./assets/CheatSheet-sm0A9Mpo.js",
 "./assets/CncPanel-oeYSSMKX.js",
 "./assets/CncQuoteDialog-eFyq1hDm.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-BVAVbxv4.js",
 "./assets/CommandBox-DyfQWZ2p.js",
 "./assets/CommunityPanel-DDhG-C5n.js",
 "./assets/CutListView-CELh-tMK.js",
 "./assets/CutViewer-BALkn2IP.js",
 "./assets/DrawerBoxPage-DTsf0TWW.js",
 "./assets/DrawingSet-79uMQAiw.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DO4oRSQT.js",
 "./assets/FeatureMenu-DymP16Nq.js",
 "./assets/FitDialog-icJUCLbV.js",
 "./assets/FixtureCard-DoXnjAaR.js",
 "./assets/FridgePanelDialog-CQ7Ib5t3.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CUxQ__OI.js",
 "./assets/HoodPage-CCaeDNy6.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-CD05NM9Z.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-BgSDAXuP.js",
 "./assets/JobDetailsBox-Q63WI4Ah.js",
 "./assets/LabelSheets-BcaFgZTx.js",
 "./assets/MachineSetup-BhA4mMAy.js",
 "./assets/MatchOverlay-DG9uszQd.js",
 "./assets/MaterialSwap-CJcm78x3.js",
 "./assets/MeasureRoom-Qr6Pymdh.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BVk8tx73.js",
 "./assets/MoneyViews-CvuXYWX2.js",
 "./assets/NotComplete-BUfOAABs.js",
 "./assets/OrdersView-CGBV4DVk.js",
 "./assets/PartPicture-DLATyj0-.js",
 "./assets/PatternDialog-BxoEXYX8.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Cojp9riH.js",
 "./assets/PurchasePanel-BxzcvE7v.js",
 "./assets/QuoteDialog-Cmptjqbk.js",
 "./assets/ReportDialog-DX-1rpau.js",
 "./assets/RevisionsPanel-Cepc3j9i.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DAlSSUy4.js",
 "./assets/RoomPanel-DqLdDPAC.js",
 "./assets/RoomPlan-iO3OW7uh.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-q9WjlyPR.js",
 "./assets/SawPlanView-CmHWvDBU.js",
 "./assets/SetUpCnc-B121c46c.js",
 "./assets/ShapeCard-CstUnCtj.js",
 "./assets/ShapeMark-Bu-bBPPj.js",
 "./assets/ShopDrawingsDialog-CtX5dv2R.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-D2doa8qZ.js",
 "./assets/ShortcutSheet-Bkin5g_r.js",
 "./assets/SignOffDialog-BbHM7KZs.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-C4MGpl0b.js",
 "./assets/TallDoorsDialog-BaqGa659.js",
 "./assets/WallEditor-Dhj5TliN.js",
 "./assets/WallElevation-SwSGAVdy.js",
 "./assets/WeekView-DUOm-OeN.js",
 "./assets/WhatYouMake-Di-AwOdC.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-CYGZKNG8.js",
 "./assets/backupRun-CRIefIxW.js",
 "./assets/bad-spots-CNefhflG.js",
 "./assets/brep-DXRsS4g9.js",
 "./assets/build-sheet-BJSfgwUj.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-D_87BCYP.js",
 "./assets/change-order-BR4FU1_6.js",
 "./assets/changelog-jt9aLpzP.js",
 "./assets/cnc-Cik7XjuV.js",
 "./assets/commands-B0OAYHAY.js",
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
 "./assets/drawnStockNow-BGE3G-fH.js",
 "./assets/engine-BhgmzgAE.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-CTWyTPAR.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BomWx8AT.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-Bf5Ybo5t.js",
 "./assets/index-DR8_QGi2.css",
 "./assets/index-DwykaOtr.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-HPeJK_Pw.js",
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
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DvZvHLkJ.js",
 "./assets/outlinesOut-BWAS03lG.js",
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
 "./assets/plugins-DFI5YZIv.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-B5WWbepW.js",
 "./assets/price-book-Dg8rJ6ZO.js",
 "./assets/priceBookStore-C0Cvp5V0.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DmR5sldd.js",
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
 "./assets/sketchExport-BOnDIPki.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BFVPf-Pw.js",
 "./assets/syncRun-ULG5LVAG.js",
 "./assets/syncStatus-Bid3BC0u.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder--BXO6ait.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DE_2Pj5B.js",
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
