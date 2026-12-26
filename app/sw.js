// CabinetCAD 0.7.388: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.388-92d1537a";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-WullNMXg.js",
 "./assets/AccessoryPicker-8IVnYmOE.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BZ2O_qHb.js",
 "./assets/ArrangeTools-Cvw579n_.js",
 "./assets/AssistantPanel-CSVF4wXy.js",
 "./assets/BackupPlace-DOnEHvnz.js",
 "./assets/BallparkDialog-Dx0QM4QU.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DHPaXfpY.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-B4y9TXmy.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-B561XrKT.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DIq7s86B.js",
 "./assets/CabinetDrawing-bBbmRIyd.js",
 "./assets/CabinetParts-aT72IuPr.js",
 "./assets/CadImport-B1m8kLz0.js",
 "./assets/CarveDialog-DmOV-hiq.js",
 "./assets/CheatSheet-DuPlIxB0.js",
 "./assets/CncPanel-D4AQHfLE.js",
 "./assets/CncQuoteDialog-DEBMUdZG.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-BWoJ2IPp.js",
 "./assets/CommandBox-CYf4Rh25.js",
 "./assets/CommunityPanel-DlrQX4D3.js",
 "./assets/CutListView-VhDT2QLY.js",
 "./assets/CutViewer-CdUl6PyV.js",
 "./assets/DrawerBoxPage-B2knpaMY.js",
 "./assets/DrawingSet-p0p_XSSL.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CFquAEnj.js",
 "./assets/FeatureMenu-D71kwXj2.js",
 "./assets/FitDialog-cITAAngN.js",
 "./assets/FixtureCard-Qo4mPfgV.js",
 "./assets/FridgePanelDialog-BgrAlbMM.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-iUNpOS8n.js",
 "./assets/HoodPage-CtKcJUmB.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-BVcbYAF_.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-QLN59g-z.js",
 "./assets/InteriorEditor-ULnIpy6U.js",
 "./assets/IslandBack-Bo1SDwZw.js",
 "./assets/JobDetailsBox-CFMmS3NT.js",
 "./assets/LabelSheets-Dbmxiujb.js",
 "./assets/MachineSetup-BRs-R4r3.js",
 "./assets/MatchOverlay-CEnR6prl.js",
 "./assets/MaterialSwap-Du1DjYrL.js",
 "./assets/MeasureRoom-CLXOWpQW.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BjbqbjHH.js",
 "./assets/MoneyViews-B8muAoTd.js",
 "./assets/NotComplete-UZFHoj4o.js",
 "./assets/OrdersView-pLmcsVxC.js",
 "./assets/PartPicture-TBHox7oZ.js",
 "./assets/PatternDialog-BipKhIra.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DxLMUwzM.js",
 "./assets/PurchasePanel-D54JqBFj.js",
 "./assets/QuoteDialog-_WodbzXg.js",
 "./assets/ReportDialog-UHZ3AjZM.js",
 "./assets/RevisionsPanel-Bn3hWakZ.js",
 "./assets/Room3D-1CnyC9C8.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-CDt_l-IF.js",
 "./assets/RoomPlan-B-bodGcg.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-c62BY78b.js",
 "./assets/SawPlanView-DqznMCtk.js",
 "./assets/SetUpCnc-D2ZZov2F.js",
 "./assets/ShapeCard-04HbEyIT.js",
 "./assets/ShapeMark-gdURQvce.js",
 "./assets/ShopDrawingsDialog-sG5vfgLb.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-BLTBDSj2.js",
 "./assets/ShortcutSheet-BDIebfEr.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DJxkwOSD.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BTnyfGWv.js",
 "./assets/TallDoorsDialog-DCqSEAg0.js",
 "./assets/WallEditor-DnrIXC1I.js",
 "./assets/WallElevation-BYhoGPG6.js",
 "./assets/WeekView-BQaF714y.js",
 "./assets/WhatYouMake-BCkPRhY4.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-Be2zP5IK.js",
 "./assets/assistant-GiENb2ov.js",
 "./assets/backupRun-D6kNIx34.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-BCAbhp-D.js",
 "./assets/bought-cabinets-CDQfEJCy.js",
 "./assets/brep-BEZsKVNE.js",
 "./assets/build-sheet-DaoHizgl.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CY1J1dNJ.js",
 "./assets/change-order-BVGDcNVX.js",
 "./assets/changelog--lRqLWw0.js",
 "./assets/cnc-B2bibO8g.js",
 "./assets/commands-BDmywJiF.js",
 "./assets/commands-BwmXXpJT.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CACzDPau.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BIMomNK7.js",
 "./assets/drawer-box-NIy_ZzNK.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-1giWPpJD.js",
 "./assets/engine-DrIzRxBq.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-CFXTm-vp.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-Bjnnsoez.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CPnbGSyl.js",
 "./assets/hood-builder-8LkZwHMS.js",
 "./assets/hoodParts-ts_RZqIC.js",
 "./assets/host-BaSiLv6R.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-BSVDtQSW.js",
 "./assets/interior-Cm4vDgV5.js",
 "./assets/island-back-DUoycdUF.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-C_iq_0G8.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-ibzbCAdT.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DN1chkau.js",
 "./assets/model-CIKk4ljf.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-D65cTjlJ.js",
 "./assets/on-cnc-CqmLyMLF.js",
 "./assets/outlinesOut-Ct_HkjQa.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-BCt_-t_l.js",
 "./assets/photos-CsI3rE5B.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BkBQuryK.js",
 "./assets/plugin-DBVnSXOt.js",
 "./assets/plugins-k5-OcuOf.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-B3fQQ_Ai.js",
 "./assets/price-book-BPSvHAHW.js",
 "./assets/priceBookStore-CnwfbgfA.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-Bkua4Tyh.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CVNd7WXu.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-B7RPxV5K.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-DX_yGn-V.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DtNct-0B.js",
 "./assets/shape-views-kwF61TiL.js",
 "./assets/sheets-DaFAZl60.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-Btn8j183.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DmzZQ3ZS.js",
 "./assets/sketchExport-CfozOr7Y.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-HdtJXfKJ.js",
 "./assets/syncRun-Cs5uyMAx.js",
 "./assets/syncStatus-kKcgx780.js",
 "./assets/template-B4Z27rZ3.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-BHxRMqQW.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DPMKm8bm.js",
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
