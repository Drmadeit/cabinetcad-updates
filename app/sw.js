// CabinetCAD 0.7.244: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.244-50a56073";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DPSXlbxi.js",
 "./assets/AccessoryPicker-DM_u9LFu.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-C1MGewaZ.js",
 "./assets/ArrangeTools-B6UHKG7M.js",
 "./assets/AssistantPanel-DJAvzwaq.js",
 "./assets/BackupPlace-CjWDqEEj.js",
 "./assets/BallparkDialog-BCnMzQfK.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CxD2pR4_.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DhA3zz4q.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CVYpLTvD.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-84xK8cb8.js",
 "./assets/CabinetDrawing-CbIQamVI.js",
 "./assets/CabinetParts-C26wjnQd.js",
 "./assets/CadImport-Cf38vUmD.js",
 "./assets/CarveDialog-_t3ndXVn.js",
 "./assets/CheatSheet-ztOulLum.js",
 "./assets/CncPanel-DwRQ261i.js",
 "./assets/CncQuoteDialog-CcTudKP_.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-Dk9SeLcO.js",
 "./assets/CommandBox-rjQbEtyv.js",
 "./assets/CommunityPanel-Dp9MMbEm.js",
 "./assets/CutListView-D_-PCfxp.js",
 "./assets/CutViewer-CTxyPn6H.js",
 "./assets/DrawerBoxPage-fmZOGcIV.js",
 "./assets/DrawingSet-DqQo4sy_.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BBdX2QlO.js",
 "./assets/FeatureMenu-BDOpzRrW.js",
 "./assets/FitDialog-DCCvcyco.js",
 "./assets/FixtureCard-B-7nShVs.js",
 "./assets/FridgePanelDialog-T14i6Tp9.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-C06nLU8u.js",
 "./assets/HoodPage-CbsdnY_s.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DcAbW8F3.js",
 "./assets/InteriorEditor-h8_jBPWc.js",
 "./assets/JobDetailsBox-BiCgF2rI.js",
 "./assets/LabelSheets-BAvl9AGe.js",
 "./assets/MachineSetup-BOYyrNZq.js",
 "./assets/MatchOverlay-ChZPN_Iq.js",
 "./assets/MaterialSwap-CCZVRK-T.js",
 "./assets/MeasureRoom-Bsz4p77U.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-sgmlTk8F.js",
 "./assets/MoneyViews-wJ9dgbGm.js",
 "./assets/NotComplete-DqFzc2aY.js",
 "./assets/OrdersView-CE2KWm4j.js",
 "./assets/PartPicture-DM25cxog.js",
 "./assets/PatternDialog-DQnKNj3q.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Cclw8dPl.js",
 "./assets/PurchasePanel-Cp7wW_T1.js",
 "./assets/QuoteDialog-HqMK5HhY.js",
 "./assets/ReportDialog-B22TCZmP.js",
 "./assets/RevisionsPanel-C3HjxarW.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CoZuZX4U.js",
 "./assets/RoomPanel-Czl28G2Y.js",
 "./assets/RoomPlan-BIxzwaXT.js",
 "./assets/RunSheets-CYPpwad1.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BBfinf1-.js",
 "./assets/SetUpCnc-2jH1rGRv.js",
 "./assets/ShapeCard-BrREzcZw.js",
 "./assets/ShapeMark-DPODXINT.js",
 "./assets/ShopDrawingsDialog-cYfkACb8.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-Y5-ufBHB.js",
 "./assets/ShortcutSheet-4jGIUbGt.js",
 "./assets/SignOffDialog-Ber7hahU.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BMQmGakn.js",
 "./assets/TallDoorsDialog-Hzv6FiTX.js",
 "./assets/WallEditor-CWNOc04w.js",
 "./assets/WallElevation-UleGXIDR.js",
 "./assets/WeekView-CgzSEYLd.js",
 "./assets/WhatYouMake-DS6QZkLX.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DCtdOiAI.js",
 "./assets/backupRun-C_jlM-kR.js",
 "./assets/bad-spots-DI2LJkIR.js",
 "./assets/brep-l6mq7wwe.js",
 "./assets/build-sheet-BgNBaPQ_.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DPBUzLFs.js",
 "./assets/change-order-DnebaP2f.js",
 "./assets/changelog-cwQb498n.js",
 "./assets/cnc-DcdCnYMg.js",
 "./assets/commands-Co1dOQIK.js",
 "./assets/commands-PDvvdnwe.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-DTm_8mIW.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-Pdh2K_pO.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-BTtwnlKm.js",
 "./assets/engine-DE7TU3_f.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bj9QhMSZ.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-X7mJHRbO.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-C1f1ZtEP.js",
 "./assets/index-B9PKhMUs.js",
 "./assets/index-CPokG2x6.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BGjzxu_-.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-vH1TEuoI.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-ed8UqQd9.js",
 "./assets/model-BOO7OPuC.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CwM2wTb8.js",
 "./assets/outlinesOut-Cy9BKw--.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-bfxjCI7o.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-SOzQ1VO2.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BQryS6tk.js",
 "./assets/plugins-EL0O7sQI.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-book-Twst1PFH.js",
 "./assets/price-k7z2vKx7.js",
 "./assets/priceBookStore-DnfNY6o8.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-D-myq2ul.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-DZdv2OPr.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-CRlG8EAS.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-D-10Zbt1.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BwbRTibu.js",
 "./assets/sketchExport-_0dMTU_w.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-2M5xT8i5.js",
 "./assets/syncRun-DeE5Bt79.js",
 "./assets/syncStatus-CqbHdRc6.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DLFlLcT4.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Bx1KL4Bj.js",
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
