// CabinetCAD 0.7.92: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.92-bfdf9664";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-0MVqsr5i.js",
 "./assets/AccessoryPicker-0zJhr2Zx.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-BYJ9a1jD.js",
 "./assets/ArrangeTools-CBXacraG.js",
 "./assets/AssistantPanel-CB0lEcV8.js",
 "./assets/BackupPlace-DUaH7dVN.js",
 "./assets/BallparkDialog-CMdHpcPt.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-CWkC7V7a.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-BvZEt8xI.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-BkT7JbET.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DrLepISg.js",
 "./assets/CabinetDrawing-C_FEVORj.js",
 "./assets/CabinetParts-e4xJ4LmF.js",
 "./assets/CadImport-DNYgRQoh.js",
 "./assets/CarveDialog-DL7PgwBR.js",
 "./assets/CheatSheet-DojWoPPR.js",
 "./assets/CncPanel-3NBxq0J7.js",
 "./assets/CncQuoteDialog-DrX8sCUw.js",
 "./assets/CommandBox-G2kp8L6I.js",
 "./assets/CommunityPanel-DuKwyMLE.js",
 "./assets/CutListView-o0pKf5Kf.js",
 "./assets/CutViewer-D3k0bnvm.js",
 "./assets/DrawerBoxPage-CBbto-XI.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-DVG38bPR.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-Dn1VubNQ.js",
 "./assets/FeatureMenu-BQsOHjzh.js",
 "./assets/FitDialog-B_dysb2R.js",
 "./assets/FixtureCard-DJ3FsKaR.js",
 "./assets/FridgePanelDialog-CrZJJkkb.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DqLIZxKZ.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-DhcgrfO5.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-B4d76B81.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-DjLE4G9o.js",
 "./assets/JobDetailsBox-Duxn_nPc.js",
 "./assets/LabelSheets-Ck8cP1BZ.js",
 "./assets/MachineSetup-CcAizoR-.js",
 "./assets/MatchOverlay-DXJxy_uO.js",
 "./assets/MaterialSwap-EzdzFISY.js",
 "./assets/MeasureRoom-DTK9c9MN.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-CrGHDoxV.js",
 "./assets/MoneyViews-DtXnld05.js",
 "./assets/NotComplete-BrfTD7IQ.js",
 "./assets/OrdersView-DkLO6NeK.js",
 "./assets/PartPicture-wMWVSsEP.js",
 "./assets/PatternDialog-CLm2RczA.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DXexPD9o.js",
 "./assets/PurchasePanel-_JS1f4Jn.js",
 "./assets/QuoteDialog-Dyoj4XZC.js",
 "./assets/ReportDialog-BZFX85Zk.js",
 "./assets/RevisionsPanel-Du8ClT1d.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-B_Q_1ItW.js",
 "./assets/RoomPanel-DlZ7LDLZ.js",
 "./assets/RoomPlan-Bn4b-yKD.js",
 "./assets/RunSheets-8n9MPplN.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-CM1TcoF3.js",
 "./assets/SetUpCnc-CgB7trHX.js",
 "./assets/ShapeCard-CGroAAN9.js",
 "./assets/ShapeMark-eNkLyQVW.js",
 "./assets/ShopDrawingsDialog-DF6BB3G7.js",
 "./assets/ShopFloor-DElHnkHh.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-DPItrogR.js",
 "./assets/SignOffDialog-BdImaUOb.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-D69E9Ie1.js",
 "./assets/TallDoorsDialog-mTRozEFw.js",
 "./assets/WallEditor-C5MpwNEJ.js",
 "./assets/WallElevation-jAJ-qPB9.js",
 "./assets/WeekView-g3qBYLCA.js",
 "./assets/WhatYouMake-C9kVl8u-.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-RIiSgObK.js",
 "./assets/backupRun-DnhTDHI2.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-CrEMGnuN.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-Cf717_Tc.js",
 "./assets/change-order-CshAhvY-.js",
 "./assets/changelog-Dv1afK4M.js",
 "./assets/cnc-CM7bwVEN.js",
 "./assets/commands-C3T0Ccie.js",
 "./assets/commands-D9VxHH-Y.js",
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
 "./assets/drawnStockNow-CA_hXUcH.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-Ht7pFlus.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-CJ_qna_s.js",
 "./assets/index-3RHh-EUK.css",
 "./assets/index-GjbGZ4CT.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-DWZXa8nD.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-2E4eMF0F.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-DGvHDQn3.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-DGoz9bDV.js",
 "./assets/outlinesOut-Bnm2Cu_L.js",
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
 "./assets/plugins-mr5z6vKf.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DqacNrUh.js",
 "./assets/price-book-PA36FdJK.js",
 "./assets/priceBookStore-BOoFpntE.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DSO_roQn.js",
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
 "./assets/shopViews-Bx1pDNW5.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-COXn3puw.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-T_-Pa-46.js",
 "./assets/syncRun-Dod6X3fW.js",
 "./assets/syncStatus-nju-gyju.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-Dv_qFTSk.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-B35VLycB.js",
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
