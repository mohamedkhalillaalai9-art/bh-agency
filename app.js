/**
 * BH Agency — Landing Page Interactive Controller
 * Pure Vanilla JavaScript (zero dependencies)
 */

(function () {
  "use strict";

  /**
   * Official WhatsApp business number in international format
   * without '+' or spaces (Tunisia: +216 99 758 980 -> "21699758980")
   */
  const CONFIG = {
    whatsappNumber: "21699758980",
    defaultLang: "fr",
  };

  /**
   * Bilingual translation strings (French default + English toggle)
   */
  const TRANSLATIONS = {
    fr: {
      page_title: "BH Agency — Décrochez votre contrat Ausbildung en Allemagne (B1/B2)",
      skip_link: "Aller au contenu principal",
      brand_tag: "Ausbildung Management",
      nav_how: "Comment ça marche",
      nav_sectors: "Secteurs",
      nav_package: "Le Pack",
      nav_proofs: "Preuves",
      nav_eligibility: "Éligibilité",
      nav_payment: "Paiement",
      nav_faq: "FAQ",
      nav_cta: "Démarrer",

      hero_badge: "Pour candidats certifiés B1 / B2 en Allemand • Tunisie & Afrique du Nord",
      hero_title: "Décrochez votre contrat Ausbildung en Allemagne sans stress",
      hero_subtitle_html:
        "Vous avez déjà votre niveau B1 ou B2 ? Ne perdez plus des mois à postuler sans réponse. BH Agency prépare votre dossier aux standards allemands (Lebenslauf ATS + Motivationsschreiben), envoie <strong>1 000+ Bewerbungen ciblées</strong> à des employeurs vérifiés et vous remet un rapport PDF complet avec chaque preuve d'envoi.",
      hero_cta: "Contactez-nous sur WhatsApp",
      hero_secondary_cta: "Découvrir le processus",

      metric_1: "Bewerbungen envoyées en Allemagne",
      metric_2: "Rapport PDF transparent",
      metric_3: "Certificat d'allemand requis",

      mockup_verified: "Vérifié ✓",
      mockup_sent_label: "Candidatures envoyées",
      mockup_ats_label: "Format dossier",
      mockup_col_company: "Entreprise",
      mockup_col_sector: "Secteur",
      mockup_col_status: "Statut",
      mockup_sent: "Envoyé ✓",
      mockup_footer: "Horodatage, adresse email RH & preuve d'envoi inclus dans votre PDF",

      trust_1_title: "Zéro CV amateur",
      trust_1_desc: "Format allemand conforme aux logiciels ATS utilisés par les RH en Allemagne.",
      trust_2_title: "Envoi massif : 1 000+ Bewerbungen",
      trust_2_desc: "Plus de 1 000 candidatures ciblées envoyées aux employeurs qui recrutent dans votre secteur.",
      trust_3_title: "Preuve 100% vérifiable",
      trust_3_desc: "Chaque candidature figure dans votre rapport PDF avec date, heure et email.",

      how_eyebrow: "Processus simple & structuré",
      how_title: "Comment ça marche en 4 étapes",
      how_subtitle:
        "De l'envoi de vos documents sur WhatsApp jusqu'à vos premiers entretiens avec des employeurs allemands.",
      step_1_title: "Envoyez vos documents",
      step_1_desc:
        "Transmettez votre certificat B1/B2, vos diplômes traduits et vos informations de base directement via WhatsApp.",
      step_2_title: "Création du dossier allemand",
      step_2_desc:
        "Nos experts rédigent votre Lebenslauf optimisé ATS et votre Motivationsschreiben sur mesure selon votre filière.",
      step_3_title: "Envoi de 1 000+ Bewerbungen",
      step_3_desc:
        "Nous envoyons votre dossier par email professionnel aux responsables RH de plus de 1 000 entreprises et établissements allemands vérifiés.",
      step_4_title: "Rapport PDF & Entretiens",
      step_4_desc:
        "Vous recevez votre rapport PDF complet avec toutes les preuves d'envoi et les réponses arrivent directement sur votre boîte email.",

      sectors_eyebrow: "Filières à forte demande",
      sectors_title: "Les secteurs Ausbildung couverts",
      sectors_subtitle:
        "Nous ciblons uniquement les métiers en pénurie de main-d'œuvre en Allemagne pour maximiser vos chances d'entretien.",
      sector_demand_high: "Très forte demande",
      sector_demand_fast: "Réponses rapides",
      sector_demand_stable: "Contrats stables",
      sector_demand_b2: "Idéal B2",
      sector_1_title: "Santé & Soins (Pflege)",
      sector_1_desc:
        "Hôpitaux, cliniques et centres de soins à travers toute l'Allemagne. Contrats rémunérés dès le 1er mois.",
      sector_2_title: "Hôtellerie & Gastronomie",
      sector_2_desc:
        "Hôtels 4★/5★, restauration et cuisine (Koch, Hotelfachmann/frau, Restaurantfach). Souvent avec aide au logement.",
      sector_3_title: "Mécanique & Technique",
      sector_3_desc:
        "Mécatronique automobile, maintenance industrielle, électronique et génie climatique (SHK) dans des ateliers certifiés.",
      sector_4_title: "IT & Informatique",
      sector_4_desc:
        "Développement logiciel (Anwendungsentwicklung) et administration systèmes & réseaux (Systemintegration).",
      sector_cta: "Postuler dans ce secteur →",

      pkg_eyebrow: "Tout-en-un • Clé en main",
      pkg_title: "Ce qui est inclus dans votre accompagnement",
      pkg_subtitle:
        "Une prestation complète conçue pour éliminer les erreurs de format, gagner des semaines de recherche et vous donner une visibilité totale sur chaque envoi.",
      pkg_guarantee_title: "Transparence totale : Zéro promesse floue",
      pkg_guarantee_desc:
        "Vous gardez le contrôle de votre boîte email et recevez le rapport PDF détaillé prouvant chacun des 1 000+ envois effectués en votre nom.",
      deliv_1_title: "CV Allemand optimisé ATS (Lebenslauf)",
      deliv_1_desc:
        "Mise en page sobre et structurée aux normes allemandes (DIN), mots-clés métiers et présentation claire de votre parcours et niveau B1/B2.",
      deliv_2_title: "Lettre de motivation (Motivationsschreiben)",
      deliv_2_desc:
        "Rédigée en allemand professionnel et adaptée précisément à votre spécialité (Pflege, Hôtellerie, Mécanique ou IT) pour convaincre les recruteurs.",
      deliv_3_title: "Envoi ciblé de 1 000+ Bewerbungen",
      deliv_3_desc:
        "Campagne d'envoi direct auprès de plus de 1 000 employeurs allemands vérifiés qui recrutent des apprentis (Azubis), avec objet et email professionnels.",
      deliv_4_title: "Rapport de soumission PDF transparent",
      deliv_4_desc:
        "Document récapitulatif complet listant chaque entreprise contactée, l'adresse email destinataire et l'horodatage exact de chaque envoi.",

      proofs_eyebrow: "Preuves & Résultats Concrets",
      proofs_title: "Flux d'emails en direct, retours Vertrag & Motivationsschreiben",
      proofs_subtitle:
        "Découvrez comment nos envois de 1 000+ Bewerbungen génèrent des réponses officielles d'employeurs allemands, des offres de contrat (Vertrag) et visualisez un exemple réel de Motivationsschreiben.",
      flow_live_label:
        "Flux d'activité • Envois 1 000+ Bewerbungen & retours employeurs (Survolez pour mettre en pause)",
      flow_sent: "Bewerbung gesendet ✓",
      flow_vertrag: "Vertrag Angebot ★",
      flow_interview: "Entretien fixé ✓",
      tab_vertrag: "Emails \"Vertrag\" reçus",
      tab_cv: "Exemple Lebenslauf ATS",
      tab_motivation: "Exemple Motivationsschreiben",
      tab_report: "Rapport PDF (1 000+ envois)",
      privacy_mask_note:
        "🔒 Dans les emails \"Vertrag\" ci-dessous, seules les adresses email des employeurs sont floutées en gris pour préserver leur confidentialité.",
      email_badge_vertrag: "Ausbildungsvertrag ✓",
      cv_badge: "Format ATS Allemand ✓",
      motivation_badge: "Norme Allemande DIN 5008",
      report_box_title: "Extrait du Rapport PDF • Campagne 1 000+ Bewerbungen",
      report_box_sub: "Chaque candidat reçoit ce fichier complet avec les 1 000+ lignes horodatées.",
      proofs_disclaimer:
        "* Exemples illustratifs basés sur nos formats réels d'emails, de Motivationsschreiben et de rapports PDF (données anonymisées).",

      pay_eyebrow: "Paiement simple & sécurisé (Tunisie)",
      pay_title: "Méthodes de paiement acceptées",
      pay_subtitle:
        "Réglez facilement via La Poste Tunisienne (D17, Mandat Minute ou versement RIP) puis envoyez la capture du reçu sur WhatsApp pour lancer votre dossier immédiatement.",
      pay_instant: "Instantané",
      pay_d17_title: "Application D17",
      pay_d17_desc: "Envoyez directement via l'application D17 sur notre numéro officiel :",
      pay_num_label: "Numéro D17",
      pay_post: "Bureau de Poste",
      pay_mandat_title: "Mandat Minute",
      pay_mandat_desc: "Disponible dans tous les bureaux de poste en Tunisie sur le numéro :",
      pay_mandat_label: "Numéro bénéficiaire",
      pay_transfer: "Virement / Versement",
      pay_rip_title: "RIP Poste Tunisienne",
      pay_rip_desc: "Pour tout versement ou virement postal direct sur notre compte :",
      pay_after_note:
        "📸 Après le paiement, envoyez votre reçu (capture D17 ou photo du ticket) sur WhatsApp : nous démarrons la création de votre CV ATS et Motivationsschreiben le jour même.",
      pay_send_receipt: "Envoyer le reçu sur WhatsApp",
      btn_copy: "Copier",
      btn_copied: "Copié ✓",

      elig_pill: "Condition essentielle",
      elig_title: "Êtes-vous éligible ? Niveau B1 ou B2 obligatoire",
      elig_desc:
        "Pour que les employeurs allemands prennent votre candidature au sérieux et pour obtenir votre visa par la suite, la maîtrise de l'allemand est indispensable.",
      elig_item_1_html: "<strong>Niveau B1 ou B2 en Allemand</strong> (Certificat Goethe, telc, ÖSD ou équivalent)",
      elig_item_2_html: "<strong>Diplômes / Relevés de notes</strong> disponibles (ou prêts à être envoyés)",
      elig_item_3_html: "<strong>Passeport valide</strong> et disponibilité pour passer des entretiens vidéo",
      elig_item_4: "Service non adapté aux niveaux A1 / A2 sans certificat B1 minimum.",

      widget_title: "Vérifiez & lancez votre dossier sur WhatsApp",
      widget_sub: "Sélectionnez votre profil pour générer automatiquement votre message WhatsApp :",
      widget_label_level: "Votre niveau d'allemand",
      widget_label_sector: "Secteur souhaité",
      widget_label_country: "Pays actuel",
      opt_b1: "Certificat B1 obtenu",
      opt_b2: "Certificat B2 obtenu",
      opt_b1_soon: "Examen B1 passé / en attente",
      opt_below: "Niveau inférieur à B1 (A1 / A2)",
      opt_sec_pflege: "Santé & Soins (Pflege)",
      opt_sec_hotel: "Hôtellerie / Gastronomie / Koch",
      opt_sec_mech: "Mécanique & Technique",
      opt_sec_it: "IT & Informatique",
      widget_notice_below:
        "⚠️ Les employeurs allemands exigent un niveau B1 minimum. Revenez vers nous dès que vous obtenez votre B1 !",

      faq_eyebrow: "Questions fréquentes",
      faq_title: "Tout ce que vous devez savoir",
      faq_q1: "Ai-je obligatoirement besoin d'un certificat B1 ou B2 ?",
      faq_a1:
        "Oui. La quasi-totalité des employeurs allemands et des consulats exigent au minimum un niveau B1 (et B2 pour certains postes en Pflege ou IT). Si vous avez déjà votre certificat B1 ou B2, votre profil est prêt pour nos envois.",
      faq_q2: "Combien de temps prend la préparation et l'envoi ?",
      faq_a2:
        "Une fois vos documents reçus sur WhatsApp, nous préparons votre Lebenslauf ATS et votre Motivationsschreiben sous 48 à 72 heures ouvrées, puis lançons la campagne ciblée de 1 000+ Bewerbungen vers des entreprises allemandes vérifiées.",
      faq_q3: "Comment puis-je suivre et vérifier mes candidatures ?",
      faq_a3:
        "Vous recevez un rapport PDF transparent contenant la liste complète des entreprises contactées, leurs adresses email officielles et la date/heure exacte de chaque soumission. De plus, les réponses des RH arrivent directement sur votre email.",
      faq_q4: "Quels documents dois-je fournir pour démarrer ?",
      faq_a4:
        "Votre certificat de langue allemande (B1 ou B2), vos diplômes / relevés de notes (idéalement traduits en allemand), votre passeport et un résumé de vos expériences ou stages.",
      faq_q5: "Garantissez-vous un contrat ou un visa ?",
      faq_a5:
        "Aucune agence sérieuse ne vend de contrat ni de visa : la décision finale revient toujours à l'employeur lors de l'entretien. En revanche, nous maximisons vos chances grâce à un dossier irréprochable aux normes allemandes et un volume massif de 1 000+ Bewerbungen vers des recruteurs actifs.",

      final_title: "Prêt(e) à envoyer 1 000+ Bewerbungen aux employeurs allemands ?",
      final_subtitle:
        "Écrivez-nous dès maintenant sur WhatsApp avec votre niveau (B1/B2) et votre secteur pour démarrer votre dossier cette semaine.",
      footer_desc:
        "Accompagnement complet à la candidature Ausbildung en Allemagne pour les candidats certifiés B1/B2 en Tunisie et en Afrique du Nord.",
      footer_rights: "Tous droits réservés.",
      footer_disclaimer: "Service de préparation de dossier et d'envoi ciblé de candidatures.",
      floating_wa: "Discuter sur WhatsApp",
    },

    en: {
      page_title: "BH Agency — Land Your Ausbildung Contract in Germany (B1/B2)",
      skip_link: "Skip to main content",
      brand_tag: "Ausbildung Management",
      nav_how: "How It Works",
      nav_sectors: "Sectors",
      nav_package: "What's Included",
      nav_proofs: "Proofs",
      nav_eligibility: "Eligibility",
      nav_payment: "Payment",
      nav_faq: "FAQ",
      nav_cta: "Get Started",

      hero_badge: "For Certified B1 / B2 German Candidates • Tunisia & North Africa",
      hero_title: "Land your German Ausbildung contract without the stress",
      hero_subtitle_html:
        "Already hold a B1 or B2 German certificate? Stop wasting months applying without replies. BH Agency builds your German-standard file (ATS Lebenslauf + Motivationsschreiben), sends <strong>1,000+ targeted Bewerbungen</strong> to verified employers, and delivers a transparent PDF proof report.",
      hero_cta: "Contact us on WhatsApp",
      hero_secondary_cta: "See how it works",

      metric_1: "Bewerbungen sent in Germany",
      metric_2: "Transparent PDF proof",
      metric_3: "German certificate required",

      mockup_verified: "Verified ✓",
      mockup_sent_label: "Applications sent",
      mockup_ats_label: "File standard",
      mockup_col_company: "Company",
      mockup_col_sector: "Sector",
      mockup_col_status: "Status",
      mockup_sent: "Sent ✓",
      mockup_footer: "Timestamps, HR emails & delivery proof included in your PDF report",

      trust_1_title: "No generic CVs",
      trust_1_desc: "German-standard formatting built to pass HR ATS screening software.",
      trust_2_title: "Massive 1,000+ Bewerbungen",
      trust_2_desc: "Direct submissions to 1,000+ verified German employers actively hiring trainees.",
      trust_3_title: "100% verifiable proof",
      trust_3_desc: "Every application is logged in your PDF report with company, email & timestamp.",

      how_eyebrow: "Simple & structured workflow",
      how_title: "How It Works in 4 Simple Steps",
      how_subtitle:
        "From sending your documents on WhatsApp to receiving interview invitations in your inbox.",
      step_1_title: "Send your documents",
      step_1_desc:
        "Share your B1/B2 certificate, translated diplomas, and basic profile details directly via WhatsApp.",
      step_2_title: "German file preparation",
      step_2_desc:
        "We craft your ATS-optimized German Lebenslauf and tailored Motivationsschreiben for your target trade.",
      step_3_title: "Outreach of 1,000+ Bewerbungen",
      step_3_desc:
        "We submit your complete application directly to HR teams at over 1,000 verified German companies.",
      step_4_title: "PDF Report & Interviews",
      step_4_desc:
        "You receive your full PDF submission proof report and interview invitations arrive straight to your email.",

      sectors_eyebrow: "High-demand trades",
      sectors_title: "Target Ausbildung Sectors",
      sectors_subtitle:
        "We focus on shortage occupations across Germany where qualified B1/B2 candidates are actively recruited.",
      sector_demand_high: "Very high demand",
      sector_demand_fast: "Fast replies",
      sector_demand_stable: "Stable contracts",
      sector_demand_b2: "Best with B2",
      sector_1_title: "Healthcare & Nursing (Pflege)",
      sector_1_desc:
        "Hospitals, clinics, and care centers across Germany. Paid training contracts from month one.",
      sector_2_title: "Hospitality & Gastronomy",
      sector_2_desc:
        "4★/5★ hotels, restaurants, and culinary trades (Koch, Hotelfach, Restaurantfach), often with housing support.",
      sector_3_title: "Mechanics & Technical",
      sector_3_desc:
        "Automotive mechatronics, industrial maintenance, electronics, and HVAC (SHK) at certified workshops.",
      sector_4_title: "IT & Computer Science",
      sector_4_desc:
        "Software development (Anwendungsentwicklung) and systems & network integration (Systemintegration).",
      sector_cta: "Apply in this sector →",

      pkg_eyebrow: "All-in-one • Done for you",
      pkg_title: "What's Included in Your Package",
      pkg_subtitle:
        "A complete application management service built to eliminate formatting mistakes, save weeks of manual work, and give you full proof of every outreach.",
      pkg_guarantee_title: "Full Transparency: Zero empty promises",
      pkg_guarantee_desc:
        "You keep full access to your email inbox and receive a detailed PDF report proving all 1,000+ applications sent on your behalf.",
      deliv_1_title: "ATS-Optimized German CV (Lebenslauf)",
      deliv_1_desc:
        "Clean DIN-compliant German layout with industry keywords highlighting your education and B1/B2 language proficiency.",
      deliv_2_title: "Tailored Cover Letter (Motivationsschreiben)",
      deliv_2_desc:
        "Written in professional German and customized to your exact sector (Pflege, Hospitality, Mechanics, or IT).",
      deliv_3_title: "Targeted 1,000+ Bewerbungen Outreach",
      deliv_3_desc:
        "Direct email submissions to 1,000+ verified German employers actively hiring Azubis, with professional subject lines and pitch.",
      deliv_4_title: "Transparent PDF Submission Report",
      deliv_4_desc:
        "Complete audit log listing every company name, HR email address, and exact timestamp of submission.",

      proofs_eyebrow: "Real Proof & Samples",
      proofs_title: "Live Email Flow, Vertrag Replies & Motivationsschreiben",
      proofs_subtitle:
        "See how our 1,000+ Bewerbungen outreach generates official employer replies and Ausbildung contract offers (Vertrag), plus a real Motivationsschreiben sample.",
      flow_live_label:
        "Activity Flow • 1,000+ Bewerbungen sent & employer replies (Hover to pause)",
      flow_sent: "Bewerbung sent ✓",
      flow_vertrag: "Vertrag Offer ★",
      flow_interview: "Interview Booked ✓",
      tab_vertrag: "\"Vertrag\" Emails Received",
      tab_cv: "ATS Lebenslauf Sample",
      tab_motivation: "Motivationsschreiben Sample",
      tab_report: "PDF Report (1,000+ sent)",
      privacy_mask_note:
        "🔒 In the \"Vertrag\" emails below, only employer email addresses are blurred in grey to protect partner confidentiality.",
      email_badge_vertrag: "Ausbildungsvertrag ✓",
      cv_badge: "German ATS Format ✓",
      motivation_badge: "German DIN 5008 Standard",
      report_box_title: "PDF Report Extract • 1,000+ Bewerbungen Campaign",
      report_box_sub: "Every candidate receives this full file with all 1,000+ timestamped submissions.",
      proofs_disclaimer:
        "* Illustrative examples based on our real email formats, Motivationsschreiben, and PDF reports (anonymized data).",

      pay_eyebrow: "Simple & Secure Payment (Tunisia)",
      pay_title: "Accepted Payment Methods",
      pay_subtitle:
        "Pay easily via Tunisian Post (D17, Mandat Minute, or RIP transfer), then send your receipt screenshot on WhatsApp to start your file right away.",
      pay_instant: "Instant",
      pay_d17_title: "D17 Mobile App",
      pay_d17_desc: "Send directly via the D17 app to our official number:",
      pay_num_label: "D17 Number",
      pay_post: "Post Office",
      pay_mandat_title: "Mandat Minute",
      pay_mandat_desc: "Available at any post office across Tunisia using the number:",
      pay_mandat_label: "Recipient Number",
      pay_transfer: "Postal Transfer",
      pay_rip_title: "Tunisian Post RIP",
      pay_rip_desc: "For direct postal deposits or bank/postal transfers to our account:",
      pay_after_note:
        "📸 After payment, send your receipt (D17 screenshot or Mandat slip photo) on WhatsApp — we start preparing your ATS CV and Motivationsschreiben the same day.",
      pay_send_receipt: "Send receipt on WhatsApp",
      btn_copy: "Copy",
      btn_copied: "Copied ✓",

      elig_pill: "Mandatory Requirement",
      elig_title: "Are You Eligible? B1 or B2 German Required",
      elig_desc:
        "German employers and visa authorities require verified German proficiency before considering Ausbildung candidates.",
      elig_item_1_html: "<strong>B1 or B2 German Level</strong> (Goethe, telc, ÖSD, or equivalent certificate)",
      elig_item_2_html: "<strong>Diplomas / Academic Transcripts</strong> ready (or translated into German)",
      elig_item_3_html: "<strong>Valid Passport</strong> and readiness for online video interviews",
      elig_item_4: "Not suitable for A1 / A2 learners without at least a B1 certificate.",

      widget_title: "Check Eligibility & Start on WhatsApp",
      widget_sub: "Select your profile to pre-fill your WhatsApp message automatically:",
      widget_label_level: "Your German level",
      widget_label_sector: "Target sector",
      widget_label_country: "Current country",
      opt_b1: "B1 Certificate obtained",
      opt_b2: "B2 Certificate obtained",
      opt_b1_soon: "B1 exam taken / awaiting result",
      opt_below: "Below B1 (A1 / A2)",
      opt_sec_pflege: "Healthcare & Nursing (Pflege)",
      opt_sec_hotel: "Hospitality / Gastronomy / Koch",
      opt_sec_mech: "Mechanics & Technical",
      opt_sec_it: "IT & Computer Science",
      widget_notice_below:
        "⚠️ German employers require at least B1 level. Reach back out as soon as you earn your B1 certificate!",

      faq_eyebrow: "Frequently Asked Questions",
      faq_title: "Everything You Need to Know",
      faq_q1: "Do I strictly need a B1 or B2 German certificate?",
      faq_a1:
        "Yes. Almost all German employers and embassies require at least B1 (and B2 for many Pflege or IT roles). If you already hold B1 or B2, your profile is ready for outreach.",
      faq_q2: "How long does preparation and outreach take?",
      faq_a2:
        "Once we receive your documents on WhatsApp, we prepare your ATS Lebenslauf and Motivationsschreiben within 48–72 business hours and launch the outreach campaign of 1,000+ Bewerbungen to verified German employers.",
      faq_q3: "How do I track and verify my applications?",
      faq_a3:
        "You receive a transparent PDF report listing all contacted companies, their HR email addresses, and exact submission timestamps. Employer replies also go directly to your personal email.",
      faq_q4: "What documents do I need to provide?",
      faq_a4:
        "Your B1 or B2 German certificate, school diplomas / transcripts (ideally translated into German), your passport, and a summary of any work or internship experience.",
      faq_q5: "Do you guarantee a contract or visa?",
      faq_a5:
        "No legitimate agency sells contracts or visas — final hiring decisions always depend on your interview with the employer. We maximize your odds with German-standard documents and high-volume outreach of 1,000+ Bewerbungen to active companies.",

      final_title: "Ready to send 1,000+ Bewerbungen to German employers?",
      final_subtitle:
        "Message us on WhatsApp now with your level (B1/B2) and target sector to get started this week.",
      footer_desc:
        "End-to-end Ausbildung application management and targeted employer outreach for B1/B2 candidates in Tunisia and North Africa.",
      footer_rights: "All rights reserved.",
      footer_disclaimer: "Application preparation and targeted employer outreach service.",
      floating_wa: "Chat on WhatsApp",
    },
  };

  let currentLang = CONFIG.defaultLang;

  /**
   * Build an encoded WhatsApp URL with contextual message
   */
  function buildWhatsAppUrl(message) {
    const cleanPhone = CONFIG.whatsappNumber.replace(/[^\d]/g, "");
    const encoded = encodeURIComponent(message);
    return `https://wa.me/${cleanPhone}?text=${encoded}`;
  }

  /**
   * Return contextual default message per button location
   */
  function getContextMessage(context) {
    if (currentLang === "en") {
      switch (context) {
        case "header_mobile":
          return "Hello BH Agency! I want to start my Ausbildung file (B1/B2 level).";
        case "payment":
          return "Hello BH Agency! Here is my payment receipt (D17 / Mandat Minute / RIP) to start my Ausbildung file.";
        case "final_cta":
          return "Hello BH Agency! I am ready to launch the 1,000+ Bewerbungen campaign. How do we start?";
        case "floating":
        case "hero":
        default:
          return "Hello BH Agency! I have a B1/B2 German level and I would like to learn more about your Ausbildung application service.";
      }
    }

    switch (context) {
      case "header_mobile":
        return "Bonjour BH Agency ! Je souhaite démarrer mon dossier Ausbildung (niveau B1/B2).";
      case "payment":
        return "Bonjour BH Agency ! Voici mon reçu de paiement (D17 / Mandat Minute / RIP) pour lancer mon dossier Ausbildung.";
      case "final_cta":
        return "Bonjour BH Agency ! Je suis prêt(e) à lancer la campagne 1 000+ Bewerbungen. Comment démarrer ?";
      case "floating":
      case "hero":
      default:
        return "Bonjour BH Agency ! J'ai un niveau B1/B2 en allemand et je souhaite plus d'informations pour lancer mon dossier Ausbildung.";
    }
  }

  /**
   * Generate a tailored message from the Eligibility Builder inputs
   */
  function getBuilderMessage() {
    const levelEl = document.getElementById("candidateLevel");
    const sectorEl = document.getElementById("candidateSector");
    const countryEl = document.getElementById("candidateCountry");

    const level = levelEl ? levelEl.value : "B2";
    const sector = sectorEl ? sectorEl.value : "Pflege / Santé";
    const country = countryEl && countryEl.value.trim() ? countryEl.value.trim() : "Tunisie";

    if (currentLang === "en") {
      return `Hello BH Agency! I am interested in your Ausbildung application package.\n• German level: ${level}\n• Target sector: ${sector}\n• Country: ${country}`;
    }

    return `Bonjour BH Agency ! Je souhaite démarrer mon dossier Ausbildung.\n• Niveau d'allemand : ${level}\n• Secteur souhaité : ${sector}\n• Pays : ${country}`;
  }

  /**
   * Refresh all WhatsApp links across the page
   */
  function updateAllWhatsAppLinks() {
    document.querySelectorAll(".js-whatsapp-link").forEach((link) => {
      const ctx = link.getAttribute("data-wa-context") || "hero";
      link.setAttribute("href", buildWhatsAppUrl(getContextMessage(ctx)));
    });

    const builderBtn = document.getElementById("builderWhatsappBtn");
    const levelEl = document.getElementById("candidateLevel");
    const noticeEl = document.getElementById("levelNotice");

    if (builderBtn && levelEl) {
      const isBelowB1 = levelEl.value === "below_b1";
      if (noticeEl) {
        noticeEl.hidden = !isBelowB1;
      }
      builderBtn.classList.toggle("is-muted", isBelowB1);
      builderBtn.setAttribute("href", buildWhatsAppUrl(getBuilderMessage()));
    }
  }

  /**
   * Apply selected language (fr / en) to all translatable nodes
   */
  function applyLanguage(lang) {
    if (!TRANSLATIONS[lang]) return;
    currentLang = lang;
    const dict = TRANSLATIONS[lang];

    document.documentElement.lang = lang;
    document.title = dict.page_title;

    // Plain-text translations
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    // Specific elements that intentionally contain <strong> emphasis
    const richTargets = [
      { selector: '[data-i18n="hero_subtitle"]', key: "hero_subtitle_html" },
      { selector: '[data-i18n="elig_item_1"]', key: "elig_item_1_html" },
      { selector: '[data-i18n="elig_item_2"]', key: "elig_item_2_html" },
      { selector: '[data-i18n="elig_item_3"]', key: "elig_item_3_html" },
    ];

    richTargets.forEach(({ selector, key }) => {
      const el = document.querySelector(selector);
      if (el && dict[key]) {
        el.innerHTML = dict[key];
      }
    });

    // Update switcher buttons
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isActive = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    updateAllWhatsAppLinks();
  }

  /**
   * Initialize Mobile Navigation Drawer
   */
  function initMobileMenu() {
    const toggle = document.getElementById("menuToggle");
    const drawer = document.getElementById("mobileDrawer");
    if (!toggle || !drawer) return;

    function closeMenu() {
      toggle.setAttribute("aria-expanded", "false");
      drawer.hidden = true;
    }

    toggle.addEventListener("click", () => {
      const isExpanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isExpanded));
      drawer.hidden = isExpanded;
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !drawer.hidden) {
        closeMenu();
        toggle.focus();
      }
    });
  }

  /**
   * Initialize Accessible FAQ Accordion
   */
  function initFaqAccordion() {
    const buttons = document.querySelectorAll(".faq-question");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const isExpanded = btn.getAttribute("aria-expanded") === "true";
        const targetId = btn.getAttribute("aria-controls");
        const panel = targetId ? document.getElementById(targetId) : null;

        // Close other items for a tidy mobile experience
        buttons.forEach((otherBtn) => {
          if (otherBtn !== btn) {
            otherBtn.setAttribute("aria-expanded", "false");
            const otherId = otherBtn.getAttribute("aria-controls");
            const otherPanel = otherId ? document.getElementById(otherId) : null;
            if (otherPanel) otherPanel.hidden = true;
          }
        });

        btn.setAttribute("aria-expanded", String(!isExpanded));
        if (panel) {
          panel.hidden = isExpanded;
        }
      });
    });
  }

  /**
   * Initialize Sector Card Pre-selection & Eligibility Builder
   */
  function initEligibilityBuilder() {
    const levelEl = document.getElementById("candidateLevel");
    const sectorEl = document.getElementById("candidateSector");
    const countryEl = document.getElementById("candidateCountry");

    [levelEl, sectorEl].forEach((el) => {
      if (el) el.addEventListener("change", updateAllWhatsAppLinks);
    });

    if (countryEl) {
      countryEl.addEventListener("input", updateAllWhatsAppLinks);
    }

    document.querySelectorAll(".js-select-sector").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosenSector = btn.getAttribute("data-sector");
        if (sectorEl && chosenSector) {
          sectorEl.value = chosenSector;
          updateAllWhatsAppLinks();
        }
        const targetSection = document.getElementById("eligibilite");
        if (targetSection) {
          targetSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  }

  /**
   * Initialize Interactive Proof Tabs (Vertrag Emails / Motivationsschreiben / Report)
   */
  function initProofTabs() {
    const tabBtns = Array.from(document.querySelectorAll(".proof-tab-btn"));
    const tabPanels = Array.from(document.querySelectorAll(".proof-tab-panel"));
    if (!tabBtns.length || !tabPanels.length) return;

    function activateTab(btn) {
      const targetId = btn.getAttribute("data-tab");
      tabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      tabPanels.forEach((panel) => {
        panel.hidden = panel.id !== targetId;
      });
    }

    tabBtns.forEach((btn, idx) => {
      btn.addEventListener("click", () => activateTab(btn));
      btn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") {
          const next = tabBtns[(idx + 1) % tabBtns.length];
          next.focus();
          activateTab(next);
        } else if (e.key === "ArrowLeft") {
          const prev = tabBtns[(idx - 1 + tabBtns.length) % tabBtns.length];
          prev.focus();
          activateTab(prev);
        }
      });
    });
  }

  /**
   * Initialize One-Click Copy Buttons for Payment Details
   */
  function initCopyButtons() {
    const buttons = document.querySelectorAll(".js-copy-btn");
    if (!buttons.length) return;

    function fallbackCopy(text) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } finally {
        document.body.removeChild(ta);
      }
    }

    buttons.forEach((btn) => {
      btn.addEventListener("click", async () => {
        const value = btn.getAttribute("data-copy");
        if (!value) return;

        try {
          if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(value);
          } else {
            fallbackCopy(value);
          }
        } catch (_) {
          fallbackCopy(value);
        }

        const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.fr;
        btn.textContent = dict.btn_copied;
        btn.classList.add("is-copied");
        clearTimeout(btn._copyTimer);
        btn._copyTimer = setTimeout(() => {
          btn.textContent = (TRANSLATIONS[currentLang] || TRANSLATIONS.fr).btn_copy;
          btn.classList.remove("is-copied");
        }, 1800);
      });
    });
  }

  /**
   * Initialize Scroll Reveal Animations
   */
  function initScrollReveal() {
    const targets = Array.from(document.querySelectorAll("[data-reveal]"));
    if (!targets.length) return;

    function revealVisibleOrPassed() {
      const triggerBottom = window.innerHeight * 0.96;
      targets.forEach((el) => {
        if (el.classList.contains("is-visible")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerBottom) {
          el.classList.add("is-visible");
        }
      });
    }

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
    window.addEventListener("scroll", revealVisibleOrPassed, { passive: true });
    window.addEventListener("hashchange", () => setTimeout(revealVisibleOrPassed, 60));
    revealVisibleOrPassed();
  }

  /**
   * Bootstrap on DOMContentLoaded
   */
  document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.getAttribute("data-lang");
        if (lang) applyLanguage(lang);
      });
    });

    initMobileMenu();
    initProofTabs();
    initCopyButtons();
    initFaqAccordion();
    initEligibilityBuilder();
    initScrollReveal();
    applyLanguage(CONFIG.defaultLang);
  });
})();