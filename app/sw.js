// CabinetCAD 0.7.192: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.192-2fd827cf";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-ClxDxR65.js",
 "./assets/AccessoryPicker-BVDQA9nx.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-Cp0I1Ehc.js",
 "./assets/ArrangeTools-D-V-TgVT.js",
 "./assets/AssistantPanel-CDT1yy6Y.js",
 "./assets/BackupPlace-CmwMxHmM.js",
 "./assets/BallparkDialog-DB5--IA4.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CxVIOFw-.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BC8Arr-3.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CbHL8spk.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CVUN9ixG.js",
 "./assets/CabinetDrawing-C2cw5bGt.js",
 "./assets/CabinetParts-D4RQ-L9x.js",
 "./assets/CadImport-DzIRlzmG.js",
 "./assets/CarveDialog-CT8kRXYV.js",
 "./assets/CheatSheet-yQtb2DFu.js",
 "./assets/CncPanel-CY-ZJ3gH.js",
 "./assets/CncQuoteDialog-B_AXX6tn.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DuYWm71_.js",
 "./assets/CommandBox-DhHGgM3N.js",
 "./assets/CommunityPanel-BAKu-qvF.js",
 "./assets/CutListView-DQLkKMuN.js",
 "./assets/CutViewer-gZqqN3OK.js",
 "./assets/DrawerBoxPage-Nuxpuvgu.js",
 "./assets/DrawingSet-nFcslPIu.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DCroNJ67.js",
 "./assets/FeatureMenu-s93L3jIW.js",
 "./assets/FitDialog-Cy6xO_t6.js",
 "./assets/FixtureCard-BlS3BoHl.js",
 "./assets/FridgePanelDialog-BShA2esl.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DcmbAYwK.js",
 "./assets/HoodPage-BRcPbpFG.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-CP6WrWVF.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-BZtfiwsR.js",
 "./assets/JobDetailsBox-DnvTTTqg.js",
 "./assets/LabelSheets-D1my0xin.js",
 "./assets/MachineSetup-BPID1Nwm.js",
 "./assets/MatchOverlay-YKfC6MYQ.js",
 "./assets/MaterialSwap-Cj9W8aEZ.js",
 "./assets/MeasureRoom-CEvJOqKY.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BJgSBK4f.js",
 "./assets/MoneyViews-BgzDhl4D.js",
 "./assets/NotComplete-BStvgOnJ.js",
 "./assets/OrdersView-BLdtfqOG.js",
 "./assets/PartPicture-Dw07RFvi.js",
 "./assets/PatternDialog-DH-6u0u1.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-kKf8IhZx.js",
 "./assets/PurchasePanel-D08lfqxt.js",
 "./assets/QuoteDialog-DmtX3G0Y.js",
 "./assets/ReportDialog-C1o9Y48r.js",
 "./assets/RevisionsPanel-towOH24e.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CgU-A9N0.js",
 "./assets/RoomPanel-DVD2a1ON.js",
 "./assets/RoomPlan-DDaoj-vj.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-cXZZfXDT.js",
 "./assets/SawPlanView-DCYWUQSO.js",
 "./assets/SetUpCnc-CSk5HfxC.js",
 "./assets/ShapeCard-BTVpjKe7.js",
 "./assets/ShapeMark-DBBFxCS7.js",
 "./assets/ShopDrawingsDialog-QmJZyI4z.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-yOc7ypvZ.js",
 "./assets/ShortcutSheet-BnMdhRQk.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CM_XcJ7s.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BqkvxKaU.js",
 "./assets/TallDoorsDialog-DB0cC63v.js",
 "./assets/WallEditor-D2_1E353.js",
 "./assets/WallElevation-CNWO5NAf.js",
 "./assets/WeekView-CP60TSqR.js",
 "./assets/WhatYouMake-CjmA1Ril.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-nixPE-3_.js",
 "./assets/backupRun-Cnaviwro.js",
 "./assets/bad-spots-CYCmnuhl.js",
 "./assets/brep-CdxJa4mI.js",
 "./assets/build-sheet-BFTfsocc.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CEwE9XZs.js",
 "./assets/change-order-DKoTUOlq.js",
 "./assets/changelog-Cv32T88v.js",
 "./assets/cnc-Be-9fQoH.js",
 "./assets/commands-BJq_dWtL.js",
 "./assets/commands-wnfsJ41U.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CBnLaxJa.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DGmPBPXY.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-r6ru0To7.js",
 "./assets/engine-Bpei4RrG.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-Cgs7ZWBY.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DrEq2gym.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-DLT-4nNb.js",
 "./assets/index-BAWNojlU.js",
 "./assets/index-BObdwG6Q.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-fftCdos9.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DdTHQ5FB.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-CKRemB8c.js",
 "./assets/model-B7OQFfPe.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-j5FeoqM-.js",
 "./assets/outlinesOut-CjTDsiVD.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-D5Wx_i4E.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-BjHmT-M5.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BH8E8P5J.js",
 "./assets/plugins-DKTNzvKr.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Dm9Zku_j.js",
 "./assets/price-book-BRwZYzVD.js",
 "./assets/priceBookStore-BymGpLWc.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BDJR7NVY.js",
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
 "./assets/shopViews-DJUmSw-H.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BaoJBymP.js",
 "./assets/sketchExport-nGmyJbPs.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-C_5GkPCQ.js",
 "./assets/syncRun-17BElgLa.js",
 "./assets/syncStatus-D_lxW4wx.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-BtrshVuA.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-C1a4LyY2.js",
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
