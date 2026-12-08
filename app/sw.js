// CabinetCAD 0.7.90: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.90-89ccfdc3";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CJgcF0l7.js",
 "./assets/AccessoryPicker-CfguLc3U.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-D6x8i7BV.js",
 "./assets/ArrangeTools-B6nw1LRB.js",
 "./assets/AssistantPanel-CcpUOqpZ.js",
 "./assets/BackupPlace-BLf2zQkY.js",
 "./assets/BallparkDialog-Dxz12DMJ.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Bp-wG3pV.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-D92mKaiR.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-DTexMy7_.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-DqgcoNaO.js",
 "./assets/CabinetDrawing-40rS9rX5.js",
 "./assets/CabinetParts-BRrG_N2r.js",
 "./assets/CadImport-DxPlGRNs.js",
 "./assets/CarveDialog-BFf8WvDW.js",
 "./assets/CheatSheet-DWtAj9Zm.js",
 "./assets/CncPanel-DCdBSfOH.js",
 "./assets/CncQuoteDialog-CfDlPcI5.js",
 "./assets/CommandBox-B2ov45tY.js",
 "./assets/CommunityPanel-5g8SmKSB.js",
 "./assets/CutListView-D5WdW9bj.js",
 "./assets/CutViewer-DHLdOM1_.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-OMQ0m9Pf.js",
 "./assets/DrawingSet-CrZjr9mT.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-T8YbJn9T.js",
 "./assets/FeatureMenu-p307m6Ht.js",
 "./assets/FitDialog-uau7TPoQ.js",
 "./assets/FixtureCard-B_DuBfwp.js",
 "./assets/FridgePanelDialog-BgOna06R.js",
 "./assets/HardwarePicker-66we75qP.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-MIIdC2_9.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-Cw74JYdK.js",
 "./assets/InteriorEditor-D2O_BqET.js",
 "./assets/JobDetailsBox-D7GldZ8O.js",
 "./assets/LabelSheets-CUG0hjff.js",
 "./assets/MachineSetup-CJxgSVUy.js",
 "./assets/MatchOverlay-aqaIp7X4.js",
 "./assets/MaterialSwap-BkkyYi1F.js",
 "./assets/MeasureRoom-CDu2exPH.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-S3IYRH5S.js",
 "./assets/MoneyViews-CGtPljPz.js",
 "./assets/NotComplete-BVerIrl9.js",
 "./assets/OrdersView-BBY8WGFO.js",
 "./assets/PartPicture-DfiL_LI_.js",
 "./assets/PatternDialog-DcbRfHaV.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-D13i4kqz.js",
 "./assets/PurchasePanel-CQDYxlO6.js",
 "./assets/QuoteDialog-DYPLzBAp.js",
 "./assets/ReportDialog-BFLDAhyy.js",
 "./assets/RevisionsPanel-Ch8z93Xj.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-DEx_qvWT.js",
 "./assets/RoomPanel-vG0SDokZ.js",
 "./assets/RoomPlan-B_uXnfwn.js",
 "./assets/RunSheets-CYtAObY-.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-D69k0EiG.js",
 "./assets/SetUpCnc-BXbz8UKb.js",
 "./assets/ShapeCard-0RQd_sw9.js",
 "./assets/ShapeMark-B7ZCaaZy.js",
 "./assets/ShopDrawingsDialog-BJHPO44z.js",
 "./assets/ShopFloor-DshMyNZ6.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-CHe4PGbE.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-ChQpeZpt.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-B5CgxcFB.js",
 "./assets/TallDoorsDialog-yOTIKVOj.js",
 "./assets/WallEditor-BhBri0zC.js",
 "./assets/WallElevation-DSUMGPYW.js",
 "./assets/WeekView-BBkHNwce.js",
 "./assets/WhatYouMake-D0IJQMWH.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-Bt7ADaiI.js",
 "./assets/backupRun-Zq4PbV6r.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-BkeQMo7q.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-XV6BJ9mn.js",
 "./assets/change-order-pYxIQo1u.js",
 "./assets/changelog-ClCmKLIN.js",
 "./assets/cnc-CAACS-5l.js",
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
 "./assets/drawnStockNow-d3MZMreS.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-B8TSUkFJ.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-CGFHVXoo.js",
 "./assets/index-HjKdezX7.js",
 "./assets/index-duPOP23_.css",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-DWZXa8nD.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-mvnB2XA2.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-BGE4VGAn.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CGqPIjzJ.js",
 "./assets/outlinesOut-BrxQFt_8.js",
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
 "./assets/plugins-COqmzrbu.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-WdKu3NGe.js",
 "./assets/price-book-XwfqUk6M.js",
 "./assets/priceBookStore-CJWMDryz.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CkOomM8_.js",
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
 "./assets/shopViews-B7moTiZ1.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-DMHCIe3c.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DuSvPT45.js",
 "./assets/syncRun-ClmK1oPu.js",
 "./assets/syncStatus-D4jlSTyC.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-DTpXP723.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-t7rjbrNI.js",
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
