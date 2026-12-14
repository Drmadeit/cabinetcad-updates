// CabinetCAD 0.7.203: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.203-66269253";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-Cri_bm84.js",
 "./assets/AccessoryPicker-C7WyFq8a.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DeHzvyua.js",
 "./assets/ArrangeTools-B7K3Fgj2.js",
 "./assets/AssistantPanel-BwSwu8vw.js",
 "./assets/BackupPlace-B_2u1Qej.js",
 "./assets/BallparkDialog-D1ymC23V.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DgQzVxS6.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CHECUDNk.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-DIskl1kr.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-lXhzhY_Z.js",
 "./assets/CabinetDrawing-Cq3iY5Rm.js",
 "./assets/CabinetParts-B98IZVDp.js",
 "./assets/CadImport-CU31ETR6.js",
 "./assets/CarveDialog-Dh7Yfslc.js",
 "./assets/CheatSheet-kF6jk2Hf.js",
 "./assets/CncPanel-D-YiDReq.js",
 "./assets/CncQuoteDialog-Bly20fqF.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-BHnnhL8Z.js",
 "./assets/CommandBox-fIpxu_Li.js",
 "./assets/CommunityPanel-nu0O_hOI.js",
 "./assets/CutListView-BH3Jk3lY.js",
 "./assets/CutViewer-D8-U8aTS.js",
 "./assets/DrawerBoxPage-rz1sUmVd.js",
 "./assets/DrawingSet-Bjed5f4H.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-B-8G2VX2.js",
 "./assets/FeatureMenu-wxPxg8ZV.js",
 "./assets/FitDialog-D5DC78P7.js",
 "./assets/FixtureCard-BsFzILSu.js",
 "./assets/FridgePanelDialog-g9XUQP5D.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DJkOL2Zq.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DUx_lzXG.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DmrIlf8t.js",
 "./assets/InteriorEditor-DOgLyQmw.js",
 "./assets/JobDetailsBox-C5tlTJ1e.js",
 "./assets/LabelSheets-CMSDPXlV.js",
 "./assets/MachineSetup-E_jwR6N2.js",
 "./assets/MatchOverlay-BHOjo05o.js",
 "./assets/MaterialSwap-BRgUmjGQ.js",
 "./assets/MeasureRoom-OqGD9gIq.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DJT8VoAG.js",
 "./assets/MoneyViews-DZriWFEF.js",
 "./assets/NotComplete-DwPL7XVk.js",
 "./assets/OrdersView-DL0NPHIR.js",
 "./assets/PartPicture-DgDLbqJH.js",
 "./assets/PatternDialog-DwANVVYo.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Dtm486AY.js",
 "./assets/PurchasePanel-D7fdy-7q.js",
 "./assets/QuoteDialog-CTR2PNUH.js",
 "./assets/ReportDialog-CTEJ5vPS.js",
 "./assets/RevisionsPanel-4Cj0BJ3O.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-C0iSF599.js",
 "./assets/RoomPanel-DoFE8o1p.js",
 "./assets/RoomPlan-CqAMZr5y.js",
 "./assets/RunSheets-CcppTl1E.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DyxyxRlK.js",
 "./assets/SetUpCnc-bAyl1kIX.js",
 "./assets/ShapeCard-DrBB03lz.js",
 "./assets/ShapeMark-c_RLCdbV.js",
 "./assets/ShopDrawingsDialog-DhMWOTCp.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-CrXYvyTD.js",
 "./assets/ShortcutSheet-N8Mv8fqZ.js",
 "./assets/SignOffDialog-0d-UcWEu.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DoH0bcP-.js",
 "./assets/TallDoorsDialog-XyvwrprO.js",
 "./assets/WallEditor-BkldVFHu.js",
 "./assets/WallElevation-D3XFJNr0.js",
 "./assets/WeekView-JXUcsBc1.js",
 "./assets/WhatYouMake-CUQ3QQSM.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DzRKyjJD.js",
 "./assets/backupRun-C8hwCqnZ.js",
 "./assets/bad-spots-CNefhflG.js",
 "./assets/brep-DXRsS4g9.js",
 "./assets/build-sheet-BJSfgwUj.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BbjScr98.js",
 "./assets/change-order-C-pmAyKZ.js",
 "./assets/changelog-D_hTgeJn.js",
 "./assets/cnc-U5dw4dxn.js",
 "./assets/commands-Bv-Yb5vp.js",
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
 "./assets/drawnStockNow-DKQixn2X.js",
 "./assets/engine-BhgmzgAE.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-CTWyTPAR.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CJz9zwJt.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-CQDRij1c.js",
 "./assets/index-2lPhPptg.css",
 "./assets/index-BQ8R6vlo.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-b7EKk-3q.js",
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
 "./assets/node.browser-BWMGtdU0.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-CsdlAAas.js",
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
 "./assets/plugins-Dpxzuhei.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DzfqJnxu.js",
 "./assets/price-book-oHI3Vht-.js",
 "./assets/priceBookStore-BGoO85kP.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Bc5hQuwv.js",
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
 "./assets/sketchExport-CWplewrW.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BoLm6-we.js",
 "./assets/syncRun-CmV1utS8.js",
 "./assets/syncStatus-yRMqXmB0.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BDyqb0ia.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CRbsGUa-.js",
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
