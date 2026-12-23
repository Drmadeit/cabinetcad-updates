// CabinetCAD 0.7.361: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.361-57d65c73";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BAQM7zL7.js",
 "./assets/AccessoryPicker-XY6S6gjr.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-Bb-7LdWO.js",
 "./assets/ArrangeTools-BETu9zcG.js",
 "./assets/AssistantPanel-4Tqo_MQP.js",
 "./assets/BackupPlace-e_6QtX55.js",
 "./assets/BallparkDialog-C78wyOXn.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CIU_dFCo.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BkdOAoj9.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-DFilsz7T.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CLc5iHvN.js",
 "./assets/CabinetDrawing-DIKVMojs.js",
 "./assets/CabinetParts-DNj3a_NJ.js",
 "./assets/CadImport-CyCtPh7E.js",
 "./assets/CarveDialog-DuImBXKA.js",
 "./assets/CheatSheet-CquZT7NK.js",
 "./assets/CncPanel-B6xJcb2x.js",
 "./assets/CncQuoteDialog-Co6JAPI2.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-CWi5vDyW.js",
 "./assets/CommandBox-CSiZtobP.js",
 "./assets/CommunityPanel-C4S-dOln.js",
 "./assets/CutListView-DZoEweEv.js",
 "./assets/CutViewer-fDskaAVK.js",
 "./assets/DrawerBoxPage-DN0zbeUv.js",
 "./assets/DrawingSet-DiZUclfl.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-spx6yvhv.js",
 "./assets/FeatureMenu-KP8uEOJ8.js",
 "./assets/FitDialog-BGgtVUI_.js",
 "./assets/FixtureCard-BcFgzUom.js",
 "./assets/FridgePanelDialog-BWjPbjWA.js",
 "./assets/HardwarePicker-5VWndDpl.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodPage-rsPAnD6d.js",
 "./assets/HoodShapes-Cm9h_-Zd.js",
 "./assets/InstallPacket-BeG_ItJ6.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-BoHy-KhT.js",
 "./assets/IslandBack-CB2-YKsJ.js",
 "./assets/JobDetailsBox-DfTbMJAz.js",
 "./assets/LabelSheets-DiaIDqt3.js",
 "./assets/MachineSetup-B69AAM-K.js",
 "./assets/MatchOverlay-CPPaEHkf.js",
 "./assets/MaterialSwap-DClpfedQ.js",
 "./assets/MeasureRoom-DHUNYxSq.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-C23wpXKP.js",
 "./assets/MoneyViews-DX1ZoHl3.js",
 "./assets/NotComplete-CJQ5n0Jd.js",
 "./assets/OrdersView-Crda2paz.js",
 "./assets/PartPicture-vMrggzf7.js",
 "./assets/PatternDialog-SfqnxG0I.js",
 "./assets/Photos-B-c0D1_3.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-Sm-4m29G.js",
 "./assets/QuoteDialog-1qMzDK5t.js",
 "./assets/ReportDialog-DJuObajn.js",
 "./assets/RevisionsPanel-CupZ8YdI.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-kiTCZPBs.js",
 "./assets/RoomPanel-Boiun_-E.js",
 "./assets/RoomPlan-6CGxWky_.js",
 "./assets/RunSheets-DGEiRjM1.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-DmiMRspa.js",
 "./assets/SetUpCnc-DOE1q8n7.js",
 "./assets/ShapeCard-DCiwI9PI.js",
 "./assets/ShapeMark-tJz8JDm7.js",
 "./assets/ShopDrawingsDialog-cb6lhgtv.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-D3Yg0HI3.js",
 "./assets/ShortcutSheet-DGfNsIKm.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CBrYwf8T.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-D7ml8JOy.js",
 "./assets/TallDoorsDialog-CkkcXnrt.js",
 "./assets/WallEditor-BMzvRI59.js",
 "./assets/WallElevation-5jYiuM8R.js",
 "./assets/WeekView-OHifl82D.js",
 "./assets/WhatYouMake-DmHSFi91.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-Dpg4GsRa.js",
 "./assets/assistant-DdcnMFHn.js",
 "./assets/backupRun-CT6j-Zwu.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-DKnjeG2E.js",
 "./assets/bought-cabinets-D74yoHqD.js",
 "./assets/brep-Da73yCqr.js",
 "./assets/build-sheet-C-T5jmux.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-lAHFbnL5.js",
 "./assets/change-order-BbkYpjO0.js",
 "./assets/changelog-CsQxHA-a.js",
 "./assets/cnc-DsXars-V.js",
 "./assets/commands-CBXeKrJ5.js",
 "./assets/commands-CktYO9hQ.js",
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
 "./assets/drawnStockNow-UFC2SimT.js",
 "./assets/engine-CmC_RwQJ.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-CJUOsXw4.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-BeB_2N3v.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-buRqXV82.js",
 "./assets/hood-builder-DMe6Wr3r.js",
 "./assets/hoodParts-DfoIewrd.js",
 "./assets/host-BGPw4iIh.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-D-aLRl1-.js",
 "./assets/interior-Dn9H1Y34.js",
 "./assets/island-back-DGhlMyfQ.js",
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
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CdCUrsmB.js",
 "./assets/on-cnc-BS28GTPB.js",
 "./assets/outlinesOut-DzMvFy8K.js",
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
 "./assets/plugin-CK42L9v6.js",
 "./assets/plugins-CZiFrL-3.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CGHSRmT1.js",
 "./assets/price-book-XLsODkGr.js",
 "./assets/priceBookStore-CffBRyXR.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-IM7tB1WJ.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CaG3KIfh.js",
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
 "./assets/sheets-ByM5OWif.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DxDILyww.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-sv0ZDR6J.js",
 "./assets/sketchExport-DE8CoRs2.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BmHC7p7F.js",
 "./assets/syncRun-DG_gL68Z.js",
 "./assets/syncStatus-C2zZMyKv.js",
 "./assets/template-Dp88jfJS.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-C0porTBF.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-DT8Al0rL.js",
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
