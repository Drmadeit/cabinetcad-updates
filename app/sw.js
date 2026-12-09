// CabinetCAD 0.7.102: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.102-686dee78";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-CZl_-9bN.js",
 "./assets/AccessoryPicker-CMcfTg2w.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-kfZe2sTk.js",
 "./assets/ArrangeTools-DQ-LnFSF.js",
 "./assets/AssistantPanel-C3sJp8ow.js",
 "./assets/BackupPlace-CEpzvakY.js",
 "./assets/BallparkDialog-C4EeC520.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-DGZQnF0e.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-hDnzpl-C.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-CJkxmzbt.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-roJNC2SC.js",
 "./assets/CabinetDrawing-D7rKeKIN.js",
 "./assets/CabinetParts-0dl0Nc6b.js",
 "./assets/CadImport-CRY3qv8p.js",
 "./assets/CarveDialog-19SYpBFD.js",
 "./assets/CheatSheet-Bj3DFyoz.js",
 "./assets/CncPanel-DLTsnw6X.js",
 "./assets/CncQuoteDialog-X-gXjPrc.js",
 "./assets/CommandBox-CcH0vR7E.js",
 "./assets/CommunityPanel-xfwvGzZ-.js",
 "./assets/CutListView-vWNylqbe.js",
 "./assets/CutViewer-BbiEmlq6.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawerBoxPage-DXStBVjB.js",
 "./assets/DrawingSet-DR1DgBUD.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-z0s4QNrp.js",
 "./assets/FeatureMenu-BGkWiMyQ.js",
 "./assets/FitDialog-B2lu-rqu.js",
 "./assets/FixtureCard-B7vAmEi5.js",
 "./assets/FridgePanelDialog-S9DYV_oS.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-iAlJ5GXM.js",
 "./assets/HoodPage-C6ZptZRn.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DZ10105U.js",
 "./assets/InteriorEditor-B56W5JkJ.js",
 "./assets/JobDetailsBox-nmx7QqxG.js",
 "./assets/LabelSheets-rb_FOHFg.js",
 "./assets/MachineSetup-CC1iIkQ7.js",
 "./assets/MatchOverlay-CwrSpWpW.js",
 "./assets/MaterialSwap-Fk8PU-cE.js",
 "./assets/MeasureRoom-C81wtBnN.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-Ckf6vGO0.js",
 "./assets/MoneyViews-CgpjTY6a.js",
 "./assets/NotComplete-Dh3O-Gkl.js",
 "./assets/OrdersView-DPdNWovy.js",
 "./assets/PartPicture-CLPBBkUV.js",
 "./assets/PatternDialog-7a3u5MMS.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-DvWVh8re.js",
 "./assets/PurchasePanel-BYJMyMr7.js",
 "./assets/QuoteDialog-TLJgEDL6.js",
 "./assets/ReportDialog-B0ZmU61E.js",
 "./assets/RevisionsPanel-D_scxdAl.js",
 "./assets/Room3D-BIv0LvZc.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/RoomPanel-GNxyDFI8.js",
 "./assets/RoomPlan-Df2jGxLx.js",
 "./assets/RunSheets-C9L3rWvp.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-0xve8MLI.js",
 "./assets/SetUpCnc-DWB2HYXv.js",
 "./assets/ShapeCard-Co3o_CWd.js",
 "./assets/ShapeMark-D5LRmqkg.js",
 "./assets/ShopDrawingsDialog-CFUq1QdO.js",
 "./assets/ShopFloor-BAUvMnf4.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-Jo9xXZU-.js",
 "./assets/SignOffDialog-BVor9lFN.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DZt1VH94.js",
 "./assets/TallDoorsDialog-DgmzaSWH.js",
 "./assets/WallEditor-C_KybtvA.js",
 "./assets/WallElevation-BZhV7Kky.js",
 "./assets/WeekView-CHudjmkU.js",
 "./assets/WhatYouMake-Su2nC_SD.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-BatS8GOx.js",
 "./assets/backupRun-CA46drYg.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-B9d498Zj.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-HLyKy-MR.js",
 "./assets/change-order-gV0bNyLN.js",
 "./assets/changelog-DR0o4sIM.js",
 "./assets/cnc-CaNi71dV.js",
 "./assets/commands-BmXEoWHF.js",
 "./assets/commands-C3T0Ccie.js",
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
 "./assets/drawnStockNow-CqF-xkJt.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-BmFf81TJ.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-Dkhv7288.js",
 "./assets/index-BUVYIHRJ.css",
 "./assets/index-DwTspejR.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-DzrnNBpZ.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-V7vBiSwX.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-Z9bMAxsh.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-DbcCjrVZ.js",
 "./assets/node.browser-BHx68h8Y.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-BRU-IB8r.js",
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
 "./assets/plugins-DjC74Kiu.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-Z19KQpfC.js",
 "./assets/price-book-84AAz19v.js",
 "./assets/priceBookStore-B6bUEWD4.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-HG1KyRf8.js",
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
 "./assets/shopViews-Gzx0hQ2j.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-Dd9hqKqT.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-B43sNABf.js",
 "./assets/syncRun-BuIQZ5ab.js",
 "./assets/syncStatus-7kcpqG6_.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-CRjut23x.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-BuqM44ME.js",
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
