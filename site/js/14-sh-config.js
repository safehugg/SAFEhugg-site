window.SAFEHUGG={
  links:{
    login:"https://www.safehugg.com/login",
    signup:"https://www.safehugg.com/signup",        /* where Join now finishes: mobile number, one-time code, then payment inside SAFEhugg */
    contact:"https://www.safehugg.com/safehugg-form", /* SAFEhugg's own contact form */
    shopCart:"https://marketplace.safetyandsecuritysupermart.com/cart", /* Supermart (Shopify) cart */
    appStore:"https://apps.apple.com/in/app/safehugg/id6759386049",
    googlePlay:"https://play.google.com/store/apps/details?id=com.safehugg.app",
    shop:"https://marketplace.safetyandsecuritysupermart.com/",
    instagram:"https://www.instagram.com/safehugg_",
    youtube:"https://www.youtube.com/@SAFE_hugg",
    linkedin:"https://www.linkedin.com/company/safehugg",
    facebook:"https://www.facebook.com/SAFEhugg",
    tiktok:"",
    tutorials:"https://youtube.com/playlist?list=PLRFk6qVfW4vc&si=IqeFOhxPpHd2o7y3"
  },
  planPrice:"$39.95 / month",   /* Individual / Family Plan price shown in the Join flow */
  checkoutUrl:"https://www.safehugg.com/signup", /* page the Join flow hands off to */
  demoEndpoint:"",     /* CRM or form endpoint for Request-a-demo (POST, JSON). Empty: the button opens links.contact */
  siteUrl:"https://www.safehugg.com", /* the address the Share button sends */
  teamPrice:0,          /* price per membership per month for teams. 0: the demo page says pricing is confirmed on the call */
  assistantEndpoint:"", /* optional: a live AI model for Ask Hugg (POST {question,page}, returns {answer}). Empty: Hugg answers from its built-in list */
  joinEndpoint:"",     /* optional: receives the chosen plan when someone continues to sign-up (POST, JSON) */
  hubspot:{            /* Schedule a Hugg form in HubSpot. Empty formId: the button uses demoEndpoint or opens links.contact */
    portalId:"243849926",
    formId:"416d1a16-b378-46f0-a34a-0ee40e8cfc33",
    region:"na2",
    embed:true,         /* render HubSpot's own form inside the page (its spam filter trusts these). false: use the site's built-in fields */
    tracking:true       /* loads HubSpot's tracking script for lead-source data */
  },
  api:{
    base:"https://api.thesafehugg.com", /* member API. Empty: sign-up and login hand off to links.signup / links.login */
    planInterval:"month"                /* which price of the public plan to sell on the web */
  }
};
