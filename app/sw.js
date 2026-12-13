// CabinetCAD 0.7.173: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.173-05c32be0";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-hMbbNZ7a.js",
 "./assets/AccessoryPicker-CbqppCeY.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-7XeiDCTQ.js",
 "./assets/ArrangeTools-D5ZkPjPo.js",
 "./assets/AssistantPanel-CQqixozg.js",
 "./assets/BackupPlace-BWLtMt5f.js",
 "./assets/BallparkDialog-CLX7VyLQ.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DB9eDr5G.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BPlt-pBz.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Dxh6DVT3.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BMKmSNdq.js",
 "./assets/CabinetDrawing-Ba8JnTwV.js",
 "./assets/CabinetParts-CH6AraGS.js",
 "./assets/CadImport-B9a3vrlR.js",
 "./assets/CarveDialog-BMbZHCVN.js",
 "./assets/CheatSheet-wbqR1JTN.js",
 "./assets/CncPanel-dsOAFfhw.js",
 "./assets/CncQuoteDialog-BYuLINkk.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-BG14RXhK.js",
 "./assets/CommandBox-MxpDrhs0.js",
 "./assets/CommunityPanel-jfWL-fpj.js",
 "./assets/CutListView-CZ00Rxth.js",
 "./assets/CutViewer-Bx_k59pD.js",
 "./assets/DrawerBoxPage-KuUOOWDJ.js",
 "./assets/DrawingSet-C-rkPBYB.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CeuQQjWx.js",
 "./assets/FeatureMenu-BXPDZ5Oc.js",
 "./assets/FitDialog-Bti22-op.js",
 "./assets/FixtureCard-BGf-YUIv.js",
 "./assets/FridgePanelDialog-v-JcLvea.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DFzZDJ_P.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-apErH1Li.js",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DeeyBboW.js",
 "./assets/InteriorEditor-B2ZuDXQ5.js",
 "./assets/JobDetailsBox-D9vNxlJQ.js",
 "./assets/LabelSheets-BxJPiU2Z.js",
 "./assets/MachineSetup-nOPY52tu.js",
 "./assets/MatchOverlay-BPSj0pUX.js",
 "./assets/MaterialSwap-CAYn0PlL.js",
 "./assets/MeasureRoom-B9lTv665.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DKpRFIUB.js",
 "./assets/MoneyViews-Bz0un6-8.js",
 "./assets/NotComplete-7zHdk5Ez.js",
 "./assets/OrdersView-CsWwwax7.js",
 "./assets/PartPicture-D_0oWU7y.js",
 "./assets/PatternDialog-DFIbEzxR.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DEB0Edrb.js",
 "./assets/PurchasePanel-lzaZcBmJ.js",
 "./assets/QuoteDialog-DBnOY-3E.js",
 "./assets/ReportDialog-zNymF4OM.js",
 "./assets/RevisionsPanel-B1CSQLQZ.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CGqRvWWH.js",
 "./assets/RoomPanel-C0Pn1vgP.js",
 "./assets/RoomPlan-CExfeewT.js",
 "./assets/RunSheets-CuMJ-U1X.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DuM8dWpq.js",
 "./assets/SetUpCnc-DzCrG5ko.js",
 "./assets/ShapeCard-FY6JkEJ4.js",
 "./assets/ShapeMark-D8C9dVJt.js",
 "./assets/ShopDrawingsDialog-CwnoqjHK.js",
 "./assets/ShopFloor-CF3Krm_8.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-BJTgU35c.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CVaqY5u4.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BNe2T_d-.js",
 "./assets/TallDoorsDialog-DESwzkVc.js",
 "./assets/WallEditor-BPvzvK2T.js",
 "./assets/WallElevation-4FexGjkh.js",
 "./assets/WeekView-BPoxiMBp.js",
 "./assets/WhatYouMake-DeINE3Mu.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-CCQvEeKG.js",
 "./assets/backupRun-DR7MZMCJ.js",
 "./assets/bad-spots-CYCmnuhl.js",
 "./assets/brep-CdxJa4mI.js",
 "./assets/build-sheet-C4np1E1-.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-Di64UBbN.js",
 "./assets/change-order-BpVyZbJu.js",
 "./assets/changelog-1lXEDSbq.js",
 "./assets/cnc-CS4TJOzt.js",
 "./assets/commands-BMn07ILQ.js",
 "./assets/commands-B_WcGZa3.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-DqVuPDwh.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DGmPBPXY.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-CjkSYGr_.js",
 "./assets/engine-Bpei4RrG.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-Cgs7ZWBY.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CGmQMt2r.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-C5JDFTrB.js",
 "./assets/index-BObdwG6Q.css",
 "./assets/index-BQ3kOYbA.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-ByhVyiqc.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CGhv6PRc.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-lLXWUTLt.js",
 "./assets/model-BQ8yMqsD.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-C_hR64h4.js",
 "./assets/outlinesOut-I_i2XxHl.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-D5Wx_i4E.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-BjHmT-M5.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BH8E8P5J.js",
 "./assets/plugins-ZK_CfTF0.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Y3U5V4EN.js",
 "./assets/price-book-VaV1VJdd.js",
 "./assets/priceBookStore-BCw3recL.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Bqx1wT1c.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-D8Ihv8g-.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-DJV8khuF.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-DtFhT-7N.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BaoJBymP.js",
 "./assets/sketchExport-DghnZol3.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CSg1Uo2q.js",
 "./assets/syncRun-iK8oaJxU.js",
 "./assets/syncStatus-DDcg8tI6.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-C4ehmA1B.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DyyWtBnk.js",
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
