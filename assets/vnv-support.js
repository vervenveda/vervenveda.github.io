(() => {
  "use strict";

  const PERSONAL_GIFT_URL = "https://cash.app/$jenniferkaypearl";
  const ECOSYSTEM_MENU_URL = "https://vervenveda.com/assets/vnv-ecosystem-menu.js";
  const SUPPORT_ID = "vnv-global-support";

  if(
    !document.getElementById("vnvHeaderAutoPopulate") &&
    !document.querySelector(".vnv-header-menu-button, [data-vnv-language-slot]") &&
    !document.querySelector('script[src*="vnv-header-autopopulate.js"]') &&
    !document.getElementById("vnvEcosystemMenuButton") &&
    !document.getElementById("menuOverlay") &&
    !document.querySelector('script[data-vnv-ecosystem-menu],script[src*="vnv-ecosystem-menu.js"]')
  ){
    try{
      const menuScript=document.createElement("script");
      menuScript.src=ECOSYSTEM_MENU_URL;
      menuScript.defer=true;
      menuScript.dataset.vnvEcosystemMenu="1";
      (document.head||document.documentElement).appendChild(menuScript);
    }catch{}
  }

  if (document.getElementById(SUPPORT_ID) || document.getElementById("support")?.querySelector('a[href*="cash.app/$jenniferkaypearl"]') || document.documentElement.hasAttribute("data-vnv-support-off")) return;

  const path = location.pathname.toLowerCase();
  const title = (document.title || "").toLowerCase();

  /* Educational teaching surfaces stay free of fundraising prompts.
     The ecosystem menu is loaded above before this guard returns. */
  const instructionalPath =
    /(^|\/)(lesson|lessons|quiz|quizzes|exam|exams|assessment|assessments|course|courses|workshop|workshops|unit|units|week|weeks)(\/|$)/.test(path) ||
    /(^|[_-])(lesson|quiz|exam|assessment|course|workshop|unit|week)([_-]|\.|$)/.test(path);
  const instructionalTitle =
    /\b(lesson|quiz|exam|assessment|workshop|course)\b/.test(title) ||
    /\b(unit|week)\s*(?:\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|twenty-one|twenty-two|twenty-three|twenty-four|twenty-five|twenty-six|twenty-seven|twenty-eight|twenty-nine|thirty|thirty-one|thirty-two)\b/.test(title);
  const instructionalSurface = instructionalPath || instructionalTitle;

  /* A quiet footer reminder is permitted on public instructional pages; never add a fundraising interruption. */

  /* Child-facing public rooms keep the resource free and move any contribution
     invitation explicitly to parents, caregivers, and other grown-ups. */
  const childFacing =
    /(^|\/)(?:khaemenes_(?:preschool|kindergarden)\.github\.io|[^/]*(?:kids?|children|youth|young[-_ ]?readers)[^/]*)(\/|$)/i.test(path) ||
    /\b(preschool|crech[eè]|kinder garden|kindergarten|kids?|children|childrens|youth|young readers?|young newsroom)\b/i.test(title);

  const style = document.createElement("style");
  style.id = "vnv-global-support-style";
  style.textContent = `
    /* Explicit component colors protect the disclosure from inherited page themes. */
    html:root:root body section#${SUPPORT_ID}{box-sizing:border-box!important;width:min(calc(100% - 24px),1100px);margin:24px auto;padding:24px 18px;border:1px solid #cdbf9f!important;border-radius:7px!important;background:#f4f0e7!important;background-image:none!important;color:#202724!important;-webkit-text-fill-color:#202724!important;text-align:center!important;font:400 16px/1.65 Nunito,"Brandon Grotesque",Arial,sans-serif!important}
    html:root:root body section#${SUPPORT_ID} :is(p,small,h2){color:#202724!important;-webkit-text-fill-color:#202724!important;opacity:1!important;background:transparent!important;text-shadow:none!important;text-align:center!important}
    html:root:root body section#${SUPPORT_ID} :is(p,small){display:block!important;max-width:800px;margin:9px auto;font:400 16px/1.65 Nunito,"Brandon Grotesque",Arial,sans-serif!important}
    html:root:root body section#${SUPPORT_ID} .vnv-support-kicker{font:400 16px/1.4 Cinzel,Georgia,serif!important;margin:0 auto 8px}
    html:root:root body section#${SUPPORT_ID} h2{font:400 24px/1.25 Cinzel,Georgia,serif!important;margin:8px auto 12px}
    html:root:root body section#${SUPPORT_ID} a.vnv-support-button{display:inline-flex!important;align-items:center;justify-content:center;box-sizing:border-box;min-height:44px!important;margin:10px auto;padding:8px 20px!important;border:1px solid #243038!important;border-radius:7px!important;background:#243038!important;background-image:none!important;color:#fff8e9!important;-webkit-text-fill-color:#fff8e9!important;text-decoration:none!important;font:400 16px/1.4 Nunito,Arial,sans-serif!important;opacity:1!important}
    html:root:root body section#${SUPPORT_ID} a.vnv-support-button:hover{background:#35434a!important;color:#fff8e9!important;-webkit-text-fill-color:#fff8e9!important}
    html:root:root body section#${SUPPORT_ID} a.vnv-support-button:focus-visible{outline:3px solid #76592e!important;outline-offset:4px}
    @media print{html:root:root body section#${SUPPORT_ID}{display:none!important}}
    @media(max-width:600px){html:root:root body section#${SUPPORT_ID}{padding:20px 14px}}
  `;
  document.head.appendChild(style);

  const section = document.createElement("section");
  section.id = SUPPORT_ID;
  section.setAttribute("aria-labelledby", "vnvGlobalSupportTitle");
  section.innerHTML = childFacing ? `
    <p class="vnv-support-kicker">For Parents, Caregivers &amp; Grown-Ups</p>
    <h2 id="vnvGlobalSupportTitle">Free Learning for Every Child</h2>
    <p>All lessons, stories, and learning resources remain free. Adults can learn about ways to show their appreciation through the main Verve N Veda gateway.</p>
    <a class="vnv-support-button" href="https://vervenveda.com/#support" target="_blank" rel="noopener noreferrer">Grown-Ups · View Support Options</a>
    <small>No child needs to pay, contribute, or ask anyone to give. Personal gifts on the gateway are for Jennifer Pearl and her family, not school fees or tax-deductible donations.</small>
    <p class="vnv-support-gratitude">With gratitude, Verve N Veda</p>
  ` : `
    <p class="vnv-support-kicker">Verve N Veda · A Personal Thank You</p>
    <h2 id="vnvGlobalSupportTitle">Support the Creator</h2>
    <p>Our educational, artistic, and community resources remain free to everyone. Sharing these resources and encouraging independent creation also make a difference.</p>
    <p>If you wish to help Jennifer Pearl and her family personally, an optional Cash App gift is available below.</p>
    <p><strong>Official Cash App: $jenniferkaypearl</strong></p>
    <p>My only authorized Cash App is $jenniferkaypearl. I have no other Cash App accounts or donation links. Any other name or payment link claiming to represent me should be considered fraudulent. Please verify the recipient before sending money.</p>
    <a class="vnv-support-button" href="${PERSONAL_GIFT_URL}" target="_blank" rel="noopener noreferrer" aria-label="Open Jennifer Pearl personal Cash App account">Open Cash App</a>
    <p>I will never charge an access fee for our online resources unless a particular paid offering is clearly specified in advance. Personal gifts are voluntary and are never required for access.</p>
    <small>Personal gifts are for Jennifer Pearl and her family. They are separate from Bazaar Art LLC business payments, political campaign contributions, and tax-deductible charitable donations. No payment is required to use these resources. The former Stripe business support option is currently unavailable.</small>
    <p class="vnv-support-gratitude">With gratitude, Verve N Veda</p>
  `;

  const footer = [...document.querySelectorAll("footer")].filter(el=>!el.closest("blockquote,article,dialog,template")).at(-1);
  if (footer?.parentNode) footer.parentNode.insertBefore(section, footer);
  else document.body.appendChild(section);

})();
