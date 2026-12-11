// CabinetCAD 0.7.150: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.150-8972a360";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-kzblsDa9.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccessoryPicker-lD3mhrmi.js",
 "./assets/AccountPlace-dHXFbKAP.js",
 "./assets/ArrangeTools-CzKsuza_.js",
 "./assets/AssistantPanel-C-Ofr6NJ.js",
 "./assets/BackupPlace-Cts06ADL.js",
 "./assets/BallparkDialog-coADco3R.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-GsYoUABI.js",
 "./assets/BuildSheets-5Kr3dLEm.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-rNmjfXkQ.js",
 "./assets/BuildersPage-C63sh9Mk.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-CZvxRe_3.js",
 "./assets/CabinetDrawing-CD_4hMoV.js",
 "./assets/CabinetParts-DSwjF6hR.js",
 "./assets/CadImport-BhsKSDTs.js",
 "./assets/CarveDialog-DduabzB1.js",
 "./assets/CheatSheet-Bv3EqeOD.js",
 "./assets/CncPanel-D0B_7kXB.js",
 "./assets/CncQuoteDialog-BI1wzpgU.js",
 "./assets/CncZonePage-8gH4HWOO.css",
 "./assets/CncZonePage-C-G6VboP.js",
 "./assets/CommandBox-DXCuJ-eG.js",
 "./assets/CommunityPanel-CQLQMQG4.js",
 "./assets/CutListView-C0W0bTfF.js",
 "./assets/CutViewer-BSn8RVoW.js",
 "./assets/DrawerBoxPage-ADudXxUM.js",
 "./assets/DrawingSet-DZjcYKMs.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BA0czYuc.js",
 "./assets/FeatureMenu-Y6_veCG3.js",
 "./assets/FitDialog-BAiXFSGZ.js",
 "./assets/FixtureCard-B1BjO7Sb.js",
 "./assets/FridgePanelDialog-CtEuZXxc.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-BqXMeCrg.js",
 "./assets/HoodPage-BGKXvtfB.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-C658ihvc.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-Dvng3nOi.js",
 "./assets/JobDetailsBox-BJp0wF--.js",
 "./assets/LabelSheets-DaGQXbw-.js",
 "./assets/MachineSetup-D7Dh5tVu.js",
 "./assets/MatchOverlay-C6Y4jm-A.js",
 "./assets/MaterialSwap-5ALIrLq6.js",
 "./assets/MeasureRoom-BjpZgZLD.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-8aFK5lQy.js",
 "./assets/MoneyViews-BrCtMr0R.js",
 "./assets/NotComplete-DYx4XALm.js",
 "./assets/OrdersView-BNOU8OFi.js",
 "./assets/PartPicture-BPake5qI.js",
 "./assets/PatternDialog-C7mHi0c2.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CJA5p5IC.js",
 "./assets/PurchasePanel-6VOtnUYT.js",
 "./assets/QuoteDialog-CZJ3CQsR.js",
 "./assets/ReportDialog-DazsW6Z4.js",
 "./assets/RevisionsPanel-Cqgjr5mn.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CQpq7d9J.js",
 "./assets/RoomPanel-CWCXgBfT.js",
 "./assets/RoomPlan-Cx7_M-S7.js",
 "./assets/RunSheets-6gOhVasY.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-vx09upDG.js",
 "./assets/SetUpCnc-4G6PyotP.js",
 "./assets/ShapeCard-CBPL8jGr.js",
 "./assets/ShapeMark-BRdF0Zy4.js",
 "./assets/ShopDrawingsDialog-B-sHnzKf.js",
 "./assets/ShopFloor-D3thaTUn.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-CW2D-dw0.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-Cm-VDcqb.js",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-DTgYqKuO.js",
 "./assets/TallDoorsDialog-DzRLkouN.js",
 "./assets/WallEditor-7V4-CpDv.js",
 "./assets/WallElevation-Dpz2YaX7.js",
 "./assets/WeekView-DSgwd4VQ.js",
 "./assets/WhatYouMake-_j2rPFKs.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-G0TygJ3v.js",
 "./assets/backupRun-B6F1TeLF.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-CBLCaPZa.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-DJTZNvy4.js",
 "./assets/change-order-BI1PfmYo.js",
 "./assets/changelog-BC30Z7Lz.js",
 "./assets/cnc-BoJOb5Pb.js",
 "./assets/commands-C3T0Ccie.js",
 "./assets/commands-Du3UU5by.js",
 "./assets/core-BDLQIKQw.js",
 "./assets/core-settings-m1vmTzWW.js",
 "./assets/curve-tmfE8tbY.js",
 "./assets/design-MltN3WGd.js",
 "./assets/detail-B_pZxELa.js",
 "./assets/dist-js-CsHmFPPj.js",
 "./assets/dist-js-DhiNqmcE.js",
 "./assets/dist-js-mqTfPP_n.js",
 "./assets/door-order-BLS72gCk.js",
 "./assets/drag-rvCLFdS8.js",
 "./assets/drawer-box-CRqLnN2Q.css",
 "./assets/drawn-stock-CZ-LgTsJ.js",
 "./assets/drawnStockNow-wgmQQpyW.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CkrFvRLL.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-Du6QStDw.js",
 "./assets/index-DDZU0xkx.css",
 "./assets/index-DkF_9RSi.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-BSdYsA9c.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-OGQApk_Q.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-Cus4Kcfa.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-C8YuM5bW.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/outlinesOut-DA9ZleW8.js",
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
 "./assets/plugins-BQdnDFp2.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-CDWbla6N.js",
 "./assets/price-book-lKAXkBxz.js",
 "./assets/priceBookStore-B4jzBlrM.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DBj15VoI.js",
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
 "./assets/shopViews-D_CGEUr3.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-ydr7rtCN.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-DjRiIN_e.js",
 "./assets/syncRun-B4ArHf_z.js",
 "./assets/syncStatus-B71bCjJt.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-EiJS-CEj.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-B4_tvFPb.js",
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
