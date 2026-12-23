// CabinetCAD 0.7.364: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.364-0fdfd7e0";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-W--siMFo.js",
 "./assets/AccessoryPicker-BXL4HGQJ.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-L1JkR9JU.js",
 "./assets/ArrangeTools-TDps_OKg.js",
 "./assets/AssistantPanel-BwllcId9.js",
 "./assets/BackupPlace-n8oJGHb1.js",
 "./assets/BallparkDialog-DBdqm2z0.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CLwDQBgR.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Bmoub7qm.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-DdHFdN_9.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-D3fa7wcW.js",
 "./assets/CabinetDrawing-dejmadjr.js",
 "./assets/CabinetParts-D9sqOECZ.js",
 "./assets/CadImport-DKtbJUb8.js",
 "./assets/CarveDialog-m6tl_UXp.js",
 "./assets/CheatSheet-Dj55DSjg.js",
 "./assets/CncPanel-Bu53LWFS.js",
 "./assets/CncQuoteDialog-BgdK0OtH.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-Hkdh_Co-.js",
 "./assets/CommandBox-Di6DVwxG.js",
 "./assets/CommunityPanel-CfqOPtnr.js",
 "./assets/CutListView-URRoaHp1.js",
 "./assets/CutViewer-Bc1oA4ki.js",
 "./assets/DrawerBoxPage-B21XQK1Q.js",
 "./assets/DrawingSet-Davot_cT.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DCKZMIoW.js",
 "./assets/FeatureMenu-CsQE8Zhl.js",
 "./assets/FitDialog-Xwva4-wX.js",
 "./assets/FixtureCard-C0xM9F67.js",
 "./assets/FridgePanelDialog-DURDdtkj.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-Dzs1JeJj.js",
 "./assets/HoodPage-MOcDJxMD.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-Cm9h_-Zd.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-D2Zj0sX_.js",
 "./assets/InteriorEditor-K6_eKylc.js",
 "./assets/IslandBack-BKmsf-d3.js",
 "./assets/JobDetailsBox-5KGqg-bR.js",
 "./assets/LabelSheets-CY7lggQN.js",
 "./assets/MachineSetup-SvTtnukE.js",
 "./assets/MatchOverlay-Btn9Sjt7.js",
 "./assets/MaterialSwap-CEntC0JM.js",
 "./assets/MeasureRoom-BxU8BJQG.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-D4jRfiQ8.js",
 "./assets/MoneyViews-3tghd3E6.js",
 "./assets/NotComplete-DeTfgqlL.js",
 "./assets/OrdersView-kZqBHso4.js",
 "./assets/PartPicture-BesX4Pcc.js",
 "./assets/PatternDialog-C90TozhK.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-D8rtSzqe.js",
 "./assets/PurchasePanel-B4eDCxDo.js",
 "./assets/QuoteDialog-BHdRk8cq.js",
 "./assets/ReportDialog-CXksigbi.js",
 "./assets/RevisionsPanel-BNIh2_22.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DoFuSkdh.js",
 "./assets/RoomPanel-BGVHgyyD.js",
 "./assets/RoomPlan-B1Wtzohv.js",
 "./assets/RunSheets-BQY718zs.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DNSr99gB.js",
 "./assets/SetUpCnc-Dkqc-1_B.js",
 "./assets/ShapeCard-ChQNPJlq.js",
 "./assets/ShapeMark-C_lcrcM_.js",
 "./assets/ShopDrawingsDialog-DWwyrHLU.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-CpMLFi3z.js",
 "./assets/ShortcutSheet-BhIe0scC.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-D4FMM5XJ.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DJ9TiTsl.js",
 "./assets/TallDoorsDialog-CE40eIc9.js",
 "./assets/WallEditor-yhTxu-0u.js",
 "./assets/WallElevation-BQuwhc1d.js",
 "./assets/WeekView-CYBaoNML.js",
 "./assets/WhatYouMake-CHKv4ICr.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-DwW6gRzd.js",
 "./assets/assistant-Ryp8um4j.js",
 "./assets/backupRun-CGpFLk8B.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-DPk9-A6g.js",
 "./assets/bought-cabinets-D74yoHqD.js",
 "./assets/brep-Da73yCqr.js",
 "./assets/build-sheet-C-T5jmux.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BUyBgU9P.js",
 "./assets/change-order-CG9iLwhC.js",
 "./assets/changelog-BHq6kOuX.js",
 "./assets/cnc-CYrVkRnO.js",
 "./assets/commands-3c5-5eHr.js",
 "./assets/commands-CBXeKrJ5.js",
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
 "./assets/drawnStockNow-CoCvjbOt.js",
 "./assets/engine-CmC_RwQJ.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-DQ98VgXt.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BeB_2N3v.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Bp3IokP8.js",
 "./assets/hood-builder-DMe6Wr3r.js",
 "./assets/hoodParts-D6TsyK99.js",
 "./assets/host-DtSR0spW.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-Bnd0aMn0.js",
 "./assets/interior-Dn9H1Y34.js",
 "./assets/island-back-BtHb3jTa.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-Dr86qEfO.js",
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
 "./assets/node.browser-CFdu0FuI.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/on-cnc-BS28GTPB.js",
 "./assets/outlinesOut-C8mR7VON.js",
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
 "./assets/plugin-BXez6F_E.js",
 "./assets/plugins-PNHyaGjx.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-B5DcQkhH.js",
 "./assets/price-book-CP-0G2KQ.js",
 "./assets/priceBookStore-B_UJnGx-.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-B6Ovz8gi.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-W4xCWwZd.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BzEh8h3D.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-DsimSRWC.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-uMjjjxQP.js",
 "./assets/sheets-QK3blWFE.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DxDILyww.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-sv0ZDR6J.js",
 "./assets/sketchExport-eoBJW91y.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-YICbgUaJ.js",
 "./assets/syncRun-CgGtRYZF.js",
 "./assets/syncStatus-BtPOX3Cv.js",
 "./assets/template-Dp88jfJS.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-Bq82TBMQ.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CrQKaVuG.js",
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
