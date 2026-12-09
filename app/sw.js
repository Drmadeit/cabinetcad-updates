// CabinetCAD 0.7.106: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.106-265c3d91";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-D50Gly_o.js",
 "./assets/AccessoryPicker-BrdamZDV.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BNPO74uG.js",
 "./assets/ArrangeTools-N8vSUy-n.js",
 "./assets/AssistantPanel-mirRowu4.js",
 "./assets/BackupPlace-nPyEYtcg.js",
 "./assets/BallparkDialog-UnPemHyY.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-m8FDhWRI.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-D55fLXth.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-iKheTk4K.js",
 "./assets/BuiltInDialog-BOV_o0dM.js",
 "./assets/CabinetDrawing-ChqTVT_Q.js",
 "./assets/CabinetParts-Bhd0EG4J.js",
 "./assets/CadImport-DFK1M7Fx.js",
 "./assets/CarveDialog-KkKSAm1S.js",
 "./assets/CheatSheet-r8p7WNPu.js",
 "./assets/CncPanel-B1pCqND9.js",
 "./assets/CncQuoteDialog-BfKiuYH0.js",
 "./assets/CommandBox-CMAm_yB9.js",
 "./assets/CommunityPanel-D___M9Kd.js",
 "./assets/CutListView-C6B_ctTb.js",
 "./assets/CutViewer-CTcSU4qk.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-CcK4p8Q7.js",
 "./assets/DrawingSet-Dw5Jz11W.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-mLPgkItq.js",
 "./assets/FeatureMenu-DNQQ52pm.js",
 "./assets/FitDialog-pdx_Ydl7.js",
 "./assets/FixtureCard-PM7PwH0I.js",
 "./assets/FridgePanelDialog-DcstrqaJ.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CzlmdvI-.js",
 "./assets/HoodPage-BeoDd8Pv.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DUPNzRdP.js",
 "./assets/InteriorEditor-BlFMuZkV.js",
 "./assets/JobDetailsBox-CYIU5czH.js",
 "./assets/LabelSheets-BUaUvda0.js",
 "./assets/MachineSetup-CRmJvoBA.js",
 "./assets/MatchOverlay-BuEAc0aa.js",
 "./assets/MaterialSwap-D6tFaJNV.js",
 "./assets/MeasureRoom-C6vQ-U4y.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-ACjgWdMp.js",
 "./assets/MoneyViews-BEWp73FT.js",
 "./assets/NotComplete-BXaAlj_B.js",
 "./assets/OrdersView-Cr4K8fSH.js",
 "./assets/PartPicture-PUpu9eqS.js",
 "./assets/PatternDialog-xOcL544w.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CyIDSVay.js",
 "./assets/PurchasePanel-BFKGgo2n.js",
 "./assets/QuoteDialog-D1teZZLX.js",
 "./assets/ReportDialog-CUv_NuP1.js",
 "./assets/RevisionsPanel-cRvN4CAM.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DsCv2KjR.js",
 "./assets/RoomPanel-CPVSrOER.js",
 "./assets/RoomPlan-Z81D00Yp.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-brdckQT8.js",
 "./assets/SawPlanView-Ct8H9ZT0.js",
 "./assets/SetUpCnc-DjeeUIxJ.js",
 "./assets/ShapeCard-BQp72R42.js",
 "./assets/ShapeMark-DXtNsCcv.js",
 "./assets/ShopDrawingsDialog-zHnfjugQ.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShopFloor-PWAlCI63.js",
 "./assets/ShortcutSheet-CluMQl8b.js",
 "./assets/SignOffDialog-BAWniJw2.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-toYA6uGa.js",
 "./assets/TallDoorsDialog-C2F000td.js",
 "./assets/WallEditor-BsfhEJNx.js",
 "./assets/WallElevation-BPKQqzDo.js",
 "./assets/WeekView-BrJPV8Uh.js",
 "./assets/WhatYouMake-BY0GxFaJ.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-0XosWMJN.js",
 "./assets/backupRun-CGgWJf5y.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-Ba8ZaH2n.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-GJ-lITLh.js",
 "./assets/change-order-DoLOGqNB.js",
 "./assets/changelog-CXQA_xJd.js",
 "./assets/cnc-z7bozdVS.js",
 "./assets/commands-C3T0Ccie.js",
 "./assets/commands-C4EzJIP7.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-BXMpYqSr.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BLS72gCk.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-CTe84Qvx.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BnMe5JiH.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-BTekxfF5.js",
 "./assets/index-BUVYIHRJ.css",
 "./assets/index-fIdqs8gv.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-CE96yDOB.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CgnOdmQ4.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-DcMEXBTp.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DIZmflHI.js",
 "./assets/outlinesOut-DcHXraOB.js",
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
 "./assets/plugins-BclBZoBE.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BiJiOvot.js",
 "./assets/price-book-H4a0Duvd.js",
 "./assets/priceBookStore-C6TTDWMD.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CYedDTxp.js",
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
 "./assets/shopViews-D6SYLqig.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-y04h71IU.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-sz0mc5pD.js",
 "./assets/syncRun-SepzqJs7.js",
 "./assets/syncStatus-CVui7P-3.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-C5Tdkdt-.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CNDXKeS7.js",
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
