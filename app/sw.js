// CabinetCAD 0.6.47: the files for working offline. Written by the build (app/src/offline.ts).
const STORE = "cabinetcad-0.6.47-d7c24e0c";
const PICTURES = "cabinetcad-pictures";
const FILES = [
 "./",
 "./assets/AssistantPanel-BhcKF4mN.js",
 "./assets/BallparkDialog-BiDOYeVv.js",
 "./assets/BoughtCard-DBlIuNPb.js",
 "./assets/BoughtCatalog-Bfeb6IKd.js",
 "./assets/BuildSheets-A3K-Q3zK.css",
 "./assets/BuildSheets-DdqIp3TI.js",
 "./assets/BuiltInDialog-BoK_WJAL.js",
 "./assets/CabinetParts-COy80em_.js",
 "./assets/CadImport-CrvkVTRh.js",
 "./assets/CarveDialog-CPmliMzv.js",
 "./assets/CheatSheet-DeL-skN5.js",
 "./assets/CncPanel-s6UqCbsT.js",
 "./assets/CommandBox-D27mrwle.js",
 "./assets/CommunityPanel-zAhXuJsw.js",
 "./assets/CutListView-BAk_UyuC.js",
 "./assets/CutViewer-CraNlRCe.js",
 "./assets/DrawingSet-ngDClk7x.js",
 "./assets/EmptyNext-Cuxsd_fz.js",
 "./assets/ExplodedPicture-CXY9EjQK.js",
 "./assets/FeatureMenu-Bj_iA6SC.js",
 "./assets/FitDialog-CSD3f-tS.js",
 "./assets/FixtureCard-DFW5Z5TX.js",
 "./assets/FridgePanelDialog-CcWKqMBm.js",
 "./assets/HardwarePicker-B6lVVZWM.js",
 "./assets/HardwarePicker-BkaR6pG4.css",
 "./assets/HoodPage-BHe71gTN.js",
 "./assets/InstallPacket-Cj0dj0CR.css",
 "./assets/InstallPacket-DQ4rCn0B.js",
 "./assets/InteriorEditor-BvhTh33E.js",
 "./assets/JobDetailsBox-BM-mO7Av.js",
 "./assets/LabelSheets-DN313A6X.js",
 "./assets/MachineSetup-BG-z6KYM.js",
 "./assets/MatchOverlay-mjG1rwhJ.js",
 "./assets/MaterialSwap-tco7b_wy.js",
 "./assets/MeasureRoom-DLcC4POk.js",
 "./assets/MeasureRoom-SJNd6vYN.css",
 "./assets/MoneyViews-Ciejwbs7.js",
 "./assets/NotComplete-D1QVe1Hu.js",
 "./assets/OrbitControls-CchZAuNP.js",
 "./assets/OrdersView-DV_3quNy.js",
 "./assets/PartPicture-B27BtDi2.js",
 "./assets/PatternDialog-D1rS8FdL.js",
 "./assets/Photos-B-2E4FfL.js",
 "./assets/Photos-BAjMu_pQ.css",
 "./assets/PurchasePanel-PKYNEYZ7.js",
 "./assets/QuoteDialog-CAK2BK5b.js",
 "./assets/ReportDialog-D7yZvfEJ.js",
 "./assets/RevisionsPanel-vz3T869n.js",
 "./assets/Room3D-CX6QXIvc.js",
 "./assets/RoomPanel-kd2-XAHn.js",
 "./assets/RunSheets-COglVu1h.js",
 "./assets/RunSheets-ZnQww_JZ.css",
 "./assets/SawPlanView-Dl7kxPpm.js",
 "./assets/SetUpCnc-C6DWrpHN.js",
 "./assets/ShapeCard-CH-Q01_0.js",
 "./assets/ShapeMark-Bh30n4Xw.js",
 "./assets/ShopDrawingsDialog-B-AVmiT3.js",
 "./assets/ShopFloor-D8QEwwyT.js",
 "./assets/ShopFloor-OJtgvzig.css",
 "./assets/ShortcutSheet-D5XMLy2I.js",
 "./assets/SignOffDialog-BS-RTE1p.js",
 "./assets/SignOffDialog-C6FeitXv.css",
 "./assets/SizeKey-TsOEBBv1.js",
 "./assets/SourceKey-WfJ5sY0a.js",
 "./assets/Tablet-BtJXG8-L.js",
 "./assets/TallDoorsDialog-DGoyPEZK.js",
 "./assets/WallEditor-CpO0lx94.js",
 "./assets/WeekView-BR4R4uB3.js",
 "./assets/WhatYouMake-DJiRt06-.js",
 "./assets/__vite-browser-external-BDfy7Drd.js",
 "./assets/assistant-Ek1GqPOU.js",
 "./assets/bad-spots-BuB_yVrp.js",
 "./assets/brep-B7nF9-Bz.js",
 "./assets/build-sheet-eztkhoPz.js",
 "./assets/cadWorker-DSUT5jOK.js",
 "./assets/canonical-1ePi2DHk.js",
 "./assets/carving-C5Xq3EEz.js",
 "./assets/change-list-CScALp51.js",
 "./assets/change-order-BiDWDRLV.js",
 "./assets/changelog-DbWmEsbK.js",
 "./assets/commands-BaE0pfW1.js",
 "./assets/commands-YRFwLWmq.js",
 "./assets/core-settings-BgGPxpO8.js",
 "./assets/curve-BDcpXPB6.js",
 "./assets/design-aJHAkqs5.js",
 "./assets/detail-DTOpjk8b.js",
 "./assets/dist-js-CMxIhSlH.js",
 "./assets/dist-js-kU18lwVN.js",
 "./assets/engine-woC9jpso.js",
 "./assets/error-wJ5RwKpd.js",
 "./assets/explode-BdRsEW33.js",
 "./assets/gaps-DRzeKJHU.js",
 "./assets/hoodParts-BYMVyFlX.js",
 "./assets/index-C-sXBD3L.css",
 "./assets/index-Dg2IWs6f.js",
 "./assets/interior-BxcngLm3.js",
 "./assets/job-Dj51Cqur.js",
 "./assets/jsx-runtime-LKYXHABd.js",
 "./assets/layout-Btm4SYjN.js",
 "./assets/length-ClSdBLLI.js",
 "./assets/make-room-Bp95-6Ln.js",
 "./assets/manifold-B_yLhOkb.wasm",
 "./assets/manifold-CTw4Ny39.js",
 "./assets/match-Dzbfslza.js",
 "./assets/model-FmEP4COj.js",
 "./assets/name-Qz5Gfkdi.js",
 "./assets/nesting-tp4Vhu9i.js",
 "./assets/node.browser-BYwpfn0E.js",
 "./assets/node.browser-CGfFuoKj.js",
 "./assets/package-BC-mQXLi.js",
 "./assets/paper-JOVPt9pa.js",
 "./assets/paperOut-CYhew46w.js",
 "./assets/partOutlines-Bm9-RTZI.js",
 "./assets/parts-DVHci1Jv.js",
 "./assets/pattern-nlpd3Bgl.js",
 "./assets/photos-B8B8UL5k.js",
 "./assets/pick-DMGUF-4K.js",
 "./assets/preload-helper-DclECHGd.js",
 "./assets/priceBookStore-DnauU5kI.js",
 "./assets/quote-DEtwxEpd.js",
 "./assets/react-DlmbjZJV.js",
 "./assets/refit-DdErX8LM.js",
 "./assets/reruns-DJp7hBH0.js",
 "./assets/resolve-DWdzRD9h.js",
 "./assets/rolldown-runtime-XKyaHtl9.js",
 "./assets/saw-orders-BNXxIBP-.css",
 "./assets/settings-BZPt6-Rs.js",
 "./assets/shape-views-BMbVOyGl.js",
 "./assets/shopViews-DR8PGZI_.js",
 "./assets/shopViews.worker-Bx2PAiDs.js",
 "./assets/site-B0cOILG2.js",
 "./assets/stepWrite-mH-5Q155.js",
 "./assets/takeoff-npWfmKQj.js",
 "./assets/threeMf-CvH_0IoU.js",
 "./assets/track-D9REZvu-.js",
 "./assets/useQuotePages-jztkBR0v.js",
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
