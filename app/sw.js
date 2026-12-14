// CabinetCAD 0.7.206: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.206-09206a07";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-Ds90YTPB.js",
 "./assets/AccessoryPicker-B8VNwI3A.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DblYENuX.js",
 "./assets/ArrangeTools-Bezs1r7l.js",
 "./assets/AssistantPanel-BqKtjclu.js",
 "./assets/BackupPlace-C9lDFwRQ.js",
 "./assets/BallparkDialog-BizpXgzb.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BXcDzzd3.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-AZcaa-PE.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-DKswI_G2.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-B61OZHvg.js",
 "./assets/CabinetDrawing-C3h-cwTX.js",
 "./assets/CabinetParts-B9byiGKp.js",
 "./assets/CadImport-CQ4hn7WK.js",
 "./assets/CarveDialog-D9E3_eoF.js",
 "./assets/CheatSheet-BU6wnCT0.js",
 "./assets/CncPanel-FS9zz05p.js",
 "./assets/CncQuoteDialog-D8Ou5OXk.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-tIghlSc2.js",
 "./assets/CommandBox-DLZRnom_.js",
 "./assets/CommunityPanel-BLwHH385.js",
 "./assets/CutListView-jYevWclj.js",
 "./assets/CutViewer-z5hqOYXi.js",
 "./assets/DrawerBoxPage-Cpiu97pe.js",
 "./assets/DrawingSet-Dv0ZrISo.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-S4uIUIij.js",
 "./assets/FeatureMenu-BnhaJOaP.js",
 "./assets/FitDialog-joStplWQ.js",
 "./assets/FixtureCard-BUvvFm-F.js",
 "./assets/FridgePanelDialog-DAgk9pCz.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CpmQeTr6.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-SSmxS6eK.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-BEt6w_uG.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-BT_tB6oS.js",
 "./assets/JobDetailsBox-BQYUuqG-.js",
 "./assets/LabelSheets-Cgfiy3vy.js",
 "./assets/MachineSetup-BbpXZxzw.js",
 "./assets/MatchOverlay-XUSk4F5K.js",
 "./assets/MaterialSwap-CoVNm3cV.js",
 "./assets/MeasureRoom-B_jJFrzI.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-gdIOcM9F.js",
 "./assets/MoneyViews-DRzk6Fjz.js",
 "./assets/NotComplete-CFr_tGJV.js",
 "./assets/OrdersView-Dh3WArs5.js",
 "./assets/PartPicture-CSD-CdrM.js",
 "./assets/PatternDialog-Cgl-GiwR.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CAv_qLsb.js",
 "./assets/PurchasePanel-D7nIy_7v.js",
 "./assets/QuoteDialog-BcP18EKl.js",
 "./assets/ReportDialog-DRqnji8T.js",
 "./assets/RevisionsPanel-DEJ1j2Yf.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-ec4BMLjH.js",
 "./assets/RoomPanel-fVrf8OJf.js",
 "./assets/RoomPlan-CJkbaSJZ.js",
 "./assets/RunSheets-BworIx7V.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-LMP-TOVp.js",
 "./assets/SetUpCnc-CdW2pJjD.js",
 "./assets/ShapeCard-DMj169h5.js",
 "./assets/ShapeMark-Djp9BPWI.js",
 "./assets/ShopDrawingsDialog-BqqkedCn.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-CjAEaXjL.js",
 "./assets/ShortcutSheet-_BWXnuBk.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CdNRGgNn.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BWy4mvxV.js",
 "./assets/TallDoorsDialog-CT0Vd4tr.js",
 "./assets/WallEditor-CZxfsF17.js",
 "./assets/WallElevation-Btjugc-C.js",
 "./assets/WeekView-B5o71Q6G.js",
 "./assets/WhatYouMake-BCi13TdP.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BKyqLpzi.js",
 "./assets/backupRun-Dr89fo0o.js",
 "./assets/bad-spots-CNefhflG.js",
 "./assets/brep-DXRsS4g9.js",
 "./assets/build-sheet-BJSfgwUj.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-B6-cQwYu.js",
 "./assets/change-order-BCnaAALY.js",
 "./assets/changelog-CGtAKHrX.js",
 "./assets/cnc-tS7KmERI.js",
 "./assets/commands-DGsZHBOR.js",
 "./assets/commands-DgOJsQOG.js",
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
 "./assets/drawnStockNow-CLi1MXKr.js",
 "./assets/engine-BhgmzgAE.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-CTWyTPAR.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DCXA74-F.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-3yVQP8ZB.js",
 "./assets/index-Dmn6NFMt.js",
 "./assets/index-s69OqvAm.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-dpOFLKKV.js",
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
 "./assets/node.browser-B-eavV6S.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-SufjYOrb.js",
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
 "./assets/plugins-D_opMI8D.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Bs0DA5Bl.js",
 "./assets/price-book-BGfbfOoR.js",
 "./assets/priceBookStore-T9Q17iSD.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-ikz13AdI.js",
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
 "./assets/sketchExport-Ddsu_wF_.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-il3sBsKl.js",
 "./assets/syncRun-CiqZ-GUS.js",
 "./assets/syncStatus-GD3t0h8-.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-B5y7C2b5.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Bjx15yzq.js",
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
