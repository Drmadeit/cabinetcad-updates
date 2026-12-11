// CabinetCAD 0.7.137: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.137-fed3dd18";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-DyEriZlC.js",
 "./assets/AccessoryPicker-CFKLQEzB.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BTA02ffF.js",
 "./assets/ArrangeTools-uYsFdNy6.js",
 "./assets/AssistantPanel-CatxCIp_.js",
 "./assets/BackupPlace-DJsF3teU.js",
 "./assets/BallparkDialog-BDCCk7SH.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CB9BflDM.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CrQeB4Y-.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-DDBNUVBi.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DORh-roD.js",
 "./assets/CabinetDrawing-CNgYsy_m.js",
 "./assets/CabinetParts-CX2Vb6SR.js",
 "./assets/CadImport-DXGmKlwv.js",
 "./assets/CarveDialog-Cp64tMmO.js",
 "./assets/CheatSheet-DrVYm6Hj.js",
 "./assets/CncPanel-DlmdrAi3.js",
 "./assets/CncQuoteDialog-DdA7l5GC.js",
 "./assets/CommandBox-BXsC9kMt.js",
 "./assets/CommunityPanel-hrUncm_x.js",
 "./assets/CutListView-CoZyumYt.js",
 "./assets/CutViewer-CegC94Zv.js",
 "./assets/DrawerBoxPage-BwVP45kc.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-DfdxuhMs.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Px0i_bDn.js",
 "./assets/FeatureMenu-CeDSsMsk.js",
 "./assets/FitDialog-DlxcNWgP.js",
 "./assets/FixtureCard-LKqa9Csu.js",
 "./assets/FridgePanelDialog-CV7NgB8h.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-Bv9Mo24T.js",
 "./assets/HoodPage-BC60VyYD.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-CD_tw_Qq.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-C9VFmeEI.js",
 "./assets/JobDetailsBox-Dh-sWeKH.js",
 "./assets/LabelSheets-41JscO9F.js",
 "./assets/MachineSetup--UL8jjol.js",
 "./assets/MatchOverlay-CZqHByrS.js",
 "./assets/MaterialSwap-CJOXjh02.js",
 "./assets/MeasureRoom-HBOCMEo3.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DEr-0and.js",
 "./assets/MoneyViews-CpxfJxLQ.js",
 "./assets/NotComplete-nvkeSPzh.js",
 "./assets/OrdersView-GGJNU3ZR.js",
 "./assets/PartPicture-C_F6Pk-8.js",
 "./assets/PatternDialog-CiT7tCgQ.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-uk0KIm51.js",
 "./assets/PurchasePanel-b28GZy0Z.js",
 "./assets/QuoteDialog-Btvo7Awh.js",
 "./assets/ReportDialog-CYI0c0QD.js",
 "./assets/RevisionsPanel-cVp1Nl0J.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-Duy0qhhC.js",
 "./assets/RoomPanel-DjDQy6rT.js",
 "./assets/RoomPlan-CdRodY9j.js",
 "./assets/RunSheets-Dz4HIDBX.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BGgCJZ6e.js",
 "./assets/SetUpCnc-CPg_hpfi.js",
 "./assets/ShapeCard-Pk343Lpl.js",
 "./assets/ShapeMark-CyxbRXC4.js",
 "./assets/ShopDrawingsDialog-C3XRCXOZ.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShopFloor-yDZ_lKZv.js",
 "./assets/ShortcutSheet-Eq34C-_4.js",
 "./assets/SignOffDialog-BTUmXWre.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-ByePNgjc.js",
 "./assets/TallDoorsDialog-DTa-EmoP.js",
 "./assets/WallEditor-BZ7QtAFj.js",
 "./assets/WallElevation-B7Yt7kVT.js",
 "./assets/WeekView-C-l2b-aj.js",
 "./assets/WhatYouMake-DpOKFjrG.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-C07FEgNZ.js",
 "./assets/backupRun-CZ8a7T4C.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-BnDA_Phe.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CxI0geiZ.js",
 "./assets/change-order-CplZWDrF.js",
 "./assets/changelog-CCmPeYur.js",
 "./assets/cnc-Bt-93SjN.js",
 "./assets/commands-C3T0Ccie.js",
 "./assets/commands-Du3UU5by.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-B_pZxELa.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BLS72gCk.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-cBW9n5Zn.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DafVeAVu.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-CT0VPxhQ.js",
 "./assets/index-BnYf91Ss.css",
 "./assets/index-D3DFFrP_.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BSdYsA9c.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BsuKH7if.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-ChLw1o0V.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-3DeTw3FQ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-VS2FV9oi.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-BU2WJqLu.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-C8MmmGj5.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-kaoOLIRG.js",
 "./assets/plugins-DxVZT4k6.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-B6N2a4Gs.js",
 "./assets/price-book-CuTvfbl0.js",
 "./assets/priceBookStore-Bu7p8X83.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-xQkmJCqq.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-CDh48Sk-.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-BGEt2TV6.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-ZpUBXmIl.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-CCnZA7O_.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Bw8R8zDQ.js",
 "./assets/syncRun-Cz_CEoAc.js",
 "./assets/syncStatus-DCjBOdgQ.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-hTwxLydT.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-tV8UTaZ5.js",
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
