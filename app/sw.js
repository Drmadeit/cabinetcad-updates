// CabinetCAD 0.7.34: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.34-9bf31921";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CQACDL4S.js",
 "./assets/AccessoryPicker-NA2RNHRo.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-D7-3ephl.js",
 "./assets/ArrangeTools-OQoBJalo.js",
 "./assets/AssistantPanel-Dk_8qdRZ.js",
 "./assets/BackupPlace-C0UmWopA.js",
 "./assets/BallparkDialog-BgIe-llR.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-C_qo96FG.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CkVLuQLx.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-P5JOyuMX.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BqjjrBj3.js",
 "./assets/CabinetDrawing-DRlpQv08.js",
 "./assets/CabinetParts-B0MWgI3u.js",
 "./assets/CadImport-CsD-JhOy.js",
 "./assets/CarveDialog-DBCMxZNp.js",
 "./assets/CheatSheet-DUPbE48i.js",
 "./assets/CncPanel-BiAKeIqQ.js",
 "./assets/CncQuoteDialog-Df0wQDMs.js",
 "./assets/CommandBox-ByOtecqJ.js",
 "./assets/CommunityPanel-B8AIY_Fg.js",
 "./assets/CutListView-D6AyZ8-n.js",
 "./assets/CutViewer-ByxtfHb2.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-DBUNOlGl.js",
 "./assets/DrawingSet-MgscFe0A.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DZm_HjkL.js",
 "./assets/FeatureMenu-BUnjzBTJ.js",
 "./assets/FitDialog-DuoNrV1_.js",
 "./assets/FixtureCard-gFzwXpXa.js",
 "./assets/FridgePanelDialog-CZj2oGnF.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CTjOnT9B.js",
 "./assets/HoodPage-CBTOgp6T.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-D0CcNakS.js",
 "./assets/InstallPacket-BaxKpiii.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-B90NiQte.js",
 "./assets/JobDetailsBox-Ci_YPNbH.js",
 "./assets/LabelSheets-CXDXuI1S.js",
 "./assets/MachineSetup-Bv4sGqqP.js",
 "./assets/MatchOverlay-CdzGEc8R.js",
 "./assets/MaterialSwap-0ZZ_QVlM.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-boyDNZ_E.js",
 "./assets/Model3D-BeaYYVJ5.js",
 "./assets/MoneyViews-BZc0UQbA.js",
 "./assets/NotComplete-B0aCX6_Q.js",
 "./assets/OrdersView-Ck-UDu0t.js",
 "./assets/PartPicture-BDCIvn-0.js",
 "./assets/PatternDialog-B0VuG0bj.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DuFRKnAe.js",
 "./assets/PurchasePanel-k8AJBUnv.js",
 "./assets/QuoteDialog-DigaBwjA.js",
 "./assets/ReportDialog-BA1vo_v4.js",
 "./assets/RevisionsPanel-DCRYwS23.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-slYUP4_Y.js",
 "./assets/RoomPanel-DpIn4gxr.js",
 "./assets/RoomPlan-CsKSv6uG.js",
 "./assets/RunSheets-N-WcbX-O.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DXkC7Vks.js",
 "./assets/SetUpCnc-D5tauMAT.js",
 "./assets/ShapeCard-CENu2dXG.js",
 "./assets/ShapeMark-ZOs6HZrb.js",
 "./assets/ShopDrawingsDialog-D5JATTql.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShopFloor-bLf-e2ht.js",
 "./assets/ShortcutSheet-CW_YBQvS.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-Tg2_R23t.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-B__9Qsys.js",
 "./assets/TallDoorsDialog-BF7k2FBT.js",
 "./assets/WallEditor-BrPo6MLM.js",
 "./assets/WallElevation-rBjeVuGi.js",
 "./assets/WeekView-BsMcXbcf.js",
 "./assets/WhatYouMake-Mqj8Fpmh.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-DJxoyzrU.js",
 "./assets/backupRun-BcPP5q9D.js",
 "./assets/bad-spots-D5BjbLmw.js",
 "./assets/brep-CWQhZk3S.js",
 "./assets/build-sheet-DhK58tdY.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-B-_S68W5.js",
 "./assets/change-order-Ct3PiZmF.js",
 "./assets/changelog-BArc6_MG.js",
 "./assets/cnc-Ci95fIm2.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/commands-D6c57faM.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-CTQPEOgU.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DW5msqnH.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-1RCPwfkP.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-oc3fTgV_.js",
 "./assets/hood-builder-5YpV59-i.js",
 "./assets/hoodParts-S8mmW-YG.js",
 "./assets/index-BRVcBXX0.js",
 "./assets/index-CnsU26oS.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-D17_WAmm.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-B214C4WZ.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-BScLcK68.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-Dgp8rLnu.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-L6o-Dyq1.js",
 "./assets/pattern-C9Gj9oNG.js",
 "./assets/photos-D3iryZzw.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-f6EG5ztt.js",
 "./assets/plugins-B9uFcq4F.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CTM0J3kA.js",
 "./assets/price-book-C05hAByE.js",
 "./assets/priceBookStore-CyPzIlOm.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CHqzSCA6.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-ld4X1VXE.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-LHgtmPLt.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-Byh_EHe0.js",
 "./assets/sketchExport-VIZ2EwHZ.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CtCy111H.js",
 "./assets/syncRun-BZIPD7SM.js",
 "./assets/syncStatus-BmppxdCL.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-skjAKt9P.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CNpwGBHK.js",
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
