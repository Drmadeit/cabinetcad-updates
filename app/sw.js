// CabinetCAD 0.7.349: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.349-dd417648";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-B_Wy_BLb.js",
 "./assets/AccessoryPicker-CxJz_56d.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DkYSwv8-.js",
 "./assets/ArrangeTools-Bshobdoe.js",
 "./assets/AssistantPanel-DxDJvcPo.js",
 "./assets/BackupPlace-DvgQKbRG.js",
 "./assets/BallparkDialog-_C32UHvS.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-xlCU8EK5.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CWxNrNfd.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CbKuKkJI.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-KUvD02B3.js",
 "./assets/CabinetDrawing-CiBktQbu.js",
 "./assets/CabinetParts-CtkawUn5.js",
 "./assets/CadImport-C3J_r43x.js",
 "./assets/CarveDialog--hrAH7v4.js",
 "./assets/CheatSheet-DRaflecU.js",
 "./assets/CncPanel-B_elNHfw.js",
 "./assets/CncQuoteDialog-BLAI-gK9.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-D-aK6NTK.js",
 "./assets/CommandBox-DaepisUQ.js",
 "./assets/CommunityPanel-5UWkp4KZ.js",
 "./assets/CutListView-DRBKvAO2.js",
 "./assets/CutViewer-Dl1zIPXt.js",
 "./assets/DrawerBoxPage-DyNcJ-2j.js",
 "./assets/DrawingSet-BC8tmimp.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BTcpLmwr.js",
 "./assets/FeatureMenu-cfoCWMP_.js",
 "./assets/FitDialog-DMX6k7IB.js",
 "./assets/FixtureCard-BYUQHQVU.js",
 "./assets/FridgePanelDialog-5-uo8Lqt.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-C7wdfUbZ.js",
 "./assets/HoodPage-BuNbTnbZ.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-LuD-Angb.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DX-bNJ-g.js",
 "./assets/InteriorEditor-oL5YrXyl.js",
 "./assets/IslandBack-COR4USdY.js",
 "./assets/JobDetailsBox-znosLdFg.js",
 "./assets/LabelSheets-Di_XuPGq.js",
 "./assets/MachineSetup-YdaSv5LR.js",
 "./assets/MatchOverlay-Cf_QuGSw.js",
 "./assets/MaterialSwap-CH2Ii8ek.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MeasureRoom-Sbylz8QA.js",
 "./assets/Model3D-BoWgRghL.js",
 "./assets/MoneyViews-BWk-ITi_.js",
 "./assets/NotComplete-CSz5EenD.js",
 "./assets/OrdersView-B31_SLQi.js",
 "./assets/PartPicture-afEbn504.js",
 "./assets/PatternDialog-CazLs5bf.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CywN2u0W.js",
 "./assets/PurchasePanel-BvrjDsH1.js",
 "./assets/QuoteDialog-BJMXmSJE.js",
 "./assets/ReportDialog-BCBse_-X.js",
 "./assets/RevisionsPanel-KqdInx9_.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DSyZCIuS.js",
 "./assets/RoomPanel-BVBvGFZs.js",
 "./assets/RoomPlan-C1Gbq6rp.js",
 "./assets/RunSheets-Cl5skWPk.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-2yB3BAtI.js",
 "./assets/SetUpCnc-B3n7H0R2.js",
 "./assets/ShapeCard-eSBMYKnv.js",
 "./assets/ShapeMark-Dgh4e9Ny.js",
 "./assets/ShopDrawingsDialog-COOHmKQD.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-Cj8ytRFW.js",
 "./assets/ShortcutSheet-Bdr5ZkHr.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-Cvf5WCle.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DUvXjvtz.js",
 "./assets/TallDoorsDialog-Bt65eCL2.js",
 "./assets/WallEditor-jLtRMjiW.js",
 "./assets/WallElevation-DWDWO0sd.js",
 "./assets/WeekView-BfzQySKU.js",
 "./assets/WhatYouMake-DnoWOYdo.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-BThXtqUn.js",
 "./assets/assistant-B0mJ9sy2.js",
 "./assets/backupRun-CC8r4Kwj.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-Dt78J9VH.js",
 "./assets/bought-cabinets-DJiGqWM2.js",
 "./assets/brep-Da73yCqr.js",
 "./assets/build-sheet-C-T5jmux.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-Qx6L_diX.js",
 "./assets/change-order-vJj-1LJc.js",
 "./assets/changelog-Bpa8uCbg.js",
 "./assets/cnc-C-SFqB0n.js",
 "./assets/commands-C5MK8bpC.js",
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
 "./assets/drawnStockNow-Dc5Sw-Za.js",
 "./assets/engine-CmC_RwQJ.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-eK8_coha.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BeB_2N3v.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CeIhjoAW.js",
 "./assets/hood-builder-Coh-R8hi.js",
 "./assets/hoodParts-EkAa9hrm.js",
 "./assets/host-DHT31r2A.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-5Ep-3ADL.js",
 "./assets/interior-Dn9H1Y34.js",
 "./assets/island-back-GJq6AbJ7.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-ce1f-l7r.js",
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
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CQHVJYGV.js",
 "./assets/on-cnc-BS28GTPB.js",
 "./assets/outlinesOut-CtMJ-vtd.js",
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
 "./assets/plugin-CFyRM59Y.js",
 "./assets/plugins-CAcIu8J1.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-C_vlqSPg.js",
 "./assets/price-book-Ck_uAg5I.js",
 "./assets/priceBookStore-QLaFO6ko.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-BdNmjnC1.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DY6Te_rZ.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BzEh8h3D.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-F8Yc5aOP.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-uMjjjxQP.js",
 "./assets/sheets-C5KpWrod.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DxDILyww.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-sv0ZDR6J.js",
 "./assets/sketchExport-DmvppqXz.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DbrkkAWY.js",
 "./assets/syncRun-VGGkOa8T.js",
 "./assets/syncStatus-CQG-6UNN.js",
 "./assets/template-DCM8PDR0.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-C059cUS1.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DgMYQxNM.js",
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
