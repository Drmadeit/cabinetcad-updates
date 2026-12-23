// CabinetCAD 0.7.355: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.355-fc9c48b5";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CfWrcAxF.js",
 "./assets/AccessoryPicker-DomZwb7w.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CnpaSwzF.js",
 "./assets/ArrangeTools-mIJBk1AG.js",
 "./assets/AssistantPanel-DMG-9v2C.js",
 "./assets/BackupPlace-Cp8G4cX1.js",
 "./assets/BallparkDialog-BulpauoB.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BLjs-4pT.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DccgQCPv.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CUber-Mr.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-cSHTlK8y.js",
 "./assets/CabinetDrawing-8DYJ2vFS.js",
 "./assets/CabinetParts-7TSBMwRc.js",
 "./assets/CadImport-XEzfzLZw.js",
 "./assets/CarveDialog-XHKuqfgV.js",
 "./assets/CheatSheet-BxwdfShs.js",
 "./assets/CncPanel-B95Vl6rx.js",
 "./assets/CncQuoteDialog-DLOZbG_i.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-Zxa3cFJx.js",
 "./assets/CommandBox-5EiOzF2d.js",
 "./assets/CommunityPanel-BnzZe5P6.js",
 "./assets/CutListView-CSeaZ-Ur.js",
 "./assets/CutViewer-r9hi31zD.js",
 "./assets/DrawerBoxPage-aEoCV2De.js",
 "./assets/DrawingSet-CgOVoVxq.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Df7QvEgl.js",
 "./assets/FeatureMenu-DZXr8q1Q.js",
 "./assets/FitDialog-Ww_ECUTb.js",
 "./assets/FixtureCard-BhyoIyuF.js",
 "./assets/FridgePanelDialog-By7dTnvi.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CZ-x7AYj.js",
 "./assets/HoodPage-CVU02wl9.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-LuD-Angb.js",
 "./assets/InstallPacket-BAlKNF0w.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-Cn-zrYbt.js",
 "./assets/IslandBack-DIDD7FNF.js",
 "./assets/JobDetailsBox-Cl33WchJ.js",
 "./assets/LabelSheets-BFgQ_l1X.js",
 "./assets/MachineSetup-Cr5QS_yz.js",
 "./assets/MatchOverlay-DM0iNQ5C.js",
 "./assets/MaterialSwap-Nfm1ZcUp.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-qMZqzGp8.js",
 "./assets/Model3D-DgPfomUt.js",
 "./assets/MoneyViews-kGkSbnws.js",
 "./assets/NotComplete-CoIc8JoG.js",
 "./assets/OrdersView-r24Ez206.js",
 "./assets/PartPicture-XCAR0QFq.js",
 "./assets/PatternDialog-D8wAxlKN.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BnqWY2yD.js",
 "./assets/PurchasePanel-CxY5cTEe.js",
 "./assets/QuoteDialog-CjXVOMai.js",
 "./assets/ReportDialog-BgrQOsyn.js",
 "./assets/RevisionsPanel-BSbRJWl9.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-Nv6eys6S.js",
 "./assets/RoomPanel-DhqsQo5F.js",
 "./assets/RoomPlan-DFvlbIXw.js",
 "./assets/RunSheets-0y_uASeS.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DcuTW_DW.js",
 "./assets/SetUpCnc-CRD-Tp_u.js",
 "./assets/ShapeCard-C0mbNZEL.js",
 "./assets/ShapeMark-BWONkv6q.js",
 "./assets/ShopDrawingsDialog-BqtpA6TZ.js",
 "./assets/ShopFloor-01Amvk4T.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShortcutSheet-CAIe2rf9.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-c0tD4HVD.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-pXE1hTn8.js",
 "./assets/TallDoorsDialog-DEC7fqSO.js",
 "./assets/WallEditor-Cr5-_hli.js",
 "./assets/WallElevation-QKXKzpU1.js",
 "./assets/WeekView-oFZl-Dms.js",
 "./assets/WhatYouMake-ClGxNPrC.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-BjK9b-N-.js",
 "./assets/assistant-NT9mxAOF.js",
 "./assets/backupRun-DjLDjwmq.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-DxuMvHIB.js",
 "./assets/bought-cabinets-DJiGqWM2.js",
 "./assets/brep-Da73yCqr.js",
 "./assets/build-sheet-C-T5jmux.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-PibvuwhW.js",
 "./assets/change-order-GpOSXWW7.js",
 "./assets/changelog-C872B9g3.js",
 "./assets/cnc-BInqwnrH.js",
 "./assets/commands-B1OLdx_i.js",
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
 "./assets/drawnStockNow-DguDlOJO.js",
 "./assets/engine-CmC_RwQJ.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-C0jOv3U7.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BeB_2N3v.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BiYtdnLA.js",
 "./assets/hood-builder-Coh-R8hi.js",
 "./assets/hoodParts-D_YlQW4a.js",
 "./assets/host-IR1cyW2U.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-Dq_kKPvT.js",
 "./assets/interior-Dn9H1Y34.js",
 "./assets/island-back-DVLPPRIm.js",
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
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CeYqaz_K.js",
 "./assets/on-cnc-BS28GTPB.js",
 "./assets/outlinesOut-Bt7EYdNH.js",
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
 "./assets/plugin-SLkcovsB.js",
 "./assets/plugins-C6-JtKiv.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CG941R70.js",
 "./assets/price-book-Cwaq1ULD.js",
 "./assets/priceBookStore-BDVS15Ix.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-DqiXwdHV.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-AO6jAJ44.js",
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
 "./assets/sheets-BIxXnP5h.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DxDILyww.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-sv0ZDR6J.js",
 "./assets/sketchExport-B1G_qAzA.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DDJWMb4M.js",
 "./assets/syncRun-D1xp6jce.js",
 "./assets/syncStatus-CptNvyr_.js",
 "./assets/template-DCM8PDR0.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-Dnde2uV9.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CZUmqyAH.js",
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
