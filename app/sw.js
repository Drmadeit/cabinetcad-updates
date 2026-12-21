// CabinetCAD 0.7.319: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.319-82966385";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-BRqqP82S.js",
 "./assets/AccessoryPicker-CAaaHc6P.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-G4M9mYF2.js",
 "./assets/ArrangeTools-Ba0Qh-B9.js",
 "./assets/AssistantPanel-DhVRL070.js",
 "./assets/BackupPlace-BP5YV7xT.js",
 "./assets/BallparkDialog-CsDFHvR9.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Caj1d-P1.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BX9o9rVQ.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-D4-yYyPB.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-Dfr9dREL.js",
 "./assets/CabinetDrawing-CN22oGNv.js",
 "./assets/CabinetParts-BX1PNFIJ.js",
 "./assets/CadImport-Bc6JGtfh.js",
 "./assets/CarveDialog-D1Mj_ioq.js",
 "./assets/CheatSheet-Bj3tVvjN.js",
 "./assets/CncPanel-B3tbKrXi.js",
 "./assets/CncQuoteDialog-C8UQKVts.js",
 "./assets/CncZonePage-B3XTqI6a.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CommandBox-Dubhzgsd.js",
 "./assets/CommunityPanel-AAjPeer3.js",
 "./assets/CutListView-Bm4lalFS.js",
 "./assets/CutViewer-Ct1VN0no.js",
 "./assets/DrawerBoxPage-BXVoJATp.js",
 "./assets/DrawingSet-Cs78QpSR.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DuVSopku.js",
 "./assets/FeatureMenu-BkTKn0hf.js",
 "./assets/FitDialog-DLLVcOf1.js",
 "./assets/FixtureCard-UlHe0JzN.js",
 "./assets/FridgePanelDialog-UPS4ZYMr.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-mOX96xaU.js",
 "./assets/HoodPage-DRPm4FOV.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-MvfASsS0.js",
 "./assets/InteriorEditor-Cq4LV5f9.js",
 "./assets/IslandBack-D4gW-E6q.js",
 "./assets/JobDetailsBox-bFdaDoG2.js",
 "./assets/LabelSheets-Dmk-7wqE.js",
 "./assets/MachineSetup-Cw3OwO-6.js",
 "./assets/MatchOverlay-t6lTLASB.js",
 "./assets/MaterialSwap-DhrelYZ0.js",
 "./assets/MeasureRoom-BomNUQB2.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-OKeP8hEK.js",
 "./assets/MoneyViews-DNr-X4Uz.js",
 "./assets/NotComplete-DJM47TRB.js",
 "./assets/OrdersView-CjAAJlDs.js",
 "./assets/PartPicture-BxvnaaY2.js",
 "./assets/PatternDialog-6zD-kbHe.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DoE-gMzZ.js",
 "./assets/PurchasePanel-Dj9D32oR.js",
 "./assets/QuoteDialog-DQvPss-e.js",
 "./assets/ReportDialog-bD0hwpAy.js",
 "./assets/RevisionsPanel-Db5QWisP.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-zc-cgGaZ.js",
 "./assets/RoomPanel-DhuFY9nF.js",
 "./assets/RoomPlan-1w3pyF15.js",
 "./assets/RunSheets-BtrkbnTD.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Ck_5uLnf.js",
 "./assets/SetUpCnc-Dzi2DKVO.js",
 "./assets/ShapeCard-Dqrkcdgy.js",
 "./assets/ShapeMark-BSFUq-yK.js",
 "./assets/ShopDrawingsDialog-CpMSEBxC.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-C0mlOuJK.js",
 "./assets/ShortcutSheet-BIobythu.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-D6wHUm1A.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CfwzGGW2.js",
 "./assets/TallDoorsDialog-DMjj2Y1B.js",
 "./assets/WallEditor-DDWVYRr6.js",
 "./assets/WallElevation-RXqFvwbN.js",
 "./assets/WeekView-ycovnJwK.js",
 "./assets/WhatYouMake-C_P2-pE8.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-CBKO0h7l.js",
 "./assets/assistant-Bjea4uFI.js",
 "./assets/backupRun-Ve-wdJ0W.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-XThE4t1c.js",
 "./assets/bought-cabinets-thcVDeUK.js",
 "./assets/brep-vOe7FaBK.js",
 "./assets/build-sheet-B1J-m0Wf.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DNv4_QRz.js",
 "./assets/change-order-CKlX28Pp.js",
 "./assets/changelog-Qztjwxph.js",
 "./assets/cnc-DyfPBU31.js",
 "./assets/commands-BfaC1SeL.js",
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
 "./assets/drawnStockNow-DQl9r8T9.js",
 "./assets/engine-2QMhvqmy.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-CVojb8Qz.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CZjY-8WA.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Dgtztc4N.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-BkMx0n1A.js",
 "./assets/host-Wht2-drQ.js",
 "./assets/index-D3iO9RL-.css",
 "./assets/index-D4OuC0au.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/island-back-DM_FCQ0U.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-By_C_JJl.js",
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
 "./assets/node.browser-Bnx3f5Xb.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/on-cnc-CWp_Mtga.js",
 "./assets/outlinesOut-_0qCo77O.js",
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
 "./assets/plugin-C4l-g3eu.js",
 "./assets/plugins-CYV95LPt.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BF3whwRr.js",
 "./assets/price-book-jXiPYsHR.js",
 "./assets/priceBookStore-CLvqOT2p.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-BMUbupg8.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-B-sej6Ge.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-BRPxuwgS.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-Cj-W3aN1.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-UwNWEYdD.js",
 "./assets/sheets-DFdyJEzm.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-BKNcBKxU.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DlItkl3w.js",
 "./assets/sketchExport-C7rKyoqQ.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-WyAvKUn-.js",
 "./assets/syncRun-DclMbrJL.js",
 "./assets/syncStatus-B3Opdn1B.js",
 "./assets/template-Ci7IqvvT.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-CqBhEExs.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-C1PfIB3z.js",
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
