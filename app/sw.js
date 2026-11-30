// CabinetCAD 0.6.67: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.67-374dc761";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AccountPlace-3HGzXGPp.js",
 "./assets/AssistantPanel-18_H7HMH.js",
 "./assets/BackupPlace-cm_vC6LJ.js",
 "./assets/BallparkDialog-DfaB4wP-.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Bz6GqfHU.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DUEz1ffO.js",
 "./assets/BuildersPage-4ZSEEGOP.js",
 "./assets/BuildersPage-BXbNQFCY.css",
 "./assets/BuiltInDialog-D8MVN2S0.js",
 "./assets/CabinetDrawing-BwMyP0O9.js",
 "./assets/CabinetParts-DTg-NnfZ.js",
 "./assets/CadImport-Dri_VZ2h.js",
 "./assets/CarveDialog-DN65w1Lt.js",
 "./assets/CheatSheet-D7LIc326.js",
 "./assets/CncPanel-BzhxOBbw.js",
 "./assets/CommandBox-Cdkh1I_J.js",
 "./assets/CommunityPanel-BqGZqe_s.js",
 "./assets/CutListView-BJc3wv_S.js",
 "./assets/CutViewer-DHPAV4Mc.js",
 "./assets/DrawerBoxPage-mxcnpwOE.js",
 "./assets/DrawerBoxPage-pPt3rtqO.css",
 "./assets/DrawingSet-DBcQTbIe.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-BHmoMARz.js",
 "./assets/FeatureMenu-nm1IggsL.js",
 "./assets/FitDialog-QQ4bSrQ9.js",
 "./assets/FixtureCard-CYZYH44Y.js",
 "./assets/FridgePanelDialog-BvsU0oFp.js",
 "./assets/HardwarePicker-BJ_l66Jw.js",
 "./assets/HardwarePicker-BkaR6pG4.css",
 "./assets/HoodPage-POkxGUFS.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-EIWCzhMX.js",
 "./assets/InteriorEditor-CY-0ieyp.js",
 "./assets/JobDetailsBox-rcdjYxt9.js",
 "./assets/LabelSheets-DXXAlaaZ.js",
 "./assets/MachineSetup-CqsTRnH0.js",
 "./assets/MatchOverlay-7QOce5la.js",
 "./assets/MaterialSwap-CbQAfSnx.js",
 "./assets/MeasureRoom-DsyKTDt1.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-CH9GoN_w.js",
 "./assets/NotComplete-tSCsKBmU.js",
 "./assets/OrbitControls-CchZAuNP.js",
 "./assets/OrdersView-BhVVDR0c.js",
 "./assets/PartPicture-CmSZdhId.js",
 "./assets/PatternDialog-Cy28wgml.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/Photos-CgklBQKN.js",
 "./assets/PurchasePanel-Dti6eeun.js",
 "./assets/QuoteDialog-Bl0wTaoQ.js",
 "./assets/ReportDialog-B98BPsEc.js",
 "./assets/RevisionsPanel-CdLClRJJ.js",
 "./assets/Room3D-B-ci4b4Q.js",
 "./assets/RoomPanel-kUPpH6k9.js",
 "./assets/RoomPlan-B_GC6XGy.js",
 "./assets/RunSheets-BsyIuXqk.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-D5qaKWX7.js",
 "./assets/SetUpCnc-BDUYeA1x.js",
 "./assets/ShapeCard-Bf3gZlSR.js",
 "./assets/ShapeMark-D0CaPVrt.js",
 "./assets/ShopDrawingsDialog-B8OT8pQz.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShopFloor-v8TMoWHS.js",
 "./assets/ShortcutSheet-B8OdIv8k.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SignOffDialog-GxZXd92J.js",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-Cfx4Lcgf.js",
 "./assets/Tablet-BwGn8yB9.js",
 "./assets/TallDoorsDialog-BKxlKSn4.js",
 "./assets/WallEditor-CQf9-Dyi.js",
 "./assets/WallElevation-DLRljeOu.js",
 "./assets/WeekView-D2GxPNnc.js",
 "./assets/WhatYouMake-C3cNtZLC.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/account-BGCxEcy2.css",
 "./assets/account-DNWY3cup.js",
 "./assets/account-nxnLzJD7.js",
 "./assets/assistant-BBjMpXhS.js",
 "./assets/backupRun-CzKA5qHw.js",
 "./assets/bad-spots-B419nlkn.js",
 "./assets/brep-CNpSKqxP.js",
 "./assets/build-sheet-B-yQ9BhP.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-BPFeBHqm.js",
 "./assets/change-order-BJwj5jTj.js",
 "./assets/changelog-eqifddDs.js",
 "./assets/cnc-4Eaxy0hG.js",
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
 "./assets/drawnStockNow-M0aIGy3n.js",
 "./assets/engine-CR4MKaWK.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BdRsEW33.js",
 "./assets/feature-35pdXO22.js",
 "./assets/gaps-DVSffM6B.js",
 "./assets/glue-up-DbpnX7wp.js",
 "./assets/hood-builder-b2dp-KmX.js",
 "./assets/hoodParts-Cd9f0u-R.js",
 "./assets/index-C1cdv-NB.css",
 "./assets/index-DOu7V_UW.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-C6_1aDa_.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/made-of-CXF2of70.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-BS7RiM0A.js",
 "./assets/model-CGoZe_zf.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/node.browser-CtIBmeui.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/partOutlines-BHSUpxdM.js",
 "./assets/parts-Bs0HMVtS.js",
 "./assets/pattern-BwRNaw_x.js",
 "./assets/photos-GRzZUXoA.js",
 "./assets/plan-marks-J5Ze13-8.js",
 "./assets/plugins-B9-DRPdH.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/price-DlzAScEY.js",
 "./assets/price-book-DCJb71Gx.js",
 "./assets/priceBookStore-CvjTHuUP.js",
 "./assets/profiles-C7LNWP2p.js",
 "./assets/purchase-CDSBUMZB.js",
 "./assets/qr-D2Mdhv7G.js",
 "./assets/quote-CnHbTsnn.js",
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
 "./assets/shopViews-Bk6E9NC9.js",
 "./assets/shopViews.worker-MSrjxAij.js",
 "./assets/site-B0cOILG2.js",
 "./assets/sketch-DbVO51Gm.js",
 "./assets/sketchExport-CTv3Ap8c.js",
 "./assets/solid-BIT0s5H_.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/store-BkKZACDO.js",
 "./assets/syncLive-BNsqNIjL.js",
 "./assets/syncRun-Hrc1vxfH.js",
 "./assets/syncStatus-6wDbknbW.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/track-D9REZvu-.js",
 "./assets/twins-BPTRm8S7.js",
 "./assets/useQuotePages-Cp4RtUkE.js",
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
