// CabinetCAD 0.7.381: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.381-2bda709f";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-hqejAe_H.js",
 "./assets/AccessoryPicker-CRjAyiFe.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-RmlbVaEJ.js",
 "./assets/ArrangeTools-DWuXTzfq.js",
 "./assets/AssistantPanel-DCqzzJc8.js",
 "./assets/BackupPlace-CfERXhmd.js",
 "./assets/BallparkDialog-BMIAYkPz.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-11WbP0bu.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-D346xEO2.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-OeeQz7sL.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DDkPVbV3.js",
 "./assets/CabinetDrawing-hemvwSE_.js",
 "./assets/CabinetParts-CUKdEPT9.js",
 "./assets/CadImport-CSIfVs9n.js",
 "./assets/CarveDialog-DXOe6GpP.js",
 "./assets/CheatSheet-Bfq0_1J0.js",
 "./assets/CncPanel-BenmyPWS.js",
 "./assets/CncQuoteDialog-DTK2wqRS.js",
 "./assets/CncZonePage-B64vCXLS.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CommandBox-D5B2LDqW.js",
 "./assets/CommunityPanel-BG3HaWf6.js",
 "./assets/CutListView-CcTkT13q.js",
 "./assets/CutViewer-DZfXiXPz.js",
 "./assets/DrawerBoxPage-C8oCFaX3.js",
 "./assets/DrawingSet-TrnRFf7q.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DQQXhMo9.js",
 "./assets/FeatureMenu-BNRAY_H2.js",
 "./assets/FitDialog-DrR6L9K9.js",
 "./assets/FixtureCard-LrYuIjEK.js",
 "./assets/FridgePanelDialog-Bty44Nrq.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-D4G3MoKr.js",
 "./assets/HoodPage-BvxLyLCK.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-Cm9h_-Zd.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-D_fTzvgL.js",
 "./assets/InteriorEditor-B_B2i_MG.js",
 "./assets/IslandBack-D5EoDbY6.js",
 "./assets/JobDetailsBox-C7ssUyct.js",
 "./assets/LabelSheets-DWSrwsgy.js",
 "./assets/MachineSetup-BK2NvDXX.js",
 "./assets/MatchOverlay-BSQd0zKt.js",
 "./assets/MaterialSwap-sfWaD9p3.js",
 "./assets/MeasureRoom-Dd5iEz-V.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-D-QJ4ZEv.js",
 "./assets/MoneyViews-wCeYQxKD.js",
 "./assets/NotComplete-CMfzGv29.js",
 "./assets/OrdersView-C1COp35m.js",
 "./assets/PartPicture-B3S0j2UX.js",
 "./assets/PatternDialog-DZ8RBgkd.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-ssGNRxxm.js",
 "./assets/PurchasePanel-Ce7I0f12.js",
 "./assets/QuoteDialog-CeQhERFn.js",
 "./assets/ReportDialog-BZw9ldUQ.js",
 "./assets/RevisionsPanel-CYnfGaZj.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-BXN6fk7u.js",
 "./assets/RoomPanel-39d_pfRc.js",
 "./assets/RoomPlan-CWhTMFIy.js",
 "./assets/RunSheets-B0bx9xxS.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BQWqvAiT.js",
 "./assets/SetUpCnc-BwNk3BYF.js",
 "./assets/ShapeCard-DuEKUrz8.js",
 "./assets/ShapeMark-Cn2l0M4Q.js",
 "./assets/ShopDrawingsDialog-Dv9b8riT.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-CB3iTjl3.js",
 "./assets/ShortcutSheet-D3aW4XNg.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CMkYoTAN.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BuyyA8q8.js",
 "./assets/TallDoorsDialog-D1olreLM.js",
 "./assets/WallEditor-CPG1OBTK.js",
 "./assets/WallElevation-DBYxXPCK.js",
 "./assets/WeekView-Bdwoz-Aa.js",
 "./assets/WhatYouMake-7RYx8Cqq.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-N7oLuVPS.js",
 "./assets/assistant-B-bpg981.js",
 "./assets/backupRun-B9NyIc6j.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-4MiWjqvG.js",
 "./assets/bought-cabinets-9kbclpkd.js",
 "./assets/brep-Da73yCqr.js",
 "./assets/build-sheet-C-T5jmux.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BGVWHgUs.js",
 "./assets/change-order-DBFM474K.js",
 "./assets/changelog-CW61_HBn.js",
 "./assets/cnc-DkzPWhEL.js",
 "./assets/commands-CBXeKrJ5.js",
 "./assets/commands-CCN2vVPg.js",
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
 "./assets/drawnStockNow-D7ynukNF.js",
 "./assets/engine-CmC_RwQJ.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-oicCGqrW.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BeB_2N3v.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-9_mYcB-D.js",
 "./assets/hood-builder-DMe6Wr3r.js",
 "./assets/hoodParts-DweGvBFV.js",
 "./assets/host-NzZZTo0k.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-D52SarlD.js",
 "./assets/interior-DNDmuGKF.js",
 "./assets/island-back-BczbSeK3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-DQZsYnT8.js",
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
 "./assets/node.browser-BADAEVaU.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/on-cnc-BS28GTPB.js",
 "./assets/outlinesOut-qgSgnbuU.js",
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
 "./assets/plugin-Cf8w9rWw.js",
 "./assets/plugins-DqhXBIB7.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-B3c6eVvH.js",
 "./assets/price-book-DaaEZ3v6.js",
 "./assets/priceBookStore-Dz_FhSmK.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-DnJ84cJD.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-C_ybuT8m.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BzEh8h3D.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-C4TyEhTn.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-uMjjjxQP.js",
 "./assets/sheets-C4_4SRps.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DxDILyww.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-sv0ZDR6J.js",
 "./assets/sketchExport-CdKFwdBB.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-B34KKM7z.js",
 "./assets/syncRun-DGi-qNMX.js",
 "./assets/syncStatus-DPQxp8P6.js",
 "./assets/template-BSiJVWGk.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-_BcRJDBf.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-IeVHh-PB.js",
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
