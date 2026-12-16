// CabinetCAD 0.7.230: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.230-a0a1f3a3";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DJp6GvAg.js",
 "./assets/AccessoryPicker-fr7DgJ76.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DZKlD3Kk.js",
 "./assets/ArrangeTools-CiUU8QUA.js",
 "./assets/AssistantPanel-BhmkosDc.js",
 "./assets/BackupPlace-B8nq86ga.js",
 "./assets/BallparkDialog-BwjSOy-U.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DIybiYaW.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DQkKZ0yp.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-D9v5F7U2.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DZ9oYbgu.js",
 "./assets/CabinetDrawing-CZLgaeyN.js",
 "./assets/CabinetParts-DJ1lutSR.js",
 "./assets/CadImport-Cq4D49vr.js",
 "./assets/CarveDialog-CtqAgVdr.js",
 "./assets/CheatSheet-DNhzj2Gg.js",
 "./assets/CncPanel-D1841TIp.js",
 "./assets/CncQuoteDialog-Cjg9BPcq.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-Be_XdNv0.js",
 "./assets/CommandBox-Bxv1izLS.js",
 "./assets/CommunityPanel-DCvkg2KZ.js",
 "./assets/CutListView-jRlTTonP.js",
 "./assets/CutViewer-6Ny26eAK.js",
 "./assets/DrawerBoxPage-qlG79UNf.js",
 "./assets/DrawingSet-U1Sjlrkq.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-D1062OWt.js",
 "./assets/FeatureMenu-C1NaxZI7.js",
 "./assets/FitDialog-gIE8y_jH.js",
 "./assets/FixtureCard-D01NfsMY.js",
 "./assets/FridgePanelDialog-cVVkvJ9e.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-Bx56X8_s.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-Ct-hSh2l.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-CXw7RrPx.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-Bi7x6TwZ.js",
 "./assets/JobDetailsBox-CO-zTMOk.js",
 "./assets/LabelSheets-DVBnBNk_.js",
 "./assets/MachineSetup-B7D6SHMU.js",
 "./assets/MatchOverlay-CLZ3gKX8.js",
 "./assets/MaterialSwap-CFgHTYmH.js",
 "./assets/MeasureRoom-DG_xCfoS.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-Bgxwk21g.js",
 "./assets/MoneyViews-_ORPWYkF.js",
 "./assets/NotComplete-Bv_w6tJR.js",
 "./assets/OrdersView-B-BLFNaQ.js",
 "./assets/PartPicture-CH--C7j-.js",
 "./assets/PatternDialog-BYyWtw7y.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Cokm9ZNj.js",
 "./assets/PurchasePanel-BVkoeWhN.js",
 "./assets/QuoteDialog-CJX1FdfI.js",
 "./assets/ReportDialog-D7bAJtWc.js",
 "./assets/RevisionsPanel-OM5bfj_8.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CDsZStMZ.js",
 "./assets/RoomPanel-CIuPbivP.js",
 "./assets/RoomPlan-1YCPMWnq.js",
 "./assets/RunSheets-CruZg2Bu.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-B08ma8yB.js",
 "./assets/SetUpCnc-BPSJi6jr.js",
 "./assets/ShapeCard-B7lSs92o.js",
 "./assets/ShapeMark-BXGG9i8K.js",
 "./assets/ShopDrawingsDialog-CYXhba9w.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-CtT6qOKz.js",
 "./assets/ShortcutSheet-udxv6nbr.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-hTydInTc.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DKbpF6IE.js",
 "./assets/TallDoorsDialog-5EmsDpug.js",
 "./assets/WallEditor-Ch3VLigq.js",
 "./assets/WallElevation-BTw8p3Xc.js",
 "./assets/WeekView-Ckq7Fwwo.js",
 "./assets/WhatYouMake-WTRNJEgt.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-CQtHZTQG.js",
 "./assets/backupRun-DtXM_bUv.js",
 "./assets/bad-spots-CNefhflG.js",
 "./assets/brep-DXRsS4g9.js",
 "./assets/build-sheet-BJSfgwUj.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-B9X0iG8-.js",
 "./assets/change-order-Dr5hkggG.js",
 "./assets/changelog-BRD34hPJ.js",
 "./assets/cnc-C8xPOofD.js",
 "./assets/commands-BtoqMctw.js",
 "./assets/commands-DzWhn7v9.js",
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
 "./assets/drawnStockNow-_B_oBRuG.js",
 "./assets/engine-BhgmzgAE.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CTWyTPAR.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-C3hWStEB.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-DSfBeobz.js",
 "./assets/index-CvMMOKgd.css",
 "./assets/index-Dt3n-dXc.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BRInnu4k.js",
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
 "./assets/node.browser-CIykXTP1.js",
 "./assets/outlinesOut-BYMvHK3R.js",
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
 "./assets/plugins-CgvjEBPO.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Da-q8qK9.js",
 "./assets/price-book-CYVvpSxf.js",
 "./assets/priceBookStore-JLktota6.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CAc9xi-v.js",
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
 "./assets/sketchExport-CWrvz1LF.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CEoqBJrG.js",
 "./assets/syncRun-BomCWwPq.js",
 "./assets/syncStatus-DaYiyDAG.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-B6_diF5E.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-nTQT6Rvt.js",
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
