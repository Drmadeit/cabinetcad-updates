// CabinetCAD 0.6.66: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.66-020adcd5";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccountPlace-f8vejeje.js",
 "./assets/AssistantPanel-CtRi7Fnz.js",
 "./assets/BackupPlace-mKSAiFK_.js",
 "./assets/BallparkDialog-s99TXiao.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-COFLffJz.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-B48wV4ay.js",
 "./assets/BuildersPage-BXbNQFCY.css",
 "./assets/BuildersPage-CkEyD20U.js",
 "./assets/BuiltInDialog-CYVxsXZH.js",
 "./assets/CabinetDrawing-DhZ4Na0S.js",
 "./assets/CabinetParts-CjE2A86C.js",
 "./assets/CadImport-ifBkmWXn.js",
 "./assets/CarveDialog-DhI6tw6r.js",
 "./assets/CheatSheet-Bz_Ezx_Q.js",
 "./assets/CncPanel-D0KY8Jq4.js",
 "./assets/CommandBox-BTVtak7i.js",
 "./assets/CommunityPanel-DszNbfTp.js",
 "./assets/CutListView-B5BT4gT7.js",
 "./assets/CutViewer-vGMg5C9f.js",
 "./assets/DrawerBoxPage-BgWqHCMt.js",
 "./assets/DrawerBoxPage-pPt3rtqO.css",
 "./assets/DrawingSet-CCQib3vB.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-B_mxNA0N.js",
 "./assets/FeatureMenu-BMPVm9go.js",
 "./assets/FitDialog-Ra1VF6ev.js",
 "./assets/FixtureCard-Cd5i7umI.js",
 "./assets/FridgePanelDialog-DL8G1EsF.js",
 "./assets/HardwarePicker-BkaR6pG4.css",
 "./assets/HardwarePicker-gTGW-tB5.js",
 "./assets/HoodPage-BAc1wcOV.js",
 "./assets/InstallPacket-BaZwT9Ie.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-Cia3E3lg.js",
 "./assets/JobDetailsBox-ec1vtCpE.js",
 "./assets/LabelSheets-zmr_FeYc.js",
 "./assets/MachineSetup-ByX54XG-.js",
 "./assets/MatchOverlay-DbvlDLMb.js",
 "./assets/MaterialSwap-C1DKoaS-.js",
 "./assets/MeasureRoom-Bv7cEoeh.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-DY3cM-Kv.js",
 "./assets/NotComplete-BUU4bn_n.js",
 "./assets/OrbitControls-CchZAuNP.js",
 "./assets/OrdersView-BFgMpYWT.js",
 "./assets/PartPicture-B4YbCb-C.js",
 "./assets/PatternDialog-DPYtw7qp.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-YySYheqO.js",
 "./assets/PurchasePanel-CqleFUyl.js",
 "./assets/QuoteDialog-CGuwQb74.js",
 "./assets/ReportDialog-CXP7zRNH.js",
 "./assets/RevisionsPanel-ChnZA1aT.js",
 "./assets/Room3D-BPUzY5N2.js",
 "./assets/RoomPanel-C1IR8SOh.js",
 "./assets/RoomPlan-DWQpY3sb.js",
 "./assets/RunSheets-BspTIXDk.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CxZ3ZEzq.js",
 "./assets/SetUpCnc-yJi2n0Dy.js",
 "./assets/ShapeCard-BNOohm-o.js",
 "./assets/ShapeMark-DM_ckeMu.js",
 "./assets/ShopDrawingsDialog-EsoTG8L1.js",
 "./assets/ShopFloor-CbupuKqi.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-B202eDCN.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-D0geeOD6.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-Cfx4Lcgf.js",
 "./assets/Tablet-DmeiauSV.js",
 "./assets/TallDoorsDialog-BRXbPciP.js",
 "./assets/WallEditor-DQBOLr1v.js",
 "./assets/WallElevation-V2MgmQbb.js",
 "./assets/WeekView-H85A26Ch.js",
 "./assets/WhatYouMake-iyjYRtqY.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-B7HqS-8k.js",
 "./assets/backupRun-BMMZSRDT.js",
 "./assets/bad-spots-B419nlkn.js",
 "./assets/brep-CNpSKqxP.js",
 "./assets/build-sheet-BTo_HOQS.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-DpIqxOqS.js",
 "./assets/change-order-Dcd3Edyu.js",
 "./assets/changelog-37_XL81n.js",
 "./assets/cnc-CVnF3Lxm.js",
 "./assets/commands-BakO55iS.js",
 "./assets/commands-Bi3HOgwd.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-CpXX-KKI.js",
 "./assets/design-BxXyolEY.js",
 "./assets/detail-B_Vj5XWL.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-BlL9Tort.js",
 "./assets/engine-CR4MKaWK.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BdRsEW33.js",
 "./assets/feature-35pdXO22.js",
 "./assets/gaps-DVSffM6B.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-b2dp-KmX.js",
 "./assets/hoodParts-B9Kp1hvk.js",
 "./assets/index-C_rMeOA0.css",
 "./assets/index-ClhTGjyD.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DDf86LnR.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/made-of-CXF2of70.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-BS7RiM0A.js",
 "./assets/model-DEraZ270.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DJvoo5H5.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/partOutlines-BHSUpxdM.js",
 "./assets/parts-Bs0HMVtS.js",
 "./assets/pattern-BwRNaw_x.js",
 "./assets/photos-GRzZUXoA.js",
 "./assets/plan-marks-J5Ze13-8.js",
 "./assets/plugins-ateDdkYj.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-D3Aa180I.js",
 "./assets/price-book-OSbu1FAV.js",
 "./assets/priceBookStore-DyZ5HUzv.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CHB9mLcK.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-DN2kMk1b.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-CeQk7GO8.js",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-CsOyn2TL.js",
 "./assets/shopViews-C2zwwI8S.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DbVO51Gm.js",
 "./assets/sketchExport-Buj7nj7T.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-CU4Qrj_p.js",
 "./assets/syncRun-B7AxMA5G.js",
 "./assets/syncStatus-JZ4WUX0q.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BnVuplG6.js",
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
