// CabinetCAD 0.7.167: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.167-70a383b2";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CR2ogctH.js",
 "./assets/AccessoryPicker-DEElBaA4.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-n3F8kRH7.js",
 "./assets/ArrangeTools-DT9IlMCj.js",
 "./assets/AssistantPanel-BwcMTxH1.js",
 "./assets/BackupPlace-Dxf6MhQH.js",
 "./assets/BallparkDialog-Cwc0SQyo.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CSPp_o_4.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CT2J899S.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-BYUQHHPQ.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-D69Omm6a.js",
 "./assets/CabinetDrawing-k5UvFGKF.js",
 "./assets/CabinetParts-DSuPMp9j.js",
 "./assets/CadImport-DK67_r7d.js",
 "./assets/CarveDialog-Cbi2MraZ.js",
 "./assets/CheatSheet-BtavNh-W.js",
 "./assets/CncPanel-BbICw5p0.js",
 "./assets/CncQuoteDialog-CVECTo-A.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-D09AX8LC.js",
 "./assets/CommandBox-BzV_cg0Z.js",
 "./assets/CommunityPanel-itj2Ufbr.js",
 "./assets/CutListView-JXlfbLpB.js",
 "./assets/CutViewer-DUCt4yij.js",
 "./assets/DrawerBoxPage-CnrCpwys.js",
 "./assets/DrawingSet-CeMeYWzw.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Ds0FIz9i.js",
 "./assets/FeatureMenu-CzTfCIVX.js",
 "./assets/FitDialog-BRR2216b.js",
 "./assets/FixtureCard-CK16E1g6.js",
 "./assets/FridgePanelDialog-Ju0TzLCY.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-D_A6qYyE.js",
 "./assets/HoodPage-CCHjY4n_.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-BOa53FWw.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-D3-NlOoT.js",
 "./assets/JobDetailsBox-D1EuDzXD.js",
 "./assets/LabelSheets-Ct58zQg8.js",
 "./assets/MachineSetup-DOiqckkD.js",
 "./assets/MatchOverlay-DG9iVhlv.js",
 "./assets/MaterialSwap-D0fKKGBD.js",
 "./assets/MeasureRoom-1g-_DOLa.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-KcOSMvYa.js",
 "./assets/MoneyViews-DGBz8PtB.js",
 "./assets/NotComplete-DCKsSQYL.js",
 "./assets/OrdersView-DsJv0WWW.js",
 "./assets/PartPicture-Cjtl_egJ.js",
 "./assets/PatternDialog-BAPLzndt.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DylCEVHP.js",
 "./assets/PurchasePanel-C6cJh0Ql.js",
 "./assets/QuoteDialog-D8jYqT4M.js",
 "./assets/ReportDialog-C1OY6hAo.js",
 "./assets/RevisionsPanel-DpjBo2BY.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-COsY8pCF.js",
 "./assets/RoomPanel-BSiNRJod.js",
 "./assets/RoomPlan-Cvdw40Bm.js",
 "./assets/RunSheets-DcKMnsMy.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BmTgntUX.js",
 "./assets/SetUpCnc-BSrIYs9J.js",
 "./assets/ShapeCard-BcWE7hmz.js",
 "./assets/ShapeMark-4WTMP5Zk.js",
 "./assets/ShopDrawingsDialog-B8d1QHuv.js",
 "./assets/ShopFloor-D_Qle_qZ.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-Dm7iTcbo.js",
 "./assets/SignOffDialog-BPEJrawb.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-ZQUtZy3I.js",
 "./assets/TallDoorsDialog-CI9W9dbA.js",
 "./assets/WallEditor-DC6Fewou.js",
 "./assets/WallElevation-fvPb__-T.js",
 "./assets/WeekView-CGPyK61i.js",
 "./assets/WhatYouMake-DPO1HHb2.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BNDhHkho.js",
 "./assets/backupRun-bqm3MLUj.js",
 "./assets/bad-spots-CQ13mpSq.js",
 "./assets/brep-BDjXwI4e.js",
 "./assets/build-sheet-srCPIX_D.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-D8V6w158.js",
 "./assets/change-order-CwD6IlC4.js",
 "./assets/changelog-B6svP4Gr.js",
 "./assets/cnc-DNdwtAQg.js",
 "./assets/commands-C3T0Ccie.js",
 "./assets/commands-Ct0wEtom.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-Cy1w-cRU.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BLS72gCk.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-XuY69RvA.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Cqw4jmJ8.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-PBjEWL-b.js",
 "./assets/index-BC2zhgMN.js",
 "./assets/index-CePtevQ4.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-CjyesX7G.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CaVvst3t.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-Cw0727IH.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-BuLOy9n-.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-BLW68mWp.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-Cq7DAyM-.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-C8MmmGj5.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-kaoOLIRG.js",
 "./assets/plugins-CJDCtkt0.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-FxNZqTIo.js",
 "./assets/price-book-Bzv6COSq.js",
 "./assets/priceBookStore-DA2GdIso.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CjGeOQz4.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-CDh48Sk-.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-BzUTV3D_.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-BvHYvWps.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-qfLjPMKH.js",
 "./assets/sketchExport-C3v79j7Q.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-i4AoSd9u.js",
 "./assets/syncRun-DkTCFI-t.js",
 "./assets/syncStatus-DoaQL78O.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-C75Dx5zu.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-1ENECb0V.js",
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
