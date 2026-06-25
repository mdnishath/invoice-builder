// ─── Item Catalog — Real French Market Prices (HT) ───────────────────────────

export interface CatalogItem {
  id: string;
  description: string;
  sub_description: string;
  pu_ht: number; // price in euros HT
  tva: number;   // TVA rate in % (e.g. 20 or 10 or 5.5)
  unit: string;  // "unité", "m²", "ml", "heure", "forfait"
}

export interface CatalogCategory {
  id: string;
  label: string;
  emoji: string;
  items: CatalogItem[];
}

export const ITEM_CATALOG: CatalogCategory[] = [
  {
    id: "solaire",
    label: "Solaire / Photovoltaïque",
    emoji: "☀️",
    items: [
      {
        id: "sol-001",
        description: "Panneau solaire monocristallin 400 Wc",
        sub_description: "Module photovoltaïque haute performance, rendement ≥ 20%",
        pu_ht: 195.00, tva: 20, unit: "unité",
      },
      {
        id: "sol-002",
        description: "Panneau solaire monocristallin 500 Wc",
        sub_description: "Module photovoltaïque bifacial haute performance, rendement ≥ 21%",
        pu_ht: 245.00, tva: 20, unit: "unité",
      },
      {
        id: "sol-003",
        description: "Panneau solaire bifacial bi-verre 500 Wc",
        sub_description: "Module bifacial bi-verre, production recto-verso, garantie 30 ans",
        pu_ht: 285.00, tva: 20, unit: "unité",
      },
      {
        id: "sol-004",
        description: "Onduleur string monophasé 3 kW",
        sub_description: "Onduleur réseau avec suivi MPP, rendement 97.6%",
        pu_ht: 650.00, tva: 20, unit: "unité",
      },
      {
        id: "sol-005",
        description: "Onduleur string triphasé 5 kW",
        sub_description: "Onduleur réseau triphasé avec WiFi intégré, garantie 10 ans",
        pu_ht: 980.00, tva: 20, unit: "unité",
      },
      {
        id: "sol-006",
        description: "Onduleur string triphasé 10 kW",
        sub_description: "Onduleur réseau triphasé haute puissance, WiFi intégré",
        pu_ht: 1650.00, tva: 20, unit: "unité",
      },
      {
        id: "sol-007",
        description: "Micro-onduleur Enphase IQ8",
        sub_description: "Micro-onduleur par panneau, monitoring individuel, garantie 25 ans",
        pu_ht: 148.00, tva: 20, unit: "unité",
      },
      {
        id: "sol-008",
        description: "Batterie de stockage lithium 5 kWh",
        sub_description: "Batterie LFP cycles de vie 6000+, garantie 10 ans",
        pu_ht: 3200.00, tva: 20, unit: "unité",
      },
      {
        id: "sol-009",
        description: "Batterie de stockage lithium 10 kWh",
        sub_description: "Batterie LFP empilable, BMS intégré, garantie 10 ans",
        pu_ht: 5800.00, tva: 20, unit: "unité",
      },
      {
        id: "sol-010",
        description: "Structure de fixation toiture tuiles (par panneau)",
        sub_description: "Kit aluminium anodisé, rails + crochets inox, étanchéité garantie",
        pu_ht: 38.00, tva: 20, unit: "unité",
      },
      {
        id: "sol-011",
        description: "Structure de fixation toiture ardoises (par panneau)",
        sub_description: "Kit aluminium avec crochets ardoises spéciaux, inox A2",
        pu_ht: 45.00, tva: 20, unit: "unité",
      },
      {
        id: "sol-012",
        description: "Structure de fixation bac acier (par panneau)",
        sub_description: "Pince de fixation bac acier, pas de percement, aluminium anodisé",
        pu_ht: 28.00, tva: 20, unit: "unité",
      },
      {
        id: "sol-013",
        description: "Câble solaire 4 mm² (rouge + noir)",
        sub_description: "Câble EN 50618, résistant UV, température -40°C à +90°C",
        pu_ht: 1.80, tva: 20, unit: "ml",
      },
      {
        id: "sol-014",
        description: "Connecteurs MC4 (paire)",
        sub_description: "Connecteurs MC4 IP68, certifiés TÜV",
        pu_ht: 4.50, tva: 20, unit: "paire",
      },
      {
        id: "sol-015",
        description: "Boîte de jonction DC avec parafoudre",
        sub_description: "Protection surtension DC, IP65, disjoncteur inclus",
        pu_ht: 185.00, tva: 20, unit: "unité",
      },
      {
        id: "sol-016",
        description: "Compteur de production bidirectionnel",
        sub_description: "Compteur Linky compatible, mesure production + consommation",
        pu_ht: 120.00, tva: 20, unit: "unité",
      },
      {
        id: "sol-017",
        description: "Système de monitoring WiFi",
        sub_description: "Logger WiFi, application mobile, historique illimité",
        pu_ht: 180.00, tva: 20, unit: "unité",
      },
      {
        id: "sol-018",
        description: "Câblage électrique AC (liaison onduleur-tableau)",
        sub_description: "Câble HO7RNF 6mm², gaine ICTA, disjoncteur AC inclus",
        pu_ht: 95.00, tva: 20, unit: "forfait",
      },
      {
        id: "sol-019",
        description: "Main d'œuvre installation (par panneau)",
        sub_description: "Pose, câblage, raccordement électrique, test de mise en service",
        pu_ht: 160.00, tva: 10, unit: "unité",
      },
      {
        id: "sol-020",
        description: "Mise en service et raccordement CONSUEL",
        sub_description: "Démarches administratives, attestation CONSUEL, déclaration Enedis",
        pu_ht: 380.00, tva: 20, unit: "forfait",
      },
      {
        id: "sol-021",
        description: "Démarche CACSI / convention de raccordement",
        sub_description: "Dossier technique Enedis, suivi dossier jusqu'à raccordement",
        pu_ht: 250.00, tva: 20, unit: "forfait",
      },
      {
        id: "sol-022",
        description: "Cablage triphasé",
        sub_description: "Câblage de votre installation photovoltaïque pour un compteur triphasé",
        pu_ht: 833.33, tva: 20, unit: "forfait",
      },
      {
        id: "sol-023",
        description: "Optimiseur de puissance (par panneau)",
        sub_description: "Optimiseur DC-DC, suivi MPPT individuel, compatible onduleur string",
        pu_ht: 85.00, tva: 20, unit: "unité",
      },
      {
        id: "sol-024",
        description: "Parafoudre AC Type 2",
        sub_description: "Protection foudre côté alternatif, cartouches remplaçables",
        pu_ht: 95.00, tva: 20, unit: "unité",
      },
      {
        id: "sol-025",
        description: "Centrale photovoltaïque 3 kWc complète",
        sub_description: "Kit 6 panneaux 500 Wc + onduleur + fixations + câblage",
        pu_ht: 5800.00, tva: 20, unit: "forfait",
      },
      {
        id: "sol-026",
        description: "Centrale photovoltaïque 6 kWc complète",
        sub_description: "Kit 12 panneaux 500 Wc + onduleur + fixations + câblage",
        pu_ht: 10500.00, tva: 20, unit: "forfait",
      },
      {
        id: "sol-027",
        description: "Centrale photovoltaïque 9 kWc complète",
        sub_description: "Kit 18 panneaux 500 Wc + onduleur + fixations + câblage",
        pu_ht: 15200.00, tva: 20, unit: "forfait",
      },
    ],
  },

  {
    id: "plomberie",
    label: "Plomberie / Sanitaire",
    emoji: "🔧",
    items: [
      {
        id: "plo-001",
        description: "Chauffe-eau électrique 150 L",
        sub_description: "Ballon électrique vertical mural, résistance blindée, classe C",
        pu_ht: 280.00, tva: 10, unit: "unité",
      },
      {
        id: "plo-002",
        description: "Chauffe-eau électrique 200 L",
        sub_description: "Ballon électrique vertical, résistance blindée, classe C, garantie 5 ans",
        pu_ht: 360.00, tva: 10, unit: "unité",
      },
      {
        id: "plo-003",
        description: "Chauffe-eau thermodynamique 200 L",
        sub_description: "Ballon thermodynamique, COP 3.2, classe A+, économie 70% vs électrique",
        pu_ht: 1250.00, tva: 10, unit: "unité",
      },
      {
        id: "plo-004",
        description: "Chauffe-eau solaire individuel 200 L",
        sub_description: "CESI 2 capteurs + ballon 200L, économie 60-70% sur l'eau chaude",
        pu_ht: 2800.00, tva: 10, unit: "unité",
      },
      {
        id: "plo-005",
        description: "Mitigeur thermostatique douche",
        sub_description: "Mitigeur thermostatique encastré, garantie anti-brûlure, chromé",
        pu_ht: 145.00, tva: 10, unit: "unité",
      },
      {
        id: "plo-006",
        description: "Mitigeur lavabo monocommande",
        sub_description: "Mitigeur lavabo avec aérateur économiseur, chromé, norme NF",
        pu_ht: 68.00, tva: 10, unit: "unité",
      },
      {
        id: "plo-007",
        description: "Mitigeur cuisine monocommande",
        sub_description: "Mitigeur cuisine avec bec orientable, douchette extractible",
        pu_ht: 95.00, tva: 10, unit: "unité",
      },
      {
        id: "plo-008",
        description: "WC suspendu avec bâti-support",
        sub_description: "WC suspendu céramique blanc + bâti Grohe/Geberit + plaque de commande",
        pu_ht: 420.00, tva: 10, unit: "unité",
      },
      {
        id: "plo-009",
        description: "WC à poser céramique blanc",
        sub_description: "WC à poser sortie horizontale, double chasse 3/6L, abattant inclus",
        pu_ht: 165.00, tva: 10, unit: "unité",
      },
      {
        id: "plo-010",
        description: "Receveur de douche 90x90 extra-plat",
        sub_description: "Receveur acrylique anti-dérapant, bonde 90mm incluse",
        pu_ht: 185.00, tva: 10, unit: "unité",
      },
      {
        id: "plo-011",
        description: "Baignoire acrylique 170x70",
        sub_description: "Baignoire rectangulaire, tablier inclus, évacuation 52mm",
        pu_ht: 280.00, tva: 10, unit: "unité",
      },
      {
        id: "plo-012",
        description: "Lavabo céramique 60 cm + colonne",
        sub_description: "Lavabo sur colonne, céramique blanc, robinetterie non incluse",
        pu_ht: 120.00, tva: 10, unit: "unité",
      },
      {
        id: "plo-013",
        description: "Tube PER gainé 16 mm (par mètre)",
        sub_description: "Tube PER EVOH gainé bleu/rouge, pression max 10 bars",
        pu_ht: 2.80, tva: 10, unit: "ml",
      },
      {
        id: "plo-014",
        description: "Tube cuivre 16 mm (par mètre)",
        sub_description: "Tube cuivre écroui en couronne, norme NF EN 1057",
        pu_ht: 5.50, tva: 10, unit: "ml",
      },
      {
        id: "plo-015",
        description: "Collecteur répartiteur 8 départs",
        sub_description: "Collecteur acier inox pour plancher chauffant, vannes intégrées",
        pu_ht: 185.00, tva: 10, unit: "unité",
      },
      {
        id: "plo-016",
        description: "Siphon de sol inox 10x10",
        sub_description: "Siphon de sol carré inox brossé, grille amovible, DN50",
        pu_ht: 48.00, tva: 10, unit: "unité",
      },
      {
        id: "plo-017",
        description: "Pompe de circulation",
        sub_description: "Circulateur haute efficacité classe A, débit réglable, garantie 2 ans",
        pu_ht: 245.00, tva: 10, unit: "unité",
      },
      {
        id: "plo-018",
        description: "Adoucisseur d'eau 25 L",
        sub_description: "Adoucisseur bi-bloc volumétrique, traitement calcaire, garantie 2 ans",
        pu_ht: 980.00, tva: 10, unit: "unité",
      },
      {
        id: "plo-019",
        description: "Robinet d'arrêt quart de tour",
        sub_description: "Robinet à boisseau sphérique, laiton chromé, PN40",
        pu_ht: 12.50, tva: 10, unit: "unité",
      },
      {
        id: "plo-020",
        description: "Main d'œuvre plombier (par heure)",
        sub_description: "Intervention plombier qualifié, déplacement inclus (zone 30 km)",
        pu_ht: 65.00, tva: 10, unit: "heure",
      },
      {
        id: "plo-021",
        description: "Installation complète salle de bain",
        sub_description: "Pose WC + lavabo + douche + mitigeurs, raccordements inclus",
        pu_ht: 1200.00, tva: 10, unit: "forfait",
      },
      {
        id: "plo-022",
        description: "Détartrage chauffe-eau",
        sub_description: "Vidange, détartrage, vérification anode, remise en service",
        pu_ht: 120.00, tva: 10, unit: "forfait",
      },
      {
        id: "plo-023",
        description: "Débouchage canalisation",
        sub_description: "Débouchage mécanique ou haute pression, inspection caméra incluse",
        pu_ht: 180.00, tva: 10, unit: "forfait",
      },
    ],
  },

  {
    id: "toiture",
    label: "Toiture / Couverture",
    emoji: "🏠",
    items: [
      {
        id: "toi-001",
        description: "Tuiles terre cuite canal",
        sub_description: "Tuiles canal naturelle, garantie 30 ans, résistance gel",
        pu_ht: 28.00, tva: 10, unit: "m²",
      },
      {
        id: "toi-002",
        description: "Tuiles béton mécanique",
        sub_description: "Tuile béton coloris brun/rouge, pose à sec, garantie 30 ans",
        pu_ht: 18.00, tva: 10, unit: "m²",
      },
      {
        id: "toi-003",
        description: "Ardoise naturelle d'Angers",
        sub_description: "Ardoise naturelle 40x25 cm, épaisseur 4-5 mm, garantie 50 ans",
        pu_ht: 52.00, tva: 10, unit: "m²",
      },
      {
        id: "toi-004",
        description: "Ardoise fibrociment",
        sub_description: "Ardoise synthétique 40x25 cm, imitation naturelle, garantie 30 ans",
        pu_ht: 22.00, tva: 10, unit: "m²",
      },
      {
        id: "toi-005",
        description: "Bac acier nervuré",
        sub_description: "Bac acier galvanisé prélaqué, épaisseur 63/100, coloris au choix",
        pu_ht: 16.00, tva: 10, unit: "m²",
      },
      {
        id: "toi-006",
        description: "Bac acier isolé (sandwich 100 mm)",
        sub_description: "Panneau sandwich acier + laine de roche 100 mm, R=2.5",
        pu_ht: 38.00, tva: 10, unit: "m²",
      },
      {
        id: "toi-007",
        description: "Membrane d'étanchéité EPDM",
        sub_description: "Membrane EPDM épaisseur 1.2 mm, pour toiture terrasse, garantie 20 ans",
        pu_ht: 22.00, tva: 10, unit: "m²",
      },
      {
        id: "toi-008",
        description: "Sous-toiture HPV",
        sub_description: "Écran de sous-toiture hautement perméable à la vapeur, résistance vent 100 km/h",
        pu_ht: 4.50, tva: 10, unit: "m²",
      },
      {
        id: "toi-009",
        description: "Liteaux pin traité 40x60 mm",
        sub_description: "Liteau pin classe 3, traitement autoclave, norme NF",
        pu_ht: 1.95, tva: 10, unit: "ml",
      },
      {
        id: "toi-010",
        description: "Chevron résineux 63x75 mm",
        sub_description: "Chevron pin sylvestre séché, classe 3, section 63x75 mm",
        pu_ht: 4.20, tva: 10, unit: "ml",
      },
      {
        id: "toi-011",
        description: "Panneau sarking PIR 100 mm (R=4.65)",
        sub_description: "Isolation en sarking polyuréthane, pose sur chevrons, pare-vapeur intégré",
        pu_ht: 38.00, tva: 10, unit: "m²",
      },
      {
        id: "toi-012",
        description: "Laine de verre combles perdus 300 mm",
        sub_description: "Isolation soufflée ou en rouleaux R=7, combles perdus, certifiée ACERMI",
        pu_ht: 22.00, tva: 10, unit: "m²",
      },
      {
        id: "toi-013",
        description: "Velux fenêtre de toit 78x98 cm",
        sub_description: "Fenêtre de toit double vitrage, toutes poses, store occultant en option",
        pu_ht: 480.00, tva: 10, unit: "unité",
      },
      {
        id: "toi-014",
        description: "Velux fenêtre de toit 114x118 cm",
        sub_description: "Grande fenêtre de toit double vitrage, motorisée en option",
        pu_ht: 680.00, tva: 10, unit: "unité",
      },
      {
        id: "toi-015",
        description: "Gouttière aluminium demi-ronde",
        sub_description: "Gouttière alu prélaquée D125 mm, coloris au choix, garantie 30 ans",
        pu_ht: 11.50, tva: 10, unit: "ml",
      },
      {
        id: "toi-016",
        description: "Descente de gouttière PVC D80",
        sub_description: "Tuyau de descente PVC rond D80 mm, colliers inclus",
        pu_ht: 5.80, tva: 10, unit: "ml",
      },
      {
        id: "toi-017",
        description: "Faîtière de toiture",
        sub_description: "Faîtière en terre cuite ou béton assortie, avec aérateur",
        pu_ht: 18.00, tva: 10, unit: "ml",
      },
      {
        id: "toi-018",
        description: "Main d'œuvre couverture (par m²)",
        sub_description: "Pose couverture par couvreur qualifié RGE, garantie décennale",
        pu_ht: 48.00, tva: 10, unit: "m²",
      },
      {
        id: "toi-019",
        description: "Main d'œuvre couvreur (par heure)",
        sub_description: "Intervention couvreur qualifié, déplacement inclus",
        pu_ht: 55.00, tva: 10, unit: "heure",
      },
      {
        id: "toi-020",
        description: "Location échafaudage (par semaine)",
        sub_description: "Échafaudage tubulaire avec filet de protection, livraison et montage inclus",
        pu_ht: 850.00, tva: 20, unit: "semaine",
      },
      {
        id: "toi-021",
        description: "Traitement hydrofuge toiture",
        sub_description: "Hydrofuge incolore pénétrant, résistance 10 ans, 2 passages",
        pu_ht: 12.00, tva: 10, unit: "m²",
      },
      {
        id: "toi-022",
        description: "Nettoyage toiture haute pression",
        sub_description: "Démoussage + nettoyage haute pression, évacuation déchets incluse",
        pu_ht: 8.00, tva: 10, unit: "m²",
      },
    ],
  },

  {
    id: "serrurerie",
    label: "Serrurerie / Sécurité",
    emoji: "🔐",
    items: [
      {
        id: "ser-001",
        description: "Porte blindée T3 (haute sécurité)",
        sub_description: "Porte blindée certification T3, serrure multipoints, poignée et finition au choix",
        pu_ht: 920.00, tva: 10, unit: "unité",
      },
      {
        id: "ser-002",
        description: "Porte blindée T4 (très haute sécurité)",
        sub_description: "Porte blindée certification T4, 5 points de fermeture, coffre-fort intégré",
        pu_ht: 1450.00, tva: 10, unit: "unité",
      },
      {
        id: "ser-003",
        description: "Serrure multipoints 3 points",
        sub_description: "Serrure encastrée 3 points, têtière acier, certification A2P 1*",
        pu_ht: 185.00, tva: 10, unit: "unité",
      },
      {
        id: "ser-004",
        description: "Serrure multipoints 5 points",
        sub_description: "Serrure haute sécurité 5 points, certification A2P 2*, résistance crochetage",
        pu_ht: 285.00, tva: 10, unit: "unité",
      },
      {
        id: "ser-005",
        description: "Cylindre haute sécurité A2P 2*",
        sub_description: "Cylindre avec clés brevetées, anti-crochetage, anti-perçage, garantie 5 ans",
        pu_ht: 95.00, tva: 10, unit: "unité",
      },
      {
        id: "ser-006",
        description: "Cylindre connecté Bluetooth",
        sub_description: "Cylindre intelligent, application smartphone, code + clé, historique d'accès",
        pu_ht: 185.00, tva: 10, unit: "unité",
      },
      {
        id: "ser-007",
        description: "Verrou de sûreté à double condamnation",
        sub_description: "Verrou haute sécurité, 4 pênes, certification A2P, accessoires inclus",
        pu_ht: 48.00, tva: 10, unit: "unité",
      },
      {
        id: "ser-008",
        description: "Volet roulant électrique rénovation",
        sub_description: "Volet roulant motorisé, caisson rénovation, télécommande incluse",
        pu_ht: 480.00, tva: 10, unit: "unité",
      },
      {
        id: "ser-009",
        description: "Volet roulant solaire autonome",
        sub_description: "Volet roulant solaire sans fil, panneau intégré, télécommande, installation simple",
        pu_ht: 580.00, tva: 10, unit: "unité",
      },
      {
        id: "ser-010",
        description: "Portail coulissant motorisé 4 m",
        sub_description: "Portail aluminium coulissant 4 m + motorisation, télécommande + badge",
        pu_ht: 2200.00, tva: 10, unit: "unité",
      },
      {
        id: "ser-011",
        description: "Portail battant motorisé 3 m",
        sub_description: "Portail aluminium 2 vantaux 3 m + motorisation enterrée + télécommande",
        pu_ht: 1850.00, tva: 10, unit: "unité",
      },
      {
        id: "ser-012",
        description: "Interphone vidéo couleur",
        sub_description: "Visiophone couleur 7 pouces, vision nocturne, mémoire photo, 2 fils",
        pu_ht: 295.00, tva: 10, unit: "unité",
      },
      {
        id: "ser-013",
        description: "Interphone vidéo connecté WiFi",
        sub_description: "Sonnette vidéo WiFi, application smartphone, grand angle 160°, stockage cloud",
        pu_ht: 195.00, tva: 10, unit: "unité",
      },
      {
        id: "ser-014",
        description: "Boîte à clés sécurisée murale",
        sub_description: "Coffre à clés code + clé de secours, acier, certifié A2P",
        pu_ht: 125.00, tva: 20, unit: "unité",
      },
      {
        id: "ser-015",
        description: "Alarme maison sans fil GSM",
        sub_description: "Centrale alarme WiFi + GSM, 5 détecteurs, sirène intérieure + extérieure",
        pu_ht: 480.00, tva: 20, unit: "forfait",
      },
      {
        id: "ser-016",
        description: "Caméra de surveillance extérieure IP",
        sub_description: "Caméra IP FullHD, infrarouge 30 m, résistance IP66, enregistrement NVR",
        pu_ht: 145.00, tva: 20, unit: "unité",
      },
      {
        id: "ser-017",
        description: "Ouverture de porte (urgence)",
        sub_description: "Ouverture de serrure sans dégradation, intervention 24h/24 7j/7",
        pu_ht: 95.00, tva: 20, unit: "forfait",
      },
      {
        id: "ser-018",
        description: "Main d'œuvre serrurier (par heure)",
        sub_description: "Intervention serrurier qualifié, déplacement inclus (zone 20 km)",
        pu_ht: 85.00, tva: 20, unit: "heure",
      },
    ],
  },

  {
    id: "electricite",
    label: "Électricité",
    emoji: "⚡",
    items: [
      {
        id: "ele-001",
        description: "Tableau électrique 13 modules",
        sub_description: "Tableau encastré 13 modules, coffret IDE/Schneider, disjoncteur de branchement inclus",
        pu_ht: 165.00, tva: 10, unit: "unité",
      },
      {
        id: "ele-002",
        description: "Tableau électrique 26 modules",
        sub_description: "Tableau encastré 26 modules, bornier de terre inclus, repérage",
        pu_ht: 245.00, tva: 10, unit: "unité",
      },
      {
        id: "ele-003",
        description: "Disjoncteur différentiel 40A / 30mA",
        sub_description: "Interrupteur différentiel type A, protection personnes et matériels",
        pu_ht: 38.00, tva: 10, unit: "unité",
      },
      {
        id: "ele-004",
        description: "Disjoncteur divisionnaire 16A",
        sub_description: "Disjoncteur modulaire 16A, pouvoir de coupure 4500A, norme NF",
        pu_ht: 8.50, tva: 10, unit: "unité",
      },
      {
        id: "ele-005",
        description: "Disjoncteur divisionnaire 20A",
        sub_description: "Disjoncteur modulaire 20A, pouvoir de coupure 4500A, norme NF",
        pu_ht: 9.50, tva: 10, unit: "unité",
      },
      {
        id: "ele-006",
        description: "Prise 2P+T 16A",
        sub_description: "Prise de courant encastrée avec terre, certifiée NF, coloris blanc",
        pu_ht: 7.50, tva: 10, unit: "unité",
      },
      {
        id: "ele-007",
        description: "Prise double 2P+T 16A",
        sub_description: "Double prise encastrée avec terre, 2 sorties, norme NF",
        pu_ht: 12.00, tva: 10, unit: "unité",
      },
      {
        id: "ele-008",
        description: "Interrupteur simple allumage",
        sub_description: "Interrupteur encastré va-et-vient, 10A, certifié NF, coloris blanc",
        pu_ht: 6.50, tva: 10, unit: "unité",
      },
      {
        id: "ele-009",
        description: "Variateur d'éclairage LED",
        sub_description: "Variateur encastré compatible LED, 400W max, sans fil de neutre",
        pu_ht: 28.00, tva: 10, unit: "unité",
      },
      {
        id: "ele-010",
        description: "Câble électrique 1.5 mm² (par mètre)",
        sub_description: "Câble HO7VR 1.5 mm² pour éclairage, gaine rouge/bleu/vert-jaune",
        pu_ht: 0.95, tva: 10, unit: "ml",
      },
      {
        id: "ele-011",
        description: "Câble électrique 2.5 mm² (par mètre)",
        sub_description: "Câble HO7VR 2.5 mm² pour prises de courant, norme NF",
        pu_ht: 1.45, tva: 10, unit: "ml",
      },
      {
        id: "ele-012",
        description: "Câble électrique 6 mm² (par mètre)",
        sub_description: "Câble HO7RNF 6 mm² pour gros appareils (chauffe-eau, cuisinière)",
        pu_ht: 3.20, tva: 10, unit: "ml",
      },
      {
        id: "ele-013",
        description: "Gaine ICTA 20 mm (par mètre)",
        sub_description: "Gaine ICTA gris, annelée souple avec tire-fil, résistance chocs",
        pu_ht: 0.65, tva: 10, unit: "ml",
      },
      {
        id: "ele-014",
        description: "Gaine ICTA 25 mm (par mètre)",
        sub_description: "Gaine ICTA gris D25, annelée souple avec tire-fil",
        pu_ht: 0.85, tva: 10, unit: "ml",
      },
      {
        id: "ele-015",
        description: "Spot LED encastré 10W",
        sub_description: "Spot LED orientable 10W 800lm, IRC>90, variateur compatible",
        pu_ht: 18.00, tva: 10, unit: "unité",
      },
      {
        id: "ele-016",
        description: "Borne de recharge VE 7.4 kW (IRVE)",
        sub_description: "Wallbox 7.4 kW monophasé, prise T2 câble 5 m, smart charging WiFi",
        pu_ht: 680.00, tva: 20, unit: "unité",
      },
      {
        id: "ele-017",
        description: "Borne de recharge VE 22 kW triphasé (IRVE)",
        sub_description: "Wallbox 22 kW triphasé, prise T2, RFID, gestion de charge dynamique",
        pu_ht: 1250.00, tva: 20, unit: "unité",
      },
      {
        id: "ele-018",
        description: "Détecteur de fumée NF (DAAF)",
        sub_description: "Détecteur autonome avertisseur de fumée, norme NF EN 14604",
        pu_ht: 18.00, tva: 10, unit: "unité",
      },
      {
        id: "ele-019",
        description: "Thermostat programmable connecté",
        sub_description: "Thermostat WiFi avec programmation hebdomadaire, application smartphone",
        pu_ht: 145.00, tva: 10, unit: "unité",
      },
      {
        id: "ele-020",
        description: "Main d'œuvre électricien (par heure)",
        sub_description: "Intervention électricien qualifié, déplacement inclus (zone 30 km)",
        pu_ht: 65.00, tva: 10, unit: "heure",
      },
      {
        id: "ele-021",
        description: "Mise à la terre + vérification tableau",
        sub_description: "Mise à la terre, contrôle tableau, rapport d'inspection, certificat",
        pu_ht: 280.00, tva: 10, unit: "forfait",
      },
      {
        id: "ele-022",
        description: "Rénovation électrique complète (par pièce)",
        sub_description: "Saignées, câblage, prises, interrupteurs, raccordement tableau",
        pu_ht: 850.00, tva: 10, unit: "pièce",
      },
    ],
  },

  {
    id: "pac",
    label: "Pompe à Chaleur / Chauffage",
    emoji: "🌡️",
    items: [
      {
        id: "pac-001",
        description: "PAC air/air monosplit 2.5 kW",
        sub_description: "Climatiseur réversible mono-split 2.5 kW, COP 4.5, classe A+++",
        pu_ht: 780.00, tva: 20, unit: "unité",
      },
      {
        id: "pac-002",
        description: "PAC air/air monosplit 3.5 kW",
        sub_description: "Climatiseur réversible mono-split 3.5 kW, COP 4.6, WiFi, classe A+++",
        pu_ht: 950.00, tva: 20, unit: "unité",
      },
      {
        id: "pac-003",
        description: "PAC air/air multisplit 2x3.5 kW",
        sub_description: "PAC multi-split 2 unités intérieures, unité extérieure unique, A++",
        pu_ht: 2200.00, tva: 20, unit: "unité",
      },
      {
        id: "pac-004",
        description: "PAC air/eau monobloc 8 kW",
        sub_description: "Pompe à chaleur air/eau, COP 4.0, remplacement chaudière, classe A++",
        pu_ht: 4800.00, tva: 5.5, unit: "unité",
      },
      {
        id: "pac-005",
        description: "PAC air/eau monobloc 12 kW",
        sub_description: "Pompe à chaleur air/eau haute puissance, COP 3.8, classe A+",
        pu_ht: 6500.00, tva: 5.5, unit: "unité",
      },
      {
        id: "pac-006",
        description: "PAC géothermique 8 kW",
        sub_description: "PAC géothermique sol/eau, COP 5.0, capteurs horizontaux ou puits",
        pu_ht: 8500.00, tva: 5.5, unit: "unité",
      },
      {
        id: "pac-007",
        description: "Radiateur à inertie électrique 1500 W",
        sub_description: "Radiateur inertie sèche, programmateur 7 jours, détection ouverture fenêtre",
        pu_ht: 280.00, tva: 10, unit: "unité",
      },
      {
        id: "pac-008",
        description: "Radiateur à inertie électrique 2000 W",
        sub_description: "Radiateur inertie fluide, cœur de chauffe fonte, classe A, WiFi",
        pu_ht: 380.00, tva: 10, unit: "unité",
      },
      {
        id: "pac-009",
        description: "Plancher chauffant hydraulique (par m²)",
        sub_description: "Plancher chauffant basse température, dalle béton, collecteur inclus",
        pu_ht: 48.00, tva: 10, unit: "m²",
      },
      {
        id: "pac-010",
        description: "Plancher chauffant électrique (par m²)",
        sub_description: "Câble chauffant sous carrelage, thermostat programmable inclus",
        pu_ht: 38.00, tva: 10, unit: "m²",
      },
      {
        id: "pac-011",
        description: "Chaudière à condensation gaz 24 kW",
        sub_description: "Chaudière murale, rendement 109%, classe A, micro-module inclus",
        pu_ht: 1280.00, tva: 10, unit: "unité",
      },
      {
        id: "pac-012",
        description: "Radiateur fonte décoratif",
        sub_description: "Radiateur en fonte d'aluminium, 8 éléments, eau chaude, coloris au choix",
        pu_ht: 320.00, tva: 10, unit: "unité",
      },
      {
        id: "pac-013",
        description: "Robinet thermostatique de radiateur",
        sub_description: "Robinet thermostatique classe A, tête programmable avec butées de réglage",
        pu_ht: 35.00, tva: 10, unit: "unité",
      },
      {
        id: "pac-014",
        description: "Installation PAC air/eau (main d'œuvre)",
        sub_description: "Pose unité extérieure et intérieure, raccordements hydrauliques + électriques",
        pu_ht: 1200.00, tva: 10, unit: "forfait",
      },
      {
        id: "pac-015",
        description: "Installation PAC air/air (main d'œuvre)",
        sub_description: "Pose unité intérieure + extérieure, passage gaines, raccordements, mise en service",
        pu_ht: 450.00, tva: 10, unit: "forfait",
      },
      {
        id: "pac-016",
        description: "Entretien annuel chaudière gaz",
        sub_description: "Nettoyage, réglages, contrôle combustion, attestation entretien",
        pu_ht: 95.00, tva: 10, unit: "forfait",
      },
      {
        id: "pac-017",
        description: "Entretien PAC annuel",
        sub_description: "Vérification fluide frigorigène, contrôle électrique, nettoyage filtres, rapport",
        pu_ht: 120.00, tva: 20, unit: "forfait",
      },
    ],
  },

  {
    id: "isolation",
    label: "Isolation Thermique",
    emoji: "🧱",
    items: [
      {
        id: "iso-001",
        description: "Isolation combles perdus laine soufflée (par m²)",
        sub_description: "Soufflage laine de verre/cellulose R=7, certifié ACERMI, éco-PTZ éligible",
        pu_ht: 20.00, tva: 5.5, unit: "m²",
      },
      {
        id: "iso-002",
        description: "Isolation combles aménagés (par m²)",
        sub_description: "Laine de roche 200 mm entre chevrons, R=5.0, pare-vapeur inclus",
        pu_ht: 38.00, tva: 5.5, unit: "m²",
      },
      {
        id: "iso-003",
        description: "Isolation par l'extérieur ITE (par m²)",
        sub_description: "ITE polystyrène 140 mm + enduit minéral, R=4.0, garantie 10 ans",
        pu_ht: 95.00, tva: 5.5, unit: "m²",
      },
      {
        id: "iso-004",
        description: "Isolation plancher bas (par m²)",
        sub_description: "Mousse polyuréthane projetée 100 mm R=4.5 en sous-face plancher",
        pu_ht: 35.00, tva: 5.5, unit: "m²",
      },
      {
        id: "iso-005",
        description: "Double vitrage standard (par m²)",
        sub_description: "Fenêtre PVC double vitrage 4/16/4 argon, Uw=1.3, coloris blanc",
        pu_ht: 280.00, tva: 10, unit: "unité",
      },
      {
        id: "iso-006",
        description: "Triple vitrage haute performance (par unité)",
        sub_description: "Fenêtre PVC triple vitrage, Uw=0.8, isolation phonique renforcée",
        pu_ht: 420.00, tva: 10, unit: "unité",
      },
      {
        id: "iso-007",
        description: "VMC simple flux hygro B",
        sub_description: "VMC hygro B, caisson compact, bouches hygroréglables, garantie 2 ans",
        pu_ht: 380.00, tva: 10, unit: "unité",
      },
      {
        id: "iso-008",
        description: "VMC double flux thermique",
        sub_description: "VMC double flux, rendement 92%, filtre F7, bypass été, installation incluse",
        pu_ht: 2200.00, tva: 10, unit: "unité",
      },
      {
        id: "iso-009",
        description: "Isolation des murs intérieurs (doublage)",
        sub_description: "Doublage collé placo 50+13 mm laine de verre, R=1.45, bandes périphériques",
        pu_ht: 28.00, tva: 5.5, unit: "m²",
      },
      {
        id: "iso-010",
        description: "Main d'œuvre isolation (par heure)",
        sub_description: "Poseur isolation qualifié RGE QualiPAC / QualiSol",
        pu_ht: 55.00, tva: 10, unit: "heure",
      },
    ],
  },
];

// ─── Helper: format price as French locale string ─────────────────────────────
export function formatCatalogPrice(price: number): string {
  return price.toLocaleString("fr-FR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }) + " €";
}
