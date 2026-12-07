// CabinetCAD 0.7.71: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.71-05d03bd6";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BO-QOBmK.js",
 "./assets/AccessoryPicker-BWhpXrjD.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DPBEhmcz.js",
 "./assets/ArrangeTools-CDozYnpb.js",
 "./assets/AssistantPanel-DXabXPX2.js",
 "./assets/BackupPlace-BxgNSOWs.js",
 "./assets/BallparkDialog-RdfyZzGY.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BT2eyV8R.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-lfa6Fc8R.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage--r7dtPB_.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-Dgs2YehL.js",
 "./assets/CabinetDrawing-BcQcTjtc.js",
 "./assets/CabinetParts-DQx_FiqQ.js",
 "./assets/CadImport-BeMHHRi7.js",
 "./assets/CarveDialog-BGDFqN0C.js",
 "./assets/CheatSheet-DO4kRTq0.js",
 "./assets/CncPanel-DcgsDpAV.js",
 "./assets/CncQuoteDialog-46sQ7-_N.js",
 "./assets/CommandBox-CjgK5HQZ.js",
 "./assets/CommunityPanel-BAfXsXRH.js",
 "./assets/CutListView-CMIokCMS.js",
 "./assets/CutViewer-DBx7yy_x.js",
 "./assets/DrawerBoxPage-8TxIYaDV.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-DZhdMLNv.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CtbDxR3z.js",
 "./assets/FeatureMenu-CQbKn3wy.js",
 "./assets/FitDialog-q0GJGG_m.js",
 "./assets/FixtureCard-CurFqis0.js",
 "./assets/FridgePanelDialog-DQ5EaYLt.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DXDfLX2n.js",
 "./assets/HoodPage-4fn6R2CP.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-Dbx63aJO.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-mVQZD81v.js",
 "./assets/InteriorEditor-D0n-p-Z0.js",
 "./assets/JobDetailsBox-DMWkl6tm.js",
 "./assets/LabelSheets-B_N_v9BE.js",
 "./assets/MachineSetup-CRep9n_U.js",
 "./assets/MatchOverlay-BwAIU1l0.js",
 "./assets/MaterialSwap-DeOSQd21.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-kStzPxus.js",
 "./assets/Model3D-cDfoB_4P.js",
 "./assets/MoneyViews-BVgzScvY.js",
 "./assets/NotComplete-Dy2qK4VK.js",
 "./assets/OrdersView-9xhMxUFJ.js",
 "./assets/PartPicture-BhpucjJW.js",
 "./assets/PatternDialog-B2a_HpoC.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BDN8sU7L.js",
 "./assets/PurchasePanel-BPBZlSBz.js",
 "./assets/QuoteDialog-QCzI-_k6.js",
 "./assets/ReportDialog-D7FvKj2c.js",
 "./assets/RevisionsPanel-BwB2YVv3.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-C-AY9gYd.js",
 "./assets/RoomPanel-D6uwfpCe.js",
 "./assets/RoomPlan-DlRNgaHW.js",
 "./assets/RunSheets-0PFGJpJK.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BCkLlYRC.js",
 "./assets/SetUpCnc-B0Zs77vd.js",
 "./assets/ShapeCard-Bj5ufqRc.js",
 "./assets/ShapeMark-B3wglcAY.js",
 "./assets/ShopDrawingsDialog-W0ztqx0h.js",
 "./assets/ShopFloor-Cz08Fw0_.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-WLiXpyXP.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DpkKhHpb.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-06G7ruEI.js",
 "./assets/TallDoorsDialog-JwrrPouR.js",
 "./assets/WallEditor-CrDLjMIa.js",
 "./assets/WallElevation-Be_vXrOj.js",
 "./assets/WeekView-CyTlRoyr.js",
 "./assets/WhatYouMake-2QErmeCn.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-C-bd280G.js",
 "./assets/backupRun-DJOJrRws.js",
 "./assets/bad-spots-ssHj0_Cq.js",
 "./assets/brep-CDtU7vXa.js",
 "./assets/build-sheet-CA71MD23.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-Dzb2p-Vw.js",
 "./assets/change-order-CYbP0t_J.js",
 "./assets/changelog-DF_cV13S.js",
 "./assets/cnc-DJ2PeEOn.js",
 "./assets/commands-C7flxJip.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-CLXvGbRI.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DW5msqnH.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-CkTnVq17.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DTgkfjmx.js",
 "./assets/hood-builder-CTJiK-NB.js",
 "./assets/hoodParts-YqeLUBH0.js",
 "./assets/index-BliGBN7i.js",
 "./assets/index-CXVL9wAe.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-BLNmArud.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-N0B-U6uO.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-BNoZC6iD.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-DgesOFWJ.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-BYkMLCHJ.js",
 "./assets/pattern-B4siTfGj.js",
 "./assets/photos-D3iryZzw.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-f6EG5ztt.js",
 "./assets/plugins-CtqavKQp.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DLg105FI.js",
 "./assets/price-book-CChsEFF0.js",
 "./assets/priceBookStore-CNQGe6sW.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CIAG4a0K.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-C49qPZTl.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-dqgyF7PW.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-B0zdIhbc.js",
 "./assets/sketchExport-CF9naAZs.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BxjB1WB5.js",
 "./assets/syncRun-CEsJwN_y.js",
 "./assets/syncStatus-OcOJ4O2b.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DfBc1MJf.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-C7g67uIc.js",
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
