// CabinetCAD 0.7.210: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.210-cbe21e4c";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-tJIdXcd8.js",
 "./assets/AccessoryPicker-Bwbz0mfS.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BFXEcnb4.js",
 "./assets/ArrangeTools-CO3BvIyJ.js",
 "./assets/AssistantPanel-BVyWMRS2.js",
 "./assets/BackupPlace-DgbFygzJ.js",
 "./assets/BallparkDialog-CcKKqIlJ.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BpDYBlVH.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-s75N4Qcl.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Bcull-9H.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CknwVYYz.js",
 "./assets/CabinetDrawing-ByRzLulu.js",
 "./assets/CabinetParts-DASZaqeb.js",
 "./assets/CadImport-BNJezCXP.js",
 "./assets/CarveDialog-DUJVRDCS.js",
 "./assets/CheatSheet-eJniOnAr.js",
 "./assets/CncPanel-C9lcYIyk.js",
 "./assets/CncQuoteDialog-BQn5gI-3.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DFOji83M.js",
 "./assets/CommandBox-Mg2NH2Pr.js",
 "./assets/CommunityPanel-DGiDAuZh.js",
 "./assets/CutListView-DL5AKrZo.js",
 "./assets/CutViewer-BPOZ-72h.js",
 "./assets/DrawerBoxPage-CKc3JbRv.js",
 "./assets/DrawingSet-BGdG_fqA.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-sMhMqUXp.js",
 "./assets/FeatureMenu-Bzpukqr5.js",
 "./assets/FitDialog-Ck_NMmsA.js",
 "./assets/FixtureCard-RBdIHeHB.js",
 "./assets/FridgePanelDialog-BoHtlr5Y.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-StjuleE7.js",
 "./assets/HoodPage-BHYW4gru.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-twwHrzt3.js",
 "./assets/InteriorEditor-DZaQrWuG.js",
 "./assets/JobDetailsBox-Cukd_I3W.js",
 "./assets/LabelSheets-COP5ulHC.js",
 "./assets/MachineSetup-BqhlpEHL.js",
 "./assets/MatchOverlay-CPPAXMKG.js",
 "./assets/MaterialSwap-BWVRDW9V.js",
 "./assets/MeasureRoom-BBMBlsz0.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-LCB8YCTR.js",
 "./assets/MoneyViews-D53VeLjg.js",
 "./assets/NotComplete-CvTEIyCo.js",
 "./assets/OrdersView-KMGA2fwE.js",
 "./assets/PartPicture-BWZr-H6l.js",
 "./assets/PatternDialog-CHLb72-H.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-C5V0-6Ll.js",
 "./assets/PurchasePanel-Dv7s_YJF.js",
 "./assets/QuoteDialog-BOSKTuR0.js",
 "./assets/ReportDialog-BtLCwy8r.js",
 "./assets/RevisionsPanel-Bz090xO7.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BYRVn1z0.js",
 "./assets/RoomPanel-uwliaB8c.js",
 "./assets/RoomPlan-D7t1MWmm.js",
 "./assets/RunSheets-Wx--ForQ.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-sHHuQswF.js",
 "./assets/SetUpCnc-BKBe5-u7.js",
 "./assets/ShapeCard-DB0ikjbA.js",
 "./assets/ShapeMark-DhlMrcii.js",
 "./assets/ShopDrawingsDialog-DDGkzIlB.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-BMyGg-31.js",
 "./assets/ShortcutSheet-Du8FgY9W.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CRy4eO6U.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CiLGDBBz.js",
 "./assets/TallDoorsDialog-CvZe2qXr.js",
 "./assets/WallEditor-DxCGHjfP.js",
 "./assets/WallElevation-BnUVaytH.js",
 "./assets/WeekView-Cf2wVfIT.js",
 "./assets/WhatYouMake-Cqd5olNi.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-Blxs1Jhe.js",
 "./assets/backupRun-kUyQV9mQ.js",
 "./assets/bad-spots-CNefhflG.js",
 "./assets/brep-DXRsS4g9.js",
 "./assets/build-sheet-BJSfgwUj.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DEhqw7uQ.js",
 "./assets/change-order-BzBp2J5v.js",
 "./assets/changelog-BP06O0GG.js",
 "./assets/cnc-C4pyWmtm.js",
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
 "./assets/drawnStockNow-CbL0mUfB.js",
 "./assets/engine-BhgmzgAE.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-CTWyTPAR.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Cu6RWilG.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-CsLyb_u5.js",
 "./assets/index-DVf13G84.css",
 "./assets/index-rWBXMmM1.js",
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
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DBl7aRh2.js",
 "./assets/outlinesOut-Dcv6xaXU.js",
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
 "./assets/plugins-CPyBW9rB.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-C5JERgMI.js",
 "./assets/price-book-CqvKkXLh.js",
 "./assets/priceBookStore-BlrFJQFF.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BytIO410.js",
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
 "./assets/sketchExport-BkhXESyJ.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-7Ih-o4Dl.js",
 "./assets/syncRun-Bn6HIWeK.js",
 "./assets/syncStatus-DGMGJzW1.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-3KSPLopj.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DgrpYn0n.js",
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
