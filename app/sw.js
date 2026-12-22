// CabinetCAD 0.7.342: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.342-2208e5dd";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-B8I5HLqG.js",
 "./assets/AccessoryPicker-D2JVIEzN.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DcyPBSnB.js",
 "./assets/ArrangeTools-KC7_7fTp.js",
 "./assets/AssistantPanel-DGHlKXV6.js",
 "./assets/BackupPlace-DJUZqF4P.js",
 "./assets/BallparkDialog-CUm1fS-C.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Du3Slnih.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BKmm4TQB.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-D5MNM7t1.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BRy-j5HG.js",
 "./assets/CabinetDrawing-ZEFdKhpl.js",
 "./assets/CabinetParts-DFJTzIPS.js",
 "./assets/CadImport-CLM9L00j.js",
 "./assets/CarveDialog-CMIQkGLD.js",
 "./assets/CheatSheet-DpOxKbPY.js",
 "./assets/CncPanel-Bd4yKSbb.js",
 "./assets/CncQuoteDialog-9mPxhTI4.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-l7ERS1HK.js",
 "./assets/CommandBox-CZrHX4h2.js",
 "./assets/CommunityPanel-DiKkX2mD.js",
 "./assets/CutListView-CzmjuD7v.js",
 "./assets/CutViewer-Czhk7lLK.js",
 "./assets/DrawerBoxPage-LcUkl6y6.js",
 "./assets/DrawingSet-D6LYgX32.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DW-aog96.js",
 "./assets/FeatureMenu-BPzB9_96.js",
 "./assets/FitDialog-CGGlXCJC.js",
 "./assets/FixtureCard-CCpN1uFZ.js",
 "./assets/FridgePanelDialog-DeVpjjVz.js",
 "./assets/HardwarePicker-BKgve7w5.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-C87boHRL.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-CKB4XPu6.js",
 "./assets/InstallPacket-BmTlOnUK.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-kp_6kr5_.js",
 "./assets/IslandBack-CaUy39v4.js",
 "./assets/JobDetailsBox-Fn4IF_PG.js",
 "./assets/LabelSheets-BrD1cyaB.js",
 "./assets/MachineSetup-BPw3GDfI.js",
 "./assets/MatchOverlay-DH4a7C36.js",
 "./assets/MaterialSwap-B7s2J2_k.js",
 "./assets/MeasureRoom-CjFZhW2i.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BxDG8Xl-.js",
 "./assets/MoneyViews-DyPzuPq2.js",
 "./assets/NotComplete-C2nSL_ID.js",
 "./assets/OrdersView-_0VwLanM.js",
 "./assets/PartPicture-BUJHjaz6.js",
 "./assets/PatternDialog-BdXisIxu.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-D1bY6X6j.js",
 "./assets/PurchasePanel-DC5dGfqf.js",
 "./assets/QuoteDialog-zxiMC2Ul.js",
 "./assets/ReportDialog-DpnhKoCE.js",
 "./assets/RevisionsPanel-sioxQTmJ.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-ddUlDMcf.js",
 "./assets/RoomPanel-CcyIqr5h.js",
 "./assets/RoomPlan-DP1J-yAJ.js",
 "./assets/RunSheets-1PgUqB9U.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-ChXh5RNP.js",
 "./assets/SetUpCnc-CVtBYH27.js",
 "./assets/ShapeCard-B3B6gvg-.js",
 "./assets/ShapeMark-Cpw0Cg1j.js",
 "./assets/ShopDrawingsDialog-9RORGYTa.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-C84EuFak.js",
 "./assets/ShortcutSheet-DIW2U6rZ.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DxdATmom.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-Cu6ikU3f.js",
 "./assets/TallDoorsDialog-DFYlDLpz.js",
 "./assets/WallEditor-q7bKBwek.js",
 "./assets/WallElevation-DZvXo4nT.js",
 "./assets/WeekView-COnSYJ-m.js",
 "./assets/WhatYouMake-DWZ-G75G.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-CDo8CEQN.js",
 "./assets/assistant-DLjd42bZ.js",
 "./assets/backupRun-BLa8Or3R.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-Bu0TR4QU.js",
 "./assets/bought-cabinets-C-U3gqK-.js",
 "./assets/brep-DKtxm2ON.js",
 "./assets/build-sheet-BOTLfTYa.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-B7vOdFmR.js",
 "./assets/change-order-BjXAy5_u.js",
 "./assets/changelog-C5t-ZG99.js",
 "./assets/cnc-CuHYMlAS.js",
 "./assets/commands-BKQSBTpp.js",
 "./assets/commands-BtOHsTwk.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CACzDPau.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BJzUF--y.js",
 "./assets/drawer-box-NIy_ZzNK.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-D6GvRbRQ.js",
 "./assets/engine-CsXhHRzW.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-BIIgQMSA.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-gmfB2S_a.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-e6otExlK.js",
 "./assets/hood-builder-C8qK1aAV.js",
 "./assets/hoodParts-CcPbFU8j.js",
 "./assets/host-DvpbClGm.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-BWEu7oAJ.js",
 "./assets/interior-C88ju3Tk.js",
 "./assets/island-back-Dh7p2n3w.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BRS50f7r.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-CuBXGezz.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmDxm5pr.js",
 "./assets/model-DBWG33kV.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-BSD2Tay1.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/on-cnc-BXsnGozg.js",
 "./assets/outlinesOut-DpPWkgUV.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-Bhxt7sAb.js",
 "./assets/photos-BbyE-hr2.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-DbfadBTX.js",
 "./assets/plugin-DOwIDSJC.js",
 "./assets/plugins-DNH27J6q.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DEuAMQxH.js",
 "./assets/price-book-4s22o3VS.js",
 "./assets/priceBookStore-Dq3E6HNs.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-DK45f7-m.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DTr5sGU2.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-RoBwW8fs.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-CYsNFlzH.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-DRxkS8gU.js",
 "./assets/sheets-C6HMl7_h.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-TVW-gTDW.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DRUINQc6.js",
 "./assets/sketchExport-CkDGDR3_.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BZJ5aa1p.js",
 "./assets/syncRun-DYxha5B_.js",
 "./assets/syncStatus-Bx2W7rSD.js",
 "./assets/template-Dq6J8xWg.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-eCYF8UgB.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CHP8EMAG.js",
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
