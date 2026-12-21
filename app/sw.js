// CabinetCAD 0.7.332: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.332-b4639f32";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-D8RYqOMr.js",
 "./assets/AccessoryPicker-DHVT6wnj.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-B5EMvoxd.js",
 "./assets/ArrangeTools-BEF3A2Hf.js",
 "./assets/AssistantPanel-CexcEZdH.js",
 "./assets/BackupPlace-Bju3O-oz.js",
 "./assets/BallparkDialog-ClOpNbAp.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DT5eU7bv.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DmB5NStb.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-CKohQr7-.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-Cx3k6zl3.js",
 "./assets/CabinetDrawing-D_Bwoz_A.js",
 "./assets/CabinetParts-DMdmQ7p7.js",
 "./assets/CadImport-gc2xKADn.js",
 "./assets/CarveDialog-Dj7t6cgb.js",
 "./assets/CheatSheet-eEtkhJ3u.js",
 "./assets/CncPanel-B0pvL-xe.js",
 "./assets/CncQuoteDialog-BqhPyZX7.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DHfwxOK6.js",
 "./assets/CommandBox-9bGeyU_N.js",
 "./assets/CommunityPanel-kNIPZ6Sz.js",
 "./assets/CutListView-B0Uiw0jR.js",
 "./assets/CutViewer-DQ65HGfi.js",
 "./assets/DrawerBoxPage-WXXzxVzE.js",
 "./assets/DrawingSet-CH1aRuzI.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BqBKuPUk.js",
 "./assets/FeatureMenu-CQ-Y_Ha2.js",
 "./assets/FitDialog-C5qclClW.js",
 "./assets/FixtureCard-CVc6Hw-4.js",
 "./assets/FridgePanelDialog-C_Pix2VI.js",
 "./assets/HardwarePicker-59ItBb_T.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-DyGG_VON.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-Cpj70Ggq.js",
 "./assets/InteriorEditor-BqYNfb04.js",
 "./assets/IslandBack-BpqsYnlt.js",
 "./assets/JobDetailsBox-BIuZBPRS.js",
 "./assets/LabelSheets-ByI75w-p.js",
 "./assets/MachineSetup-CKBUc6g1.js",
 "./assets/MatchOverlay-BWWm9C4O.js",
 "./assets/MaterialSwap-C7LLdFQ3.js",
 "./assets/MeasureRoom-DmnIP8Bq.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-VwDRkULT.js",
 "./assets/MoneyViews-ByFNkOze.js",
 "./assets/NotComplete-CEkJKbzX.js",
 "./assets/OrdersView-BVafaB-Q.js",
 "./assets/PartPicture-Dt1VlokW.js",
 "./assets/PatternDialog-GwwlNNJl.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CRgySOwG.js",
 "./assets/PurchasePanel-CRSe2gWT.js",
 "./assets/QuoteDialog-DztZmc-T.js",
 "./assets/ReportDialog-hsbMOdT6.js",
 "./assets/RevisionsPanel-RLUksqxX.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DkD9TO1h.js",
 "./assets/RoomPanel-BgdhD0mI.js",
 "./assets/RoomPlan-DDboaTnd.js",
 "./assets/RunSheets-Dyc__SIC.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-yzpPMsx9.js",
 "./assets/SetUpCnc-34sQYOc6.js",
 "./assets/ShapeCard-Dk054kUl.js",
 "./assets/ShapeMark-BvvXlUUr.js",
 "./assets/ShopDrawingsDialog-BoAERI8V.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-CU_dNiOM.js",
 "./assets/ShortcutSheet-YRQFa9sQ.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-rE__gqyR.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-UX1FzESB.js",
 "./assets/TallDoorsDialog-aaOLgSrz.js",
 "./assets/WallEditor-Bi37wzYh.js",
 "./assets/WallElevation-BrJdHHJJ.js",
 "./assets/WeekView-BzgfSabY.js",
 "./assets/WhatYouMake-BT940DIu.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-DDey4M_N.js",
 "./assets/assistant-CjcdZXJT.js",
 "./assets/backupRun-CXctPTtQ.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-C4dD4b25.js",
 "./assets/bought-cabinets-6qKej1R2.js",
 "./assets/brep-vOe7FaBK.js",
 "./assets/build-sheet-B1J-m0Wf.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-ChmctkQE.js",
 "./assets/change-order-BsdF3w7j.js",
 "./assets/changelog-BH-HOVxD.js",
 "./assets/cnc-CTkUsFf7.js",
 "./assets/commands-C9S0ghb8.js",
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
 "./assets/drawnStockNow-DPCmrwxh.js",
 "./assets/engine-2QMhvqmy.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-BysjdQUr.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CZjY-8WA.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CP-PVE_O.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-Bn9Ix4wP.js",
 "./assets/host-DRNjLbq8.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-CsTTlgRr.js",
 "./assets/interior-C88ju3Tk.js",
 "./assets/island-back-CgkyKN9z.js",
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
 "./assets/node.browser-By4r1hY-.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/on-cnc-CWp_Mtga.js",
 "./assets/outlinesOut-Bse6SIwG.js",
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
 "./assets/plugin-D3-9CD5E.js",
 "./assets/plugins-CzKMJhFT.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BIuC3fIr.js",
 "./assets/price-book-CUKu0Sj_.js",
 "./assets/priceBookStore-Bjh7d_HN.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-Cy9KcsRD.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BS3j1iR-.js",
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
 "./assets/sheets-DuMOHdpZ.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-BKNcBKxU.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DlItkl3w.js",
 "./assets/sketchExport-BpFghAoS.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DwBhWWaG.js",
 "./assets/syncRun-ChDZXAva.js",
 "./assets/syncStatus-1VJ1nhAo.js",
 "./assets/template-BYwr5ONz.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-DFPcFQzh.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Baj50q8T.js",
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
