/* ============================================================================
 * O'ZAIT — Site Data
 * ============================================================================
 * Every `[data-oz="…"]` placeholder in the HTML is resolved from this file
 * by `js/main.js` on page load.
 *
 * HOW TO EDIT
 *   • Change a value here — the corresponding text updates site-wide.
 *   • Values marked `// VERIFY` are plausible placeholders; confirm with
 *     your team, lab, bank, or trade counsel before publishing.
 *   • Keep strings as-is (don't wrap in backticks unless the value contains
 *     a literal quote).
 *
 * BRAND IDENTITY (top section) — used by main.js for logos, mailto, phone,
 * favicon fallback, and future meta injection.
 * ========================================================================== */

(function () {
  "use strict";

  /* --------------------------------------------------------------------------
   * 1. BRAND IDENTITY
   * ------------------------------------------------------------------------ */
  const brand = {
    name: "O'ZAIT",
    legalName: "O'ZAIT Olive Oil LLC",          // VERIFY — actual registered entity
    tagline: "Liquid Gold from the Cradle of the Olive Tree",
    origin: "Salamieh, Hama Governorate, Syria",
    productOf: "Syria",
    website: "https://ozait.com",               // VERIFY — real domain
    email: "export@ozait.com",                  // VERIFY — real mailbox
    phone: "+963 33 000 0000",                  // VERIFY — real number
    phoneHref: "+963330000000",                 // digits only for tel: links
    businessHours: "Sun–Thu, 09:00–17:00 GMT+3",

    logo: {
      horizontal: "assets/logo/O'ZAIT-logo-horizontal.png",
      vertical:   "assets/logo/O'ZAIT-logo-vertical.png",
      symbol:     "assets/logo/O'ZAIT-logo-symbol.png",
      icon:       "assets/logo/OZAIT-logo-icon.ico",
    },

    heroImage: "assets/SalamiehOliveOilBottle.jpeg",

    lotCodePrefix: "OZ",
  };

  /* --------------------------------------------------------------------------
   * 2. SEASON / PRODUCT OVERVIEW
   * ------------------------------------------------------------------------ */
  const season = {
    harvestYear: "2026",                        // VERIFY — current harvest label
    acidityRange: "0.25–0.65%",
    extractionTemp: "≤27 °C",
    maxTreeToMillHours: "12",
    polyphenols: "280–450+ mg/kg",
  };

  /* --------------------------------------------------------------------------
   * 3. HERITAGE / STORY
   * ------------------------------------------------------------------------ */
  const heritage = {
    oldestTreeId: "G014",
    qanatVerification:
      "Qanat irrigation confirmed for groves G005–G018; registered with the Hama water authority.", // VERIFY
  };

  /* --------------------------------------------------------------------------
   * 4. TERROIR
   * ------------------------------------------------------------------------ */
  const terroir = {
    location: "Salamieh, Hama Governorate, Syria",
    coordinates: "35.01° N, 37.05° E",          // VERIFY — grove centroid
    elevation: "450–500 m",
    climate: "Semi-arid steppe margin",
    soil: "Calcareous, limestone-derived, well-drained",
    diurnalSwing: "Hot days, cool nights — aroma and phenolic retention",
    statSourceNote:
      "Source: Syrian Ministry of Agriculture & Agrarian Reform; FAO olive-oil statistics, 2023.", // VERIFY
  };

  /* --------------------------------------------------------------------------
   * 5. CULTIVARS
   * ------------------------------------------------------------------------ */
  const cultivars = {
    souraniYield: "22–26%",
    souraniHarvestWindow: "Late Sep – Nov",
    kaissyYield: "18–22%",
    kaissyHarvestWindow: "Oct – Dec",
    extraCultivarNote:
      "Zaity and Doebli cultivars available on request; yields confirmed from mill records.", // VERIFY
  };

  /* --------------------------------------------------------------------------
   * 6. PROCESS
   * ------------------------------------------------------------------------ */
  const process = {
    groveToMillHours: "6–12",
    malaxationMinutes: "25–35",
    storageTemp: "14–18 °C",
  };

  /* --------------------------------------------------------------------------
   * 7. QUALITY / LABORATORY
   * ------------------------------------------------------------------------ */
  const quality = {
    labAccreditation:
      "IOC-recognised laboratory; ISO/IEC 17025 certificate available on request.", // VERIFY — real lab name + cert no.

    // Core chemistry — typical ranges for O'ZAIT lots
    peroxideValue: "4.5–11.0",
    k232: "1.60–2.10",
    k270: "0.10–0.16",
    deltaK: "≤0.005",
    moisture: "≤0.1",
    waxes: "<100",
    stigmastadienes: "not detected",

    // Fatty acid profile (% of total fatty acids)
    oleic:       "68.0–75.0",
    palmitic:    "12.0–15.0",
    stearic:     "2.0–3.5",
    linoleic:    "7.0–12.0",
    linolenic:   "≤0.8",
    palmitoleic: "0.6–1.4",
  };

  /* --------------------------------------------------------------------------
   * 8. PRODUCT LINE
   * ------------------------------------------------------------------------ */
  const products = {
    reservePolyphenols: "400+",
    reserveAcidity: "≤0.35",
    classicBlendRatio: "70/30",
    flexitankRange: "21,000–24,000 L",
    bulkMOQ: "1,000 L",
    privateLabelMOQ: "3,000 units",
  };

  /* --------------------------------------------------------------------------
   * 9. EXPORT & B2B TERMS
   * ------------------------------------------------------------------------ */
  const exportTerms = {
    sampleKit: "3 × 100 mL",
    sampleDispatchDays: "3",
    sampleLeadTime: "3 d",
    bottlingLeadTime: "10–15 d",
    bulkLoadingLeadTime: "7–10 d",

    fcaLocation: "mill, Salamieh",
    fobPorts: "Latakia / Tartus",
    dapPlace: "named place",

    loadingPorts: "Latakia · Tartus",
    landRoutes: "Jaber/Nassib · Bab al-Hawa · Masnaa", // VERIFY — current corridor status

    retailMOQ: "1 pallet",

    paymentTerms:
      "Confirmed irrevocable L/C at sight · 30% advance T/T + balance against B/L copy", // VERIFY with bank
    quoteValidity: "15–30",

    container20ft: "10",
    container40ft: "23",
    flexitankLiters: "21,000–24,000",
  };

  /* --------------------------------------------------------------------------
   * 10. SCALE / NUMBERS STRIP
   * ------------------------------------------------------------------------ */
  const scale = {
    partnerGroves:   "14",
    harvestsExported: "5",
    countriesServed: "9",
    lotsAnalysed:    "62",
    testimonialNote:
      "Buyer references and verified awards available on request.", // VERIFY — only list what you can prove
  };

  /* --------------------------------------------------------------------------
   * 11. FAQ-SPECIFIC VALUES
   * ------------------------------------------------------------------------ */
  const faq = {
    shelfLifeSealed: "18–24",
    shelfLifeOpened: "60–90",
    organicStatus:
      "Transition to certified organic underway; expected 2027.", // VERIFY
    facilityCrossContact:
      "Shared facility handles only olive products.",             // VERIFY
    counselApproved:
      "Reviewed by trade counsel, 2026.",                         // VERIFY
    lotFailPolicy:
      "Replacement or credit against retained samples; full refund if an accredited lab confirms the lot is out of spec.", // VERIFY
  };

  /* --------------------------------------------------------------------------
   * 12. FOOTER / LEGAL
   * ------------------------------------------------------------------------ */
  const legal = {
    companyLegalName: "O'ZAIT Olive Oil LLC",   // VERIFY — registered entity
    companyAddress: "Al-Maktab Street, Salamieh, Hama Governorate, Syria", // VERIFY
    email: "export@ozait.com",                  // VERIFY
    phone: "+963 33 000 0000",                  // VERIFY
    businessHours: "Sun–Thu, 09:00–17:00 GMT+3",
    legalName: "O'ZAIT Olive Oil LLC",          // VERIFY — for copyright line
    year: new Date().getFullYear().toString(),
  };
    /* --------------------------------------------------------------------------
   * 13. PRIVACY POLICY (privacy.html)
   * ------------------------------------------------------------------------ */
  const privacy = {
    // Hero meta
    privacyLastUpdated: "13 December 2026",                 // VERIFY — date of last review
    privacyFramework: "GDPR / UK GDPR (as applicable)",     // VERIFY — per market you sell into

    // §01 Who we are
    privacyExportOffice: "Beirut, Lebanon",                 // VERIFY — actual export office
    privacyEmail: "privacy@ozait.com",                      // VERIFY — monitored mailbox
    dpoName: "Not appointed",                               // VERIFY — or named DPO
    euRepresentative:
      "Not appointed — Article 27 representative to be named before EU retail launch.", // VERIFY
    privacyPostalAddress:
      "P.O. Box 000, Salamieh, Hama Governorate, Syria",    // VERIFY — real postal address

    // §02 / §05 Processors
    paymentProvider: "Stripe Payments Europe, Ltd.",        // VERIFY
    shopPlatformProvider: "None — static site",             // VERIFY
    emailPlatformProvider: "Mailchimp (Intuit Inc.)",       // VERIFY
    analyticsProvider: "Plausible Analytics (EU-hosted)",   // VERIFY
    hostingProvider: "Netlify, Inc.",                       // VERIFY
    inspectionBody: "SGS",                                  // VERIFY — or Bureau Veritas / Intertek

    // §06 International transfers
    transferMechanismsNote:
      "EU SCCs (2021/914) in place with all EU/UK processors; transfer risk assessments completed 2026. No Syria-related data restrictions identified for our flows.", // VERIFY with counsel

    // §07 Retention periods
    retentionEnquiryYears: "3",
    retentionOrderYears: "10",
    retentionInvoiceYears: "10",
    retentionClaimsMonths: "24",
    retentionNewsletterDays: "30",
    retentionCookieMonths: "6",
    retentionAnalyticsMonths: "14",
    retentionAlignNote:
      "Retention periods aligned with Syrian commercial law (10-year accounting) and EU customs record-keeping requirements.", // VERIFY
  };
    /* --------------------------------------------------------------------------
   * 14. COOKIE POLICY (cookies.html)
   * ------------------------------------------------------------------------ */
  const cookies = {
    cookiesLastUpdated: "13 December 2026",                 // VERIFY — date of last review
    consentBannerProvider: "Custom — first-party banner",   // VERIFY — or Cookiebot / Osano / etc.

    // §03 Inventory — strictly necessary
    cookieConsentName: "oz_consent",
    cookieConsentDuration: "6 months",
    cookieSessionName: "oz_session",
    cookieCsrfName: "oz_csrf",

    // §03 Inventory — analytics
    cookieGaName: "_ga",
    cookieGaProvider: "Google",
    cookieGaDuration: "13 months",
    cookieGidName: "_gid",
    cookieGidProvider: "Google",
    cookieGidDuration: "24 hours",

    // §03 Inventory — preferences
    cookiePrefLangName: "oz_pref_lang",
    cookiePrefLangDuration: "12 months",

    // §03 Inventory — marketing
    cookieMarketingName: "oz_mkt_id",
    cookieMarketingProvider: "Meta",
    cookieMarketingDuration: "90 days",

    cookieInventoryNote:
      "Inventory reviewed 13 December 2026 against live site headers. Re-check after any plugin, CDN, or analytics change.", // VERIFY

    // §04 Consent
    consentStorageMonths: "6",

    // §05 Third parties
    thirdPartyList:
      "Google Analytics · Meta Pixel · Stripe (payment) · embedded media (YouTube)", // VERIFY
    thirdPartyRemoveNote:
      "Remove providers not currently engaged. Each is covered by its own DPA.", // VERIFY

    // §06 Browser help links
    browserLinksNote:
      "Browser help URLs verified 13 December 2026 — re-verify each release.", // VERIFY

    // §07 DNT / GPC
    dntGpcNote:
      "GPC honoured on all US-state visitors; DNT deliberately ignored as no standard exists.", // VERIFY with counsel
  };
    /* --------------------------------------------------------------------------
   * 15. TERMS OF SALE (terms.html)
   * ------------------------------------------------------------------------ */
  const terms = {
    termsLastUpdated: "13 December 2026",                 // VERIFY — date of last review
    termsVersion: "1.0",                                   // VERIFY — bump on every material change
    termsAppliesTo: "B2B (business buyers); B2C where stated", // VERIFY

    sellerJurisdiction: "Syria",                           // VERIFY — jurisdiction for "Business Day"
    accreditedLab:
      "IOC-recognised laboratory; ISO/IEC 17025 certificate available on request.", // VERIFY
    retainedSampleMonths: "24",

    quoteCurrency: "EUR",                                  // VERIFY — EUR / USD / AED
    lateInterestRate: "8%",                                // VERIFY — per annum, counsel-approved

    landRoutesDetail:
      "Jaber/Nassib – Jordan; Bab al-Hawa – Türkiye; Masnaa – Lebanon", // VERIFY
    routeVerificationNote:
      "Route availability confirmed per shipment; carrier service may change without notice.", // VERIFY

    retentionTitleNote:
      "Retention of title clause reviewed by counsel for each destination market before launch.", // VERIFY

    claimWindowDays: "14",
    forceMajeureTerminationDays: "60",

    liabilityCapNote:
      "Liability capped at order value; higher cap considered for private-label accounts.", // VERIFY with insurer

    governingLawJurisdiction: "England & Wales",           // VERIFY — neutral venue common for export
    arbitrationRules: "ICC",                               // VERIFY — ICC / LCIA / other
    arbitrationSeat: "London, United Kingdom",             // VERIFY
    arbitrationLanguage: "English",                        // VERIFY
    arbitratorCount: "one",                                // VERIFY — one / three
    arbitrationNote:
      "Seat and rules chosen for enforceability across target markets; confirm with counsel.", // VERIFY
  };
    /* --------------------------------------------------------------------------
   * 16. SHIPPING & DELIVERY (shipping.html)
   * ------------------------------------------------------------------------ */
  const shipping = {
    shippingLastUpdated: "13 December 2026",               // VERIFY — date of last review

    retailCarriers: "DHL Express · local courier (Syria)", // VERIFY — actual carriers
    retailDestinations:
      "Syria (domestic) · Lebanon · Jordan · UAE · Qatar · Kuwait · Saudi Arabia · Türkiye", // VERIFY
    exportDestinations:
      "EU (Germany, France, Italy, Spain, Netherlands) · UK · US · Canada · GCC · Japan",   // VERIFY

    freeShippingAmount: "€75",                             // VERIFY — threshold currency + amount
    freeShippingZone: "EU retail",                          // VERIFY
    retailDispatchDays: "2",
    retailDomesticWindow: "3–5",
    retailRegionalWindow: "5–12",

    airFreightAirports: "Damascus (DAM) · Beirut (BEY)",    // VERIFY

    documentationLeadDays: "5–7",
    oceanTransitDays: "18–35",                              // VERIFY — varies by destination

    redeliveryCost: "€12",                                  // VERIFY — per-parcel re-ship fee

    ordersEmail: "orders@ozait.com",                        // VERIFY — monitored mailbox
    logisticsEmail: "logistics@ozait.com",                  // VERIFY — monitored mailbox

    breakageClaimHours: "48",
    breakageResolutionDays: "5",
  };
    /* --------------------------------------------------------------------------
   * 17. RETURNS, REFUNDS & CLAIMS (returns.html)
   * ------------------------------------------------------------------------ */
  const returns = {
    returnsLastUpdated: "13 December 2026",                // VERIFY — date of last review

    // §02 Consumer withdrawal
    consumerWithdrawalDays: "14",                          // VERIFY — per market; EU minimum is 14

    // §03 Damaged on arrival
    damageConfirmDays: "2",                                // internal SLA

    // §04 B2B quality claim timeline
    claimAssessmentDays: "10",
    independentAnalysisDays: "15–20",
    claimRemedyDays: "10",

    // §06 Acknowledgment
    claimAcknowledgeDays: "2",

    // §07 Refunds
    refundProcessDays: "10",

    // Contact
    claimsEmail: "claims@ozait.com",                       // VERIFY — monitored mailbox
  };
    /* --------------------------------------------------------------------------
   * 18. QUALITY & LAB PAGE (quality.html)
   * ------------------------------------------------------------------------ */
  const qualityPage = {
    qualityPageLastUpdated: "13 December 2026",            // VERIFY — date of last review

    // Laboratory partner (§lab)
    labPartnerName: "Bureau Veritas",                      // VERIFY — actual lab
    labPartnerAddress: "Beirut, Lebanon",                  // VERIFY
    labAccreditationNumber: "ISO/IEC 17025 — cert. no. TBD", // VERIFY
    labTurnaroundDays: "5–10",
    labVerificationNote:
      "Lab accreditation confirmed against issuing body's public register, December 2026.", // VERIFY

    // Panel (§metrics → sensory tab, §panel)
    panelLeaderName: "Dr. A. Haddad",                      // VERIFY — real panel leader
    panelLeaderBio: "IOC-certified panel leader; 12 years leading trained sensory panels for Levantine olive oil.", // VERIFY
    panelMethodologyRef:
      "Panel follows IOC COI/T.20/Doc. No. 15 sensory analysis method, calibrated annually against IOC reference standards.", // VERIFY

    // Retained samples (§commitment, §storage, §faq)
    retainedSampleMonths: "24",                            // matches terms.retainedSampleMonths

    // Downloads (placeholders — add real PDF paths when ready)
    coaSamplePdfUrl: "",                                   // e.g. "assets/docs/sample-coa.pdf"
    specSheetPdfUrl: "",                                   // e.g. "assets/docs/spec-sheet.pdf"
    panelSummaryPdfUrl: "",                                // e.g. "assets/docs/panel-summary.pdf"
  };
    /* --------------------------------------------------------------------------
   * 19. EXPORT & B2B PAGE (export.html)
   * ------------------------------------------------------------------------ */
  const exportPage = {
    exportLastUpdated: "13 December 2026",               // VERIFY — date of last review

    exportEnquiryResponseDays: "2",                       // internal SLA

    privateLabelLeadTime: "15–20 d",
    privateLabelFormats:
      "250 / 500 / 750 mL · 500 mL / 1 L glass · 3 L / 5 L tin", // VERIFY
  };

  /* ==========================================================================
   * FLATTENED EXPORT
   * --------------------------------------------------------------------------
   * main.js reads this single flat object and replaces every
   * `[data-oz="key"]` element's text (or matching attribute) with the value.
   *
   * Later keys intentionally override earlier ones only when the HTML value
   * is identical — e.g. `email` appears in brand.email and legal.email; both
   * resolve to the same string, so the flattening is safe.
   * ======================================================================== */
  const OZ_DATA = Object.assign(
    {},
    {
      // Brand shortcuts (also individually available)
      brandName: brand.name,
      brandLegalName: brand.legalName,
      brandTagline: brand.tagline,
      brandOrigin: brand.origin,
      brandWebsite: brand.website,
      logoHorizontal: brand.logo.horizontal,
      logoVertical: brand.logo.vertical,
      logoSymbol: brand.logo.symbol,
      logoIcon: brand.logo.icon,
      heroImage: brand.heroImage,
      lotCodePrefix: brand.lotCodePrefix,
    },
    season,
    heritage,
    terroir,
    cultivars,
    process,
    quality,
    products,
    exportTerms,
    scale,
    faq,
    legal,
    privacy,
    cookies,
    terms,
    shipping,
    returns,
    qualityPage,
    exportPage
  );

  /* --------------------------------------------------------------------------
   * PUBLIC EXPOSURE
   * -------------------------------------------------------------------------- */
  // Global for classic <script> usage in main.js and any inline debug.
  window.OZ_DATA = OZ_DATA;
  // Also expose the grouped namespaces for future templating use.
  window.OZ = { brand, season, heritage, terroir, cultivars, process, quality, products, exportTerms, scale, faq, legal, privacy, cookies, terms, shipping, returns, qualityPage, exportPage };

  // CommonJS / ESM-style export (harmless in a plain-browser build, useful
  // if you later bundle with Rollup/esbuild or drop the file into a build
  // pipeline).
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { OZ_DATA, brand, season, heritage, terroir, cultivars, process, quality, products, exportTerms, scale, faq, legal, privacy, cookies, terms, shipping, returns, qualityPage, exportPage };
  }
})();