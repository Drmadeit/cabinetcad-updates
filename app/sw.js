// CabinetCAD 0.7.84: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.84-089d5834";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-v-UNWOAR.js",
 "./assets/AccessoryPicker-CKmT9bbS.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CKjWmEkE.js",
 "./assets/ArrangeTools-D-fDvQmx.js",
 "./assets/AssistantPanel-qMhxTgul.js",
 "./assets/BackupPlace-ZkZXLPRX.js",
 "./assets/BallparkDialog-CfpWhSXE.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-C0NZV0J_.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-CwI-XPK3.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-BfWdyNBT.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-RBRMLTj5.js",
 "./assets/CabinetDrawing-CkDsdVy0.js",
 "./assets/CabinetParts-DFTefkw0.js",
 "./assets/CadImport-DgW2IUA4.js",
 "./assets/CarveDialog-0OcI2_oC.js",
 "./assets/CheatSheet-xqEQU9Ge.js",
 "./assets/CncPanel-SdWKhBB6.js",
 "./assets/CncQuoteDialog-ClbKdLJ7.js",
 "./assets/CommandBox-CyTU--pF.js",
 "./assets/CommunityPanel-Cn2SvHCx.js",
 "./assets/CutListView-CFZ6ogs-.js",
 "./assets/CutViewer-RJOeQMoC.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-OfbsM1Wi.js",
 "./assets/DrawingSet-BeHOnpCI.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CQIaf6rF.js",
 "./assets/FeatureMenu-BSa6Nvvn.js",
 "./assets/FitDialog-CG23awNa.js",
 "./assets/FixtureCard-BksyNcaZ.js",
 "./assets/FridgePanelDialog-RZYhCQJt.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-BkbLpqKx.js",
 "./assets/HoodPage-CQBMUovu.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-Dbx63aJO.js",
 "./assets/InstallPacket-CSX5SLyk.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-BNNZPMzU.js",
 "./assets/JobDetailsBox-Drjg4Z7z.js",
 "./assets/LabelSheets-Dqtt3ND4.js",
 "./assets/MachineSetup-CfGufplv.js",
 "./assets/MatchOverlay-CvcCXU8X.js",
 "./assets/MaterialSwap-D6pJGFLG.js",
 "./assets/MeasureRoom-CJkyXZOs.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-BlfM-UWv.js",
 "./assets/MoneyViews-lmFD6qk_.js",
 "./assets/NotComplete-B8GUWNp0.js",
 "./assets/OrdersView-Bhvdiu06.js",
 "./assets/PartPicture-DDwPdyZn.js",
 "./assets/PatternDialog-B9DC8kPo.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-C5SrolEr.js",
 "./assets/PurchasePanel-TiNYIJ_I.js",
 "./assets/QuoteDialog-C3wPIlgj.js",
 "./assets/ReportDialog-zRbzfBrs.js",
 "./assets/RevisionsPanel-1WUkDc0K.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CnVCK7mS.js",
 "./assets/RoomPanel-DEKLzePP.js",
 "./assets/RoomPlan-ozdjXOwm.js",
 "./assets/RunSheets-D04mah5W.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-BQGQn84-.js",
 "./assets/SetUpCnc-BVvYkPj_.js",
 "./assets/ShapeCard-D9pr0wBj.js",
 "./assets/ShapeMark-Bak_h7em.js",
 "./assets/ShopDrawingsDialog-CVxgcd4C.js",
 "./assets/ShopFloor-DbFOg140.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-gORId7E-.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-CR4qph0t.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-CEZZP9-Y.js",
 "./assets/TallDoorsDialog-D3x-vgLC.js",
 "./assets/WallEditor-C8arvFWD.js",
 "./assets/WallElevation-CsxfJAxG.js",
 "./assets/WeekView-5ylh7Urs.js",
 "./assets/WhatYouMake-DLtONaYw.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-fffVFKVD.js",
 "./assets/backupRun-BXCbIsLu.js",
 "./assets/bad-spots-ssHj0_Cq.js",
 "./assets/brep-CDtU7vXa.js",
 "./assets/build-sheet-Cv7EoQGf.js",
 "./assets/cadWorker-I1HM8jwq.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-CxMqtZe1.js",
 "./assets/change-order-DZmxENFR.js",
 "./assets/changelog-B8a9pOzS.js",
 "./assets/cnc-C_2MR5gm.js",
 "./assets/commands-C7flxJip.js",
 "./assets/commands-CHUfMq3r.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-CLXvGbRI.js",
 "./assets/detail-DOdXw622.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-DW5msqnH.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-CBifPmAi.js",
 "./assets/engine-B2pThVcH.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-D8VEQ_Vd.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-C_9fDier.js",
 "./assets/hood-builder-CTJiK-NB.js",
 "./assets/hoodParts-DIk9f7lx.js",
 "./assets/index-BMXOs71l.js",
 "./assets/index-CQjaevoe.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DIHjpcoU.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DZGmYNsv.js",
 "./assets/model-LI27iYix.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CXaU-n2t.js",
 "./assets/outlinesOut-DnA6l2Tf.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-BYkMLCHJ.js",
 "./assets/pattern-B4siTfGj.js",
 "./assets/photos-D3iryZzw.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-f6EG5ztt.js",
 "./assets/plugins-BFPb0g9m.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-C604pJxb.js",
 "./assets/price-book-jw2k-Soh.js",
 "./assets/priceBookStore-Cluy30v6.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CKTzU8Bj.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-ujeUmXWB.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-C49qPZTl.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-BijhmOKP.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-B0zdIhbc.js",
 "./assets/sketchExport-CDxug93N.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-mt1q61xE.js",
 "./assets/syncRun-CbBZu-Bl.js",
 "./assets/syncStatus-ZleOnWSE.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DHPpm4N1.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-B6nOS7y0.js",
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
