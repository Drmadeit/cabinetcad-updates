// CabinetCAD 0.7.128: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.7.128-9f9f6087";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccessoriesPage-1RkxUhfn.js",
 "./assets/AccessoryPicker-TJZVvU1l.js",
 "./assets/AccessoryPicker-kZR2XViO.css",
 "./assets/AccountPlace-KCaHIS-1.js",
 "./assets/ArrangeTools-8_FOEgPc.js",
 "./assets/AssistantPanel-BDmlgawm.js",
 "./assets/BackupPlace-CtU4qK5u.js",
 "./assets/BallparkDialog-CnW1Zbqc.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-BktEOMbq.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-Bf_LebOP.js",
 "./assets/BuilderShell-DZtAzglM.css",
 "./assets/BuilderShell-upSQ99JD.js",
 "./assets/BuildersPage-BAJajv2A.js",
 "./assets/BuildersPage-Y4ALXUEq.css",
 "./assets/BuiltInDialog-BsQtcrQO.js",
 "./assets/CabinetDrawing-BAw7xWgF.js",
 "./assets/CabinetParts-DeH3O02U.js",
 "./assets/CadImport-D2I0LfGx.js",
 "./assets/CarveDialog-D5JZ5GS-.js",
 "./assets/CheatSheet-DivkimaU.js",
 "./assets/CncPanel-CQmw5_da.js",
 "./assets/CncQuoteDialog-C_mXZ82H.js",
 "./assets/CommandBox-dwhuOplA.js",
 "./assets/CommunityPanel-LguFgnhO.js",
 "./assets/CutListView-DkRtr-lt.js",
 "./assets/CutViewer-B_djeF-_.js",
 "./assets/DrawerBoxPage-7s6q7vfR.js",
 "./assets/DrawerBoxPage-CRqLnN2Q.css",
 "./assets/DrawingSet-DBHwUSoZ.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-DYZxVag9.js",
 "./assets/FeatureMenu-AXk9nevH.js",
 "./assets/FitDialog-B6FejjTs.js",
 "./assets/FixtureCard-ClbS_cAe.js",
 "./assets/FridgePanelDialog-DUIxskZ1.js",
 "./assets/HardwarePicker-BYAy2CEs.css",
 "./assets/HardwarePicker-DaKVOwMe.js",
 "./assets/HoodPage-CgMHoeHm.css",
 "./assets/HoodPage-hos7OAuI.js",
 "./assets/HoodShapes-DwkmbyoJ.js",
 "./assets/InstallPacket-76LH5cfd.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InteriorEditor-yJa5VcDU.js",
 "./assets/JobDetailsBox-BhtyXwAh.js",
 "./assets/LabelSheets-BOOGGQuR.js",
 "./assets/MachineSetup-BVISJLbf.js",
 "./assets/MatchOverlay-CbbZ15GR.js",
 "./assets/MaterialSwap-DyW6Hsj7.js",
 "./assets/MeasureRoom-DqTNwdAD.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/Model3D-DwuUMmg3.js",
 "./assets/MoneyViews-Cj2jUlfr.js",
 "./assets/NotComplete-DL_2mEj9.js",
 "./assets/OrdersView-D6X2gKAn.js",
 "./assets/PartPicture-CkelY8ua.js",
 "./assets/PatternDialog-BwGzgQkI.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-Cryqv0wA.js",
 "./assets/PurchasePanel-CWW5VOIq.js",
 "./assets/QuoteDialog-zoauznAd.js",
 "./assets/ReportDialog-COL_jC32.js",
 "./assets/RevisionsPanel-Ckr0ueIy.js",
 "./assets/Room3D-BR4AoM2Y.css",
 "./assets/Room3D-CvY6OaGM.js",
 "./assets/RoomPanel-Dj6x4oqE.js",
 "./assets/RoomPlan-BML-LhW4.js",
 "./assets/RunSheets-DRvxA66O.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-D-mgVb3e.js",
 "./assets/SetUpCnc-D61zEacP.js",
 "./assets/ShapeCard-BkseMupD.js",
 "./assets/ShapeMark-Dyhm0_FN.js",
 "./assets/ShopDrawingsDialog-Dj-dbi5c.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShopFloor-uBGDGp2L.js",
 "./assets/ShortcutSheet-BPADP3KZ.js",
 "./assets/SignOffDialog-BOH3QxZV.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-BwYTxCIZ.js",
 "./assets/SourceKey-M2dZNPlS.js",
 "./assets/Tablet-BlkMD9hy.js",
 "./assets/TallDoorsDialog-B-lhBo8p.js",
 "./assets/WallEditor-CTwN9D4i.js",
 "./assets/WallElevation-BwG8zjLh.js",
 "./assets/WeekView-DC4I7XHZ.js",
 "./assets/WhatYouMake-Cjm2EL72.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-DLsxD7Rd.js",
 "./assets/account-DtndRv2b.js",
 "./assets/account-U1nv4XN7.css",
 "./assets/assistant-ByispBrK.js",
 "./assets/backupRun-tjS0tMuP.js",
 "./assets/bad-spots-RYcDgPbs.js",
 "./assets/brep-DhZ2qbmY.js",
 "./assets/build-sheet-D05_m8MN.js",
 "./assets/cadWorker-CK7DSLg2.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-CE03JH-X.js",
 "./assets/change-list-Daz1Y1g-.js",
 "./assets/change-order-BmvjpS9D.js",
 "./assets/changelog-CoD35exi.js",
 "./assets/cnc-CusCugqS.js",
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
 "./assets/drawnStockNow-Cl9QdnYB.js",
 "./assets/engine-CmzljsW0.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-B7t8Hj-M.js",
 "./assets/feature-BFU5oCH_.js",
 "./assets/gaps-Bh1lKVTn.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hello-CLigPFTu.js",
 "./assets/hood-builder-BGch5C14.js",
 "./assets/hoodParts-_yAZNDZ8.js",
 "./assets/index-BnYf91Ss.css",
 "./assets/index-XJ0O6dvw.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jobfile-CE96yDOB.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-DfkTFR0j.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/machined-face-UiB1ipCr.js",
 "./assets/made-of-DUlhQA0R.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-DmQQ_7-c.js",
 "./assets/model-Dn8RhcqX.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nav-B6p5mDtj.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CJLf_3q3.js",
 "./assets/outlinesOut-aOc_tlYO.js",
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
 "./assets/plugins-tXl-mENi.js",
 "./assets/pocket-shape-BkDIZEdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-B26ti-XR.js",
 "./assets/price-book-CruIbcwM.js",
 "./assets/priceBookStore-CN4Ddmwh.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-DB0IJI12.js",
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
 "./assets/shopViews-D4IHIYhS.js",
 "./assets/shopViews.worker-Dbx137iJ.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-CnYlzdaF.js",
 "./assets/sketchExport-CnWQrS4t.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-vqQwp1k1.js",
 "./assets/syncRun-BT4l2yxM.js",
 "./assets/syncStatus-DeBI3bSq.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/toolOrder-4Clb-FSl.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-c3KPRDds.js",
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
