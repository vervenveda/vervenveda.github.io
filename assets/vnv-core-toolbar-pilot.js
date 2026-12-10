/* VNV-CORE02B: opt-in narrow-screen coordination; no storage, no new tools. */
(()=>{"use strict";
 if(window.VNVCoreToolbarPilot)return;
 const narrow=()=>window.matchMedia("(max-width:519px)").matches;
 const enabled=()=>document.body?.dataset.vnvCoreToolbarPilot==="v1";
 const left=()=>document.getElementById("vnvClassToolsToggle");
 const right=()=>document.getElementById("vnvEcosystemDockToggle");
 const open=el=>el?.getAttribute("aria-expanded")==="true";
 document.addEventListener("click",event=>{
  if(!enabled()||!narrow())return;
  const target=event.target.closest?.("#vnvClassToolsToggle,#vnvEcosystemDockToggle");
  if(target===left()&&target&&!open(target)&&open(right()))right().click();
  else if(target===right()&&target&&!open(target)&&open(left()))left().click();
 },true);
 window.addEventListener("resize",()=>{
  if(enabled()&&narrow()&&open(left())&&open(right()))right().click();
 },{passive:true});
 window.VNVCoreToolbarPilot=Object.freeze({version:"1.0.0"});
})();
