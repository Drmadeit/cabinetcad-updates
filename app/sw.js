// CabinetCAD 0.7.333: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.333-7f7c13c6";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CsxkmDRa.js",
 "./assets/AccessoryPicker-DU2N7fqQ.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-mw8eJBSl.js",
 "./assets/ArrangeTools-CFS_Ibd8.js",
 "./assets/AssistantPanel-CSoogPr2.js",
 "./assets/BackupPlace-CfApuLFh.js",
 "./assets/BallparkDialog-B8a9pCIN.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-iBIcJCso.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Cc3puhnk.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuildersPage-iJ-1AR7B.js",
 "./assets/BuiltInDialog-B1kqjy_a.js",
 "./assets/CabinetDrawing-Dq6_R4iS.js",
 "./assets/CabinetParts-WsH6czhd.js",
 "./assets/CadImport-CpKToWn1.js",
 "./assets/CarveDialog-CEEyshJ0.js",
 "./assets/CheatSheet-ClVnZbGU.js",
 "./assets/CncPanel-OAk8SZzu.js",
 "./assets/CncQuoteDialog-BsMpYgG1.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-TR9JajRx.js",
 "./assets/CommandBox-CK9gReYs.js",
 "./assets/CommunityPanel-DfAqwEtr.js",
 "./assets/CutListView-XS8w2Ig9.js",
 "./assets/CutViewer-UMOTd0y7.js",
 "./assets/DrawerBoxPage-CQft78Cp.js",
 "./assets/DrawingSet-BKZ4Dcb4.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-5wamsYmm.js",
 "./assets/FeatureMenu-DAqVxfra.js",
 "./assets/FitDialog-pdJySUAm.js",
 "./assets/FixtureCard-CB7H3wOz.js",
 "./assets/FridgePanelDialog-D3KfTfqH.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DLx9JPJ5.js",
 "./assets/HoodPage-DdzohSzq.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-2o3s1Nn2.js",
 "./assets/InstallPacket-BPFb5_lX.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-Cqti0YLw.js",
 "./assets/IslandBack-BadRnZi7.js",
 "./assets/JobDetailsBox-CEx6knpl.js",
 "./assets/LabelSheets-D-tfHulu.js",
 "./assets/MachineSetup-DICs-wJ_.js",
 "./assets/MatchOverlay-GOSuCIFE.js",
 "./assets/MaterialSwap-BD-swdC_.js",
 "./assets/MeasureRoom-D5AdNAZo.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-Nx4Oumyp.js",
 "./assets/MoneyViews-C5lH3moP.js",
 "./assets/NotComplete-Dp-pOo0X.js",
 "./assets/OrdersView-BFjC22lN.js",
 "./assets/PartPicture-fDaGCpXe.js",
 "./assets/PatternDialog-Da6S5Ckx.js",
 "./assets/Photos-2MfcwwzZ.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-CDioXn6d.js",
 "./assets/QuoteDialog-BI0DoMyz.js",
 "./assets/ReportDialog-CeyzYjSg.js",
 "./assets/RevisionsPanel-DX-iNt8W.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-K6pLZRMI.js",
 "./assets/RoomPanel-BEvIx4gG.js",
 "./assets/RoomPlan-B8cA5PKl.js",
 "./assets/RunSheets-DdiORTf8.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-IrTh_8Ka.js",
 "./assets/SetUpCnc-CFUjIWkX.js",
 "./assets/ShapeCard-kuKMMKiZ.js",
 "./assets/ShapeMark-C4ctxEHG.js",
 "./assets/ShopDrawingsDialog-D6mqPrSu.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-CkqdWLKX.js",
 "./assets/ShortcutSheet-DDCP3UK0.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CvyTOVgw.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DZenhKl9.js",
 "./assets/TallDoorsDialog-mACsIvPH.js",
 "./assets/WallEditor-CEOrBPEc.js",
 "./assets/WallElevation-Bh5neQrg.js",
 "./assets/WeekView-PsvCKLEV.js",
 "./assets/WhatYouMake-B-Tr107l.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-fglTuHgE.js",
 "./assets/assistant-BvdAq4yO.js",
 "./assets/backupRun-TUJ-Dp5S.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-DPfUzAtR.js",
 "./assets/bought-cabinets-6qKej1R2.js",
 "./assets/brep-vOe7FaBK.js",
 "./assets/build-sheet-B1J-m0Wf.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DD4TYDQg.js",
 "./assets/change-order-CRI7s9-l.js",
 "./assets/changelog-HoEd55ne.js",
 "./assets/cnc-BL-AZ49U.js",
 "./assets/commands-BVcV8IOo.js",
 "./assets/commands-D2NAO5YS.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CACzDPau.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-C2fYDRIG.js",
 "./assets/drawer-box-NIy_ZzNK.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DPH1SFBN.js",
 "./assets/engine-2QMhvqmy.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-De1LsZdX.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CZjY-8WA.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-DVvRQFY0.js",
 "./assets/hood-builder-D56oP5sJ.js",
 "./assets/hoodParts-SXdBiZJ3.js",
 "./assets/host-CZy8BPlp.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-Bv4IKNHM.js",
 "./assets/interior-C88ju3Tk.js",
 "./assets/island-back-BjTRKAbL.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-ezx1V-H_.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-7N5DKn6G.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Ckl3HsM7.js",
 "./assets/model-ZPbDWwef.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-BGlFU5RH.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/on-cnc-CWp_Mtga.js",
 "./assets/outlinesOut-KvE9pBVu.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-C2kg8dtp.js",
 "./assets/photos-B_QqPMeG.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-CtnventD.js",
 "./assets/plugin-BgrhRqkK.js",
 "./assets/plugins-C7uPUkcK.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-VnAxjGeB.js",
 "./assets/price-book-B2QdM0c8.js",
 "./assets/priceBookStore-Bx01dt7q.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-Bnsmcjc_.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CMfXpklc.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BRPxuwgS.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-Bi0rMdtO.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-UwNWEYdD.js",
 "./assets/sheets-CIpGIdeS.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-BKNcBKxU.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DlItkl3w.js",
 "./assets/sketchExport-D0hYkN1K.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-Cxib4wa4.js",
 "./assets/syncRun-CpjUWfoG.js",
 "./assets/syncStatus-DO3Da__d.js",
 "./assets/template-BYwr5ONz.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-BV6zQSKO.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CnpcfIet.js",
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
