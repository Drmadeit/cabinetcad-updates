// CabinetCAD 0.7.335: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.335-124dd59c";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BCLxvfnN.js",
 "./assets/AccessoryPicker-D_IF7YaU.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-DB7e8p1i.js",
 "./assets/ArrangeTools-BXpggLui.js",
 "./assets/AssistantPanel-BwpPAS-V.js",
 "./assets/BackupPlace-Hz49FPYX.js",
 "./assets/BallparkDialog-B6Kgi5Nu.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-7gNLNUml.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BdtAAX_z.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-Duh7V-r5.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-7Yzi6h58.js",
 "./assets/CabinetDrawing-B5acV3bt.js",
 "./assets/CabinetParts-CT_6jKbI.js",
 "./assets/CadImport-SXRsKhSO.js",
 "./assets/CarveDialog-DqlHduwr.js",
 "./assets/CheatSheet-c9CApL-x.js",
 "./assets/CncPanel-G5fAZqqM.js",
 "./assets/CncQuoteDialog-BiVmE4Sy.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-BtVFke34.js",
 "./assets/CommandBox-BTzcUrnY.js",
 "./assets/CommunityPanel-PpidtJ_Z.js",
 "./assets/CutListView-CIfPyytH.js",
 "./assets/CutViewer-gPQovW4t.js",
 "./assets/DrawerBoxPage-BX20VhMI.js",
 "./assets/DrawingSet-C3UG-6jN.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DRgxLdUn.js",
 "./assets/FeatureMenu-CjeXCczO.js",
 "./assets/FitDialog-DhOv3-fd.js",
 "./assets/FixtureCard-CKYr43WF.js",
 "./assets/FridgePanelDialog-w7VczXuT.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CZW7V8WV.js",
 "./assets/HoodPage-Dwif3-Ey.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-2o3s1Nn2.js",
 "./assets/InstallPacket-39JRVXYr.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-DEjxrY-g.js",
 "./assets/IslandBack-CQ0lpXHu.js",
 "./assets/JobDetailsBox-Boqam0dS.js",
 "./assets/LabelSheets-BI2StPPz.js",
 "./assets/MachineSetup-BrPOWsQf.js",
 "./assets/MatchOverlay-Clc-IlUI.js",
 "./assets/MaterialSwap-CDAJq685.js",
 "./assets/MeasureRoom-BZKj6lpr.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-C5ytKU4c.js",
 "./assets/MoneyViews-DbvLHOpT.js",
 "./assets/NotComplete-B2Yw4mlc.js",
 "./assets/OrdersView-BVkeaCV9.js",
 "./assets/PartPicture-CBJ9Y9WW.js",
 "./assets/PatternDialog-B6Wr_4q9.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Dn26JseA.js",
 "./assets/PurchasePanel-SFLoXeut.js",
 "./assets/QuoteDialog-DCO8PN1N.js",
 "./assets/ReportDialog-g7bOIssD.js",
 "./assets/RevisionsPanel-CvOdv4Fe.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-F4d1rXdu.js",
 "./assets/RoomPanel-0EL5OM-H.js",
 "./assets/RoomPlan-DhXDB8XK.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-r9Wl7SDN.js",
 "./assets/SawPlanView-H1UFOEGL.js",
 "./assets/SetUpCnc-Cx8NZO0j.js",
 "./assets/ShapeCard-Eg6vwVqC.js",
 "./assets/ShapeMark-XQZ9bb7n.js",
 "./assets/ShopDrawingsDialog-DmXV7ApQ.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-MV1eKD0H.js",
 "./assets/ShortcutSheet-cWVT5NdV.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CNBtA45D.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-mlO9Y6Mk.js",
 "./assets/TallDoorsDialog-DewyOe4v.js",
 "./assets/WallEditor-COlL1kQZ.js",
 "./assets/WallElevation-DnIP3yhJ.js",
 "./assets/WeekView-YmYHYfuk.js",
 "./assets/WhatYouMake-BnD_7JLn.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-Cgp0_yAt.js",
 "./assets/assistant-Ywg4bn5e.js",
 "./assets/backupRun-BADY0ayB.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-CHqZcSTW.js",
 "./assets/bought-cabinets-6qKej1R2.js",
 "./assets/brep-vOe7FaBK.js",
 "./assets/build-sheet-B1J-m0Wf.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-Whhnw0uB.js",
 "./assets/change-order-CivyjRqG.js",
 "./assets/changelog-BLtBJj-n.js",
 "./assets/cnc-BbouKd0E.js",
 "./assets/commands-Cw36Ktln.js",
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
 "./assets/drawnStockNow-Ca8Fw1yZ.js",
 "./assets/engine-2QMhvqmy.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-DxKXNsQQ.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CZjY-8WA.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BoBbKHaZ.js",
 "./assets/hood-builder-D56oP5sJ.js",
 "./assets/hoodParts-B4fCnYFO.js",
 "./assets/host-BBX5ATrc.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-DYNPFyTP.js",
 "./assets/interior-C88ju3Tk.js",
 "./assets/island-back-CZR9O8CE.js",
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
 "./assets/node.browser-B7Y8FY1a.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/on-cnc-CWp_Mtga.js",
 "./assets/outlinesOut-B21BTqrw.js",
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
 "./assets/plugin-CNXNmawF.js",
 "./assets/plugins-D5IOgAn7.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-B7nOJBZa.js",
 "./assets/price-book-Dcc045bD.js",
 "./assets/priceBookStore-BPZipI6j.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-xD16Cm9D.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-FAY1l2ll.js",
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
 "./assets/sheets-DQF-H-vk.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-BKNcBKxU.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DlItkl3w.js",
 "./assets/sketchExport-m3GSDKkO.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-UTCUKxq9.js",
 "./assets/syncRun-BuW-QREU.js",
 "./assets/syncStatus-DQS7ynvN.js",
 "./assets/template-BYwr5ONz.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-ChJ7AuCz.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-CQo1boSH.js",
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
