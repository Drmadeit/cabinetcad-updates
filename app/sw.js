// CabinetCAD 0.7.365: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.365-1aab1c69";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-1WJJ_TSj.js",
 "./assets/AccessoryPicker-60Fk3Vhm.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BD36ZRPO.js",
 "./assets/ArrangeTools-BPAfjTK5.js",
 "./assets/AssistantPanel-BOxy7Ln8.js",
 "./assets/BackupPlace-C5hi5HKK.js",
 "./assets/BallparkDialog-BhipQYRV.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DqoAEIhF.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DkaHCr-F.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BlDanEwu.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DAj3AfkU.js",
 "./assets/CabinetDrawing-CvGKnUN1.js",
 "./assets/CabinetParts-m1a3VasG.js",
 "./assets/CadImport-KvOfXPZU.js",
 "./assets/CarveDialog-y-ed_Dh-.js",
 "./assets/CheatSheet-C88IRMpp.js",
 "./assets/CncPanel-FZ8_G9ai.js",
 "./assets/CncQuoteDialog-BZDbD732.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-lIM06Zjy.js",
 "./assets/CommandBox-C6tuaP-F.js",
 "./assets/CommunityPanel-CSfmseZN.js",
 "./assets/CutListView-DcLXk6ml.js",
 "./assets/CutViewer-pRcLgJf3.js",
 "./assets/DrawerBoxPage-C3Ir3i7D.js",
 "./assets/DrawingSet-DDaMjYM0.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BKddC2O5.js",
 "./assets/FeatureMenu-wPg8A6zI.js",
 "./assets/FitDialog-BfQHD7OI.js",
 "./assets/FixtureCard-ueMYBVwq.js",
 "./assets/FridgePanelDialog-BAPlcaZv.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DKizSbz6.js",
 "./assets/HoodPage-CYpHddVO.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-Cm9h_-Zd.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-upQ7aB41.js",
 "./assets/InteriorEditor-B-dYA9PI.js",
 "./assets/IslandBack-KElqksby.js",
 "./assets/JobDetailsBox-Sa4bDWM6.js",
 "./assets/LabelSheets-CLd_yF-a.js",
 "./assets/MachineSetup-CH14-vN7.js",
 "./assets/MatchOverlay-Cft8ezm1.js",
 "./assets/MaterialSwap-DkE-Gq1w.js",
 "./assets/MeasureRoom-CDLorTXK.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-dmHSaa7x.js",
 "./assets/MoneyViews-XwTfjYoJ.js",
 "./assets/NotComplete-CA4HU0Gk.js",
 "./assets/OrdersView-DfyoigtL.js",
 "./assets/PartPicture-BE4E7g-b.js",
 "./assets/PatternDialog-B0jD7qQe.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-D4gtq5hd.js",
 "./assets/PurchasePanel-CDNMyZA4.js",
 "./assets/QuoteDialog-D2yDmjGP.js",
 "./assets/ReportDialog-BploYOq8.js",
 "./assets/RevisionsPanel-CBAO8W4J.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-P3jvFMn_.js",
 "./assets/RoomPanel-DvQv0CD5.js",
 "./assets/RoomPlan-BH0FM1PE.js",
 "./assets/RunSheets-DORvvB2C.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CAVhgj-i.js",
 "./assets/SetUpCnc-BGQsLbef.js",
 "./assets/ShapeCard-DelZjM6e.js",
 "./assets/ShapeMark-E3v0_ZOU.js",
 "./assets/ShopDrawingsDialog-CjTM-zkF.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-BRSLAYoH.js",
 "./assets/ShortcutSheet-C0kzrRjo.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CDZKlmTs.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-1G9YDB3-.js",
 "./assets/TallDoorsDialog-DA_W7sjv.js",
 "./assets/WallEditor-IsoVFYQE.js",
 "./assets/WallElevation-CSKdS8gu.js",
 "./assets/WeekView-CvwJpnNl.js",
 "./assets/WhatYouMake-B42-GW7g.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-DuQgYVvn.js",
 "./assets/assistant-8dgZufi5.js",
 "./assets/backupRun-Cm5xvDCs.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-Bg6pabCj.js",
 "./assets/bought-cabinets-D74yoHqD.js",
 "./assets/brep-Da73yCqr.js",
 "./assets/build-sheet-C-T5jmux.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CDmwI-Sz.js",
 "./assets/change-order-BNMj2MHB.js",
 "./assets/changelog-CTRPj41q.js",
 "./assets/cnc-Cj-8jSLY.js",
 "./assets/commands-CBXeKrJ5.js",
 "./assets/commands-W90gXqwF.js",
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
 "./assets/drawnStockNow-B2USXQ0q.js",
 "./assets/engine-CmC_RwQJ.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-Crz-WP9r.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BeB_2N3v.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DH6FvsAB.js",
 "./assets/hood-builder-DMe6Wr3r.js",
 "./assets/hoodParts-M1kJv6TO.js",
 "./assets/host-5K-sCceP.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-D-r9waC0.js",
 "./assets/interior-Dn9H1Y34.js",
 "./assets/island-back-Ch0aqQ2P.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-B4as8nqR.js",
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
 "./assets/node.browser-DOUkNK7X.js",
 "./assets/on-cnc-BS28GTPB.js",
 "./assets/outlinesOut-BURFuPYG.js",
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
 "./assets/plugin-DrrjPGWR.js",
 "./assets/plugins-DDpcgL6f.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DcakAOMl.js",
 "./assets/price-book-CXJ-w6c7.js",
 "./assets/priceBookStore-CKZOXu1K.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-BX7Iv5C8.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-4-5h8mF1.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BzEh8h3D.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-DivooI6h.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-uMjjjxQP.js",
 "./assets/sheets-5qHaVnn7.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DxDILyww.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-sv0ZDR6J.js",
 "./assets/sketchExport-BCyJVqcU.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BvzpjU1q.js",
 "./assets/syncRun-Bv48GIXY.js",
 "./assets/syncStatus-Dydvg2nw.js",
 "./assets/template-Dp88jfJS.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-BdIqvUCf.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BYhbRsBN.js",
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
