// CabinetCAD 0.7.193: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.193-477034ac";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-NTXhFK8h.js",
 "./assets/AccessoryPicker-B4vLt17z.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-C6nzR2Qw.js",
 "./assets/ArrangeTools-7RstkF9n.js",
 "./assets/AssistantPanel-Co5wkO9X.js",
 "./assets/BackupPlace-BHVqHrdp.js",
 "./assets/BallparkDialog-BxQBohSl.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-HMRCwxhh.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-PBHHAkNB.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-By7sMe3J.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-B2lhsjpQ.js",
 "./assets/CabinetDrawing-VNTRaxcp.js",
 "./assets/CabinetParts-DsG_fq46.js",
 "./assets/CadImport-XN5dzGWI.js",
 "./assets/CarveDialog-D3Vhyr-s.js",
 "./assets/CheatSheet-CnevAqLG.js",
 "./assets/CncPanel--FYQkkSk.js",
 "./assets/CncQuoteDialog-DTwafZjz.js",
 "./assets/CncZonePage-BFcElbQX.css",
 "./assets/CncZonePage-DQnDJ9Kc.js",
 "./assets/CommandBox-DilIBC56.js",
 "./assets/CommunityPanel-ZG6f6bFS.js",
 "./assets/CutListView-BzAuUc97.js",
 "./assets/CutViewer-BpWsEWy5.js",
 "./assets/DrawerBoxPage-l5mKuT27.js",
 "./assets/DrawingSet-CKskAoM-.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BphlbeI2.js",
 "./assets/FeatureMenu-DhoShEqZ.js",
 "./assets/FitDialog-CwvsrLkZ.js",
 "./assets/FixtureCard-D_7ZjESY.js",
 "./assets/FridgePanelDialog-C3bp8Kxq.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-CgfGERBd.js",
 "./assets/HoodPage-4UkkuioE.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-qpHW-UdM.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-CmiBAb5k.js",
 "./assets/InteriorEditor-D3qfWRdB.js",
 "./assets/JobDetailsBox-BL3Mg71r.js",
 "./assets/LabelSheets-CsphvgW9.js",
 "./assets/MachineSetup-1W1RugQZ.js",
 "./assets/MatchOverlay-DlJHYufG.js",
 "./assets/MaterialSwap-BozhStXG.js",
 "./assets/MeasureRoom-DB_sHWoo.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-C0FXFJvB.js",
 "./assets/MoneyViews-CA3T5vWz.js",
 "./assets/NotComplete-Dih7nvQG.js",
 "./assets/OrdersView-hej9n9At.js",
 "./assets/PartPicture-DSVa3Py7.js",
 "./assets/PatternDialog-SOhpFlBA.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CgQitOYh.js",
 "./assets/PurchasePanel-DcUqjDaC.js",
 "./assets/QuoteDialog-B9hf-SXB.js",
 "./assets/ReportDialog-Bchz7AnO.js",
 "./assets/RevisionsPanel-DueWi431.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CBrErTUP.js",
 "./assets/RoomPanel-DrJjJR08.js",
 "./assets/RoomPlan-0HyTnmRp.js",
 "./assets/RunSheets-BGD9W0hT.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BniCCogx.js",
 "./assets/SetUpCnc-C4DA0JsD.js",
 "./assets/ShapeCard-N-cpJgoD.js",
 "./assets/ShapeMark-DrbhSGs7.js",
 "./assets/ShopDrawingsDialog-q7Z0bhkX.js",
 "./assets/ShopFloor-3xxYSBdm.js",
 "./assets/ShopFloor-BA5do2f_.css",
 "./assets/ShortcutSheet-BAtYg54O.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-gCKXpPYT.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BdBXsgCT.js",
 "./assets/TallDoorsDialog-CBKxkizs.js",
 "./assets/WallEditor-DAMNCqcq.js",
 "./assets/WallElevation-CmiAkkGE.js",
 "./assets/WeekView-DzQbL-HO.js",
 "./assets/WhatYouMake-CYs3yr06.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-B7_Pfzqc.js",
 "./assets/backupRun-vORIvQi1.js",
 "./assets/bad-spots-CYCmnuhl.js",
 "./assets/brep-CdxJa4mI.js",
 "./assets/build-sheet-BFTfsocc.js",
 "./assets/cadWorker-DnD08jpY.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-CpgR4gHN.js",
 "./assets/change-order-Do2OH5cf.js",
 "./assets/changelog-D8RyIRMN.js",
 "./assets/cnc-Bwu8O_JV.js",
 "./assets/commands-CjVQRpx_.js",
 "./assets/commands-wnfsJ41U.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-T88is-Us.js",
 "./assets/curves-BZ2mT_U-.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-CBnLaxJa.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DGmPBPXY.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-DcriZsoj.js",
 "./assets/engine-Bpei4RrG.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-Dzc6eYyW.js",
 "./assets/gaps-Cgs7ZWBY.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-fsi8LNED.js",
 "./assets/hood-builder-CZI8HCZG.js",
 "./assets/hoodParts-D4etH4qd.js",
 "./assets/index-BObdwG6Q.css",
 "./assets/index-DI5S89nr.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-CpiSD0cX.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DdTHQ5FB.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-B6OMEMjq.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-CKRemB8c.js",
 "./assets/model-B7OQFfPe.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-KtIaMTQx.js",
 "./assets/outlinesOut-CEK8GpPC.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-DMaSwhqi.js",
 "./assets/part-solid-CHf6IpI_.js",
 "./assets/partOutlines-Dvf-AzOm.js",
 "./assets/parts-D5Wx_i4E.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-BjHmT-M5.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-BH8E8P5J.js",
 "./assets/plugins-CVXrCsIp.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-BfE82RxE.js",
 "./assets/price-book-DUAJiqHt.js",
 "./assets/priceBookStore-CbTw537C.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CwOa3hA0.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-D8Ihv8g-.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-DJV8khuF.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-DJUmSw-H.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-BaoJBymP.js",
 "./assets/sketchExport-BX_Inblo.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BTXLhziX.js",
 "./assets/syncRun-DKqnwMNO.js",
 "./assets/syncStatus-CtyLFSgf.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-AE2GhYPb.js",
 "./assets/track-AwuD8rd0.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-TfpKtheI.js",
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
