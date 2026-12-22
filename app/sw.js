// CabinetCAD 0.7.337: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.337-ee9a4188";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-C-s_Hxx1.js",
 "./assets/AccessoryPicker-C1qjiOCy.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CR1pQ8vL.js",
 "./assets/ArrangeTools-_I_VYB69.js",
 "./assets/AssistantPanel-BNCT8tlB.js",
 "./assets/BackupPlace-C1Jehcw8.js",
 "./assets/BallparkDialog-BZT9WbsT.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CeJswcKq.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-bYaXO46K.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-DV0NgQgc.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DClRZzjD.js",
 "./assets/CabinetDrawing-DyXubvpK.js",
 "./assets/CabinetParts-Bj3hmfeO.js",
 "./assets/CadImport-BBEVnTcy.js",
 "./assets/CarveDialog-ByAjEIN5.js",
 "./assets/CheatSheet-6Vlf3_ep.js",
 "./assets/CncPanel-B_gXA0in.js",
 "./assets/CncQuoteDialog-Y70twglg.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DRzOsUz6.js",
 "./assets/CommandBox-DPDITw3m.js",
 "./assets/CommunityPanel-Dsdf8DaB.js",
 "./assets/CutListView-CsHJ7oAC.js",
 "./assets/CutViewer-Itu99JVh.js",
 "./assets/DrawerBoxPage-DO1mNdhV.js",
 "./assets/DrawingSet-HZIs7PKs.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Be6vMypj.js",
 "./assets/FeatureMenu-COCq3KCl.js",
 "./assets/FitDialog-B3pFTgND.js",
 "./assets/FixtureCard-Ce7IEekj.js",
 "./assets/FridgePanelDialog-Cayj1L41.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-C_OLfZ8J.js",
 "./assets/HoodPage-B5D9P9rv.js",
 "./assets/HoodPage-TbRpVvwh.css",
 "./assets/HoodShapes-2o3s1Nn2.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-CjsJtz09.js",
 "./assets/InteriorEditor-Dzxcrd5c.js",
 "./assets/IslandBack-D3aG6TwW.js",
 "./assets/JobDetailsBox-D8mkBjjz.js",
 "./assets/LabelSheets-ckkCe5uU.js",
 "./assets/MachineSetup-CaWTM4Nf.js",
 "./assets/MatchOverlay-DZK-GA7z.js",
 "./assets/MaterialSwap-DmI0XUc9.js",
 "./assets/MeasureRoom-BA2_WXcK.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-D3FxEqN6.js",
 "./assets/MoneyViews-C42U0FAT.js",
 "./assets/NotComplete-BAmxkU6k.js",
 "./assets/OrdersView-UbQqFQ0b.js",
 "./assets/PartPicture-2v61j1Eb.js",
 "./assets/PatternDialog-B9dAfuMn.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-BpgVMGGD.js",
 "./assets/PurchasePanel-CBfvdrqM.js",
 "./assets/QuoteDialog-5wg7y6QN.js",
 "./assets/ReportDialog-BopPuz3L.js",
 "./assets/RevisionsPanel-TAMz9Nuz.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DyaLwPZ3.js",
 "./assets/RoomPanel-m2I_jc4p.js",
 "./assets/RoomPlan-Jx5JyaVE.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/RunSheets-ruY73Qet.js",
 "./assets/SawPlanView-BGL_s0lV.js",
 "./assets/SetUpCnc-B6LKnS9G.js",
 "./assets/ShapeCard-n-984nZT.js",
 "./assets/ShapeMark-DofxXfVE.js",
 "./assets/ShopDrawingsDialog-CzLkKJ16.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShopFloor-DAJZwkqA.js",
 "./assets/ShortcutSheet-CFphX40g.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-mbaXOIXd.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BzUt9HBq.js",
 "./assets/TallDoorsDialog-X_Ayt52g.js",
 "./assets/WallEditor-DCSelufd.js",
 "./assets/WallElevation-D2yDnt4j.js",
 "./assets/WeekView-DFAeykkX.js",
 "./assets/WhatYouMake-CBiYlmgy.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/appliances-7BTKFFDc.js",
 "./assets/assistant-DcnUObAS.js",
 "./assets/backupRun-DHB-j_MH.js",
 "./assets/bad-spots-CH_7zmDP.js",
 "./assets/book-XB71Ulht.js",
 "./assets/bought-cabinets-B0YcD2Vh.js",
 "./assets/brep-DSwN3d1G.js",
 "./assets/build-sheet-DKvna6Vf.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carry-HSa-La2X.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-BLCFft8J.js",
 "./assets/change-order-C3d57Hbp.js",
 "./assets/changelog-0HwLW4Uq.js",
 "./assets/cnc-BAXUDPbb.js",
 "./assets/commands---h5UNfJ.js",
 "./assets/commands-BZGTopi2.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CACzDPau.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-O0ja6BVh.js",
 "./assets/drawer-box-NIy_ZzNK.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DDvpABF7.js",
 "./assets/engine-DoYkAgkc.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BqYC-sza.js",
 "./assets/fixtures-DZI9sqK_.js",
 "./assets/fridge-panel-BBSQuF7e.js",
 "./assets/front-face-Dm6AEkko.js",
 "./assets/gaps-CXRngS1d.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BRmo_eyR.js",
 "./assets/hood-builder-D56oP5sJ.js",
 "./assets/hoodParts-D2cRzpgk.js",
 "./assets/host-CZv4PxmZ.js",
 "./assets/index-0KPWS5Me.css",
 "./assets/index-DtPYcgrh.js",
 "./assets/interior-C88ju3Tk.js",
 "./assets/island-back-B80w_cZG.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-P1M83vIp.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-Urmqj69Y.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-JEnOWJa_.js",
 "./assets/model-C2B3fUw3.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/nesting-Bl66gs4X.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-k76IJiMg.js",
 "./assets/on-cnc-x1WcHl86.js",
 "./assets/outlinesOut-DOeZYqlU.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-iKS-GEsJ.js",
 "./assets/photos-BzXL9of6.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-DAmOakO6.js",
 "./assets/plugin-BkGuHwBV.js",
 "./assets/plugins-DQz1Mptm.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-4f2Fi6yb.js",
 "./assets/price-book-CPxUy-BF.js",
 "./assets/priceBookStore-DEZ0Ftb3.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/purchasing-BktrrGae.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-Bae3Ps7z.js",
 "./assets/quote-record-FCze6XsM.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-CiJneBvF.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/run-DFCPPWpQ.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-Bw8V5wnE.js",
 "./assets/sheets-Ca4I5ZyZ.js",
 "./assets/shop-labels-D0wmUgwp.js",
 "./assets/shopViews-DibIJFOI.js",
 "./assets/shopViews.worker-DG-v4Gtj.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-4woGofFr.js",
 "./assets/sketchExport-BWTiGm-X.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/start-DxzSahLX.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-eN9P_3dt.js",
 "./assets/syncRun-BiU0qk-G.js",
 "./assets/syncStatus-BDW_qStq.js",
 "./assets/template-CB__tzkR.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/title-block-CV4uJvBv.js",
 "./assets/toolOrder-DksqZ-5S.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Bp4VB3Ir.js",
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
