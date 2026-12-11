// CabinetCAD 0.7.129: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.129-41c46b00";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-PVZHI3nX.js",
 "./assets/AccessoryPicker-C_wWMcqR.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-CwD18FBV.js",
 "./assets/ArrangeTools-Bbt2e9Ct.js",
 "./assets/AssistantPanel-BMmpTwM1.js",
 "./assets/BackupPlace-D7eCJC27.js",
 "./assets/BallparkDialog-Duf7SY4S.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DbBjsZnU.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BjCxMBbf.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-C5C5dKBT.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-vqwYfGdw.js",
 "./assets/CabinetDrawing-BwkgmyqA.js",
 "./assets/CabinetParts-Diq6KQxL.js",
 "./assets/CadImport-BBshYXOz.js",
 "./assets/CarveDialog-BWAOgmNc.js",
 "./assets/CheatSheet-VGCPN8IC.js",
 "./assets/CncPanel-CxyFN6lh.js",
 "./assets/CncQuoteDialog-CBnOTkc0.js",
 "./assets/CommandBox-qbTGUsP6.js",
 "./assets/CommunityPanel-Bh2SDyC_.js",
 "./assets/CutListView-XwNz3utq.js",
 "./assets/CutViewer-MBzKePgK.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-Iasjl15i.js",
 "./assets/DrawingSet-BzOveuMu.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BH-FMe5y.js",
 "./assets/FeatureMenu-BU_OUKMi.js",
 "./assets/FitDialog-B2snwxT9.js",
 "./assets/FixtureCard-Ct2CmjKd.js",
 "./assets/FridgePanelDialog-DJa9Zk-A.js",
 "./assets/HardwarePicker-B6cIeim4.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-E_SM8n2r.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-B8-RxHil.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-CmrCUqPE.js",
 "./assets/JobDetailsBox-pjRCzvOA.js",
 "./assets/LabelSheets-28aWzLXZ.js",
 "./assets/MachineSetup-Uq1s--ld.js",
 "./assets/MatchOverlay-CCkGwHda.js",
 "./assets/MaterialSwap-u32YEapq.js",
 "./assets/MeasureRoom-3LloJjlc.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-X0ZJw5Gp.js",
 "./assets/MoneyViews-BKd7EHIQ.js",
 "./assets/NotComplete-CrWOssJl.js",
 "./assets/OrdersView-CkD5rMsw.js",
 "./assets/PartPicture-BAiB_oEJ.js",
 "./assets/PatternDialog-CBDl9El8.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DLG4_mf9.js",
 "./assets/PurchasePanel-CzQAaqHM.js",
 "./assets/QuoteDialog-Ctu-lhlq.js",
 "./assets/ReportDialog-D6xyMjij.js",
 "./assets/RevisionsPanel-GHJkarbc.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DN2pOEdy.js",
 "./assets/RoomPanel-Cw4yNwbF.js",
 "./assets/RoomPlan-BCZP2FqM.js",
 "./assets/RunSheets-D1Jx1BIE.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Ie9AXB1f.js",
 "./assets/SetUpCnc-DO0oB5cc.js",
 "./assets/ShapeCard-7nthgzcR.js",
 "./assets/ShapeMark-D3RO9DVv.js",
 "./assets/ShopDrawingsDialog-jXgAIS60.js",
 "./assets/ShopFloor-DM6zsbt2.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-XdKeToDj.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-DoPaRkgG.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BQjtcSlx.js",
 "./assets/TallDoorsDialog-BVK--SgC.js",
 "./assets/WallEditor-DVMZs-lB.js",
 "./assets/WallElevation-DQdUSgKj.js",
 "./assets/WeekView-DB1GzoaP.js",
 "./assets/WhatYouMake-D3DdQQ7y.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BhdtXAXc.js",
 "./assets/backupRun-Ct13FkHD.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-DgbM0XOZ.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-B0MrgYyQ.js",
 "./assets/change-order-xpUy2QU1.js",
 "./assets/changelog-B9fORWnR.js",
 "./assets/cnc-BwkvrKX2.js",
 "./assets/commands-C3T0Ccie.js",
 "./assets/commands-C4EzJIP7.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-BXMpYqSr.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BLS72gCk.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-mUh14xC-.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-D8zJych9.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-Ctg8y2pW.js",
 "./assets/index-B2Y7A0Af.js",
 "./assets/index-BnYf91Ss.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-CE96yDOB.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-B-u4ANVH.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-30_8x_2t.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CSiMmsDL.js",
 "./assets/outlinesOut-CtlyrxCy.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/part-solid-6-QJLzEP.js",
 "./assets/partOutlines-CwERFonT.js",
 "./assets/parts-BU2WJqLu.js",
 "./assets/pattern-DHiZf_5d.js",
 "./assets/photos-C8MmmGj5.js",
 "./assets/pick-S5eFUjl3.js",
 "./assets/plan-marks-kaoOLIRG.js",
 "./assets/plugins-KAmgOMV3.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-C6LvSwGq.js",
 "./assets/price-book-CWML4XQB.js",
 "./assets/priceBookStore-fIy8ogaw.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-BVFCfmRJ.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-CDh48Sk-.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DSmx6UCz.js",
 "./assets/revisions-Cq_SYOQi.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-nZc2dVIN.css",
 "./assets/seal-lYtjStvj.js",
 "./assets/settings-DrkMICSs.js",
 "./assets/shape-views-BGEt2TV6.js",
 "./assets/shop-materials-CV8weQyZ.js",
 "./assets/shopViews-CPUVy4my.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-DiYXuSN-.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DnE4ZLG9.js",
 "./assets/syncRun-Od3Obzm7.js",
 "./assets/syncStatus-BxsTzVhd.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DSmOj6vq.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-C6h84AJ8.js",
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
