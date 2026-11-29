// Données d'exemple (fictives) pour les écrans Profil et Inscription aux cours. À remplacer par l'API.
export const PROFILS = {
  student: {
    titre: 'Mon profil',
    identite: [['Matricule', '23TLC115S'], ['Nom', 'Chindjang'], ['Prénom', 'Aïcha'], ['Diplôme', 'GSI'], ['Niveau', 'GSI 4']],
    modifiables: [{ cle: 'adresse', label: 'Adresse', type: 'text' }, { cle: 'email', label: 'E-mail', type: 'email' }, { cle: 'telephone', label: 'Téléphone', type: 'tel' }],
    valeurs: { adresse: 'Quartier Nkolbikon, Ambam', email: 'aicha.c@estlc.test', telephone: '690000003' },
  },
  teacher: {
    titre: 'Mon profil',
    identite: [['Code enseignant', 'ENS001'], ['Nom', 'Nkomo'], ['Prénom', 'Paul'], ['Grade', 'MCF']],
    modifiables: [{ cle: 'telephone', label: 'Téléphone', type: 'tel' }, { cle: 'email', label: 'E-mail', type: 'email' }, { cle: 'bureau', label: 'Numéro de bureau', type: 'text' }],
    valeurs: { telephone: '671000001', email: 'p.nkomo@estlc.test', bureau: 'B12' },
  },
}

export const SEMESTRE_EN_COURS = { code: 'GSI-S7', libelle: 'Semestre 7 (GSI 4)', creditsRequis: 30 }
export const UE_SEMESTRE = [
  {
    "code": "GSI71",
    "nom": "Initiation à l'Entreprenariat 2",
    "ec": [
      {
        "code": "GSI711",
        "nom": "Business plan",
        "credits": 2
      },
      {
        "code": "GSI712",
        "nom": "Constitution d'une équipe projet",
        "credits": 2
      },
      {
        "code": "GSI713",
        "nom": "Validation technique d'un projet",
        "credits": 2
      },
      {
        "code": "GSI714",
        "nom": "Prototypage du produit ou service",
        "credits": 2
      }
    ]
  },
  {
    "code": "GSI72",
    "nom": "Calculabilité, complexité algorithmique avancée et génie logiciel",
    "ec": [
      {
        "code": "GSI721",
        "nom": "Complexité et structure de données avancée",
        "credits": 2
      },
      {
        "code": "GSI722",
        "nom": "Calculabilité",
        "credits": 2
      },
      {
        "code": "GSI723",
        "nom": "Vérification et validation des logiciels",
        "credits": 3
      },
      {
        "code": "GSI724",
        "nom": "UML Design Patterns, web sémantique",
        "credits": 3
      }
    ]
  },
  {
    "code": "GSI73",
    "nom": "Web avancé, terminaux mobile, architectures spécialisées",
    "ec": [
      {
        "code": "GSI731",
        "nom": "POO et programmation web",
        "credits": 3
      },
      {
        "code": "GSI732",
        "nom": "Terminaux mobiles et hébergement",
        "credits": 3
      },
      {
        "code": "GSI733",
        "nom": "Microprocesseur et multi-coeurs",
        "credits": 3
      },
      {
        "code": "GSI734",
        "nom": "Architectures FPGA, GPU, Arduino",
        "credits": 3
      }
    ]
  }
]

export const DETTES = [
  {
    "code": "GSI524",
    "nom": "Langage formel et compilation",
    "credits": 3,
    "origine": "GSI-S5"
  },
  {
    "code": "GSI622",
    "nom": "BI, approche OO, modélisation des SI",
    "credits": 2,
    "origine": "GSI-S6"
  }
]
