import type { Category, Product } from "./types";

export const categories: Category[] = [
  {
    "slug": "footballs",
    "name": {
      "ar": "كرة القدم",
      "en": "Footballs"
    },
    "count": 13
  },
  {
    "slug": "pumps-gauges",
    "name": {
      "ar": "المنافيخ والمقاييس",
      "en": "Pumps & Gauges"
    },
    "count": 4
  },
  {
    "slug": "supports-protectors",
    "name": {
      "ar": "الدعامات والواقيات",
      "en": "Supports & Protectors"
    },
    "count": 20
  },
  {
    "slug": "fitness-training",
    "name": {
      "ar": "اللياقة والتمارين",
      "en": "Fitness & Training"
    },
    "count": 17
  },
  {
    "slug": "weights-strength",
    "name": {
      "ar": "الأوزان والقوة",
      "en": "Weights & Strength"
    },
    "count": 7
  },
  {
    "slug": "team-sports",
    "name": {
      "ar": "معدات الفرق الرياضية",
      "en": "Team-Sports Equipment"
    },
    "count": 11
  },
  {
    "slug": "massage-recovery",
    "name": {
      "ar": "المساج والتعافي",
      "en": "Massage & Recovery"
    },
    "count": 2
  },
  {
    "slug": "apparel-footwear-bags",
    "name": {
      "ar": "الملابس والأحذية والحقائب",
      "en": "Apparel, Footwear & Bags"
    },
    "count": 5
  }
];

export const products: Product[] = [
  {
    "id": "P001",
    "slug": "football-01",
    "category": "footballs",
    "sub": "football",
    "name": {
      "ar": "كرة قدم",
      "en": "Football"
    },
    "variant": "ACENTEC, white/blue",
    "priceOMR": 23.0,
    "count": 1,
    "code": "4900",
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/footballs/football-01-mobile.jpg",
      "tablet": "/images/products/footballs/football-01-tablet.jpg",
      "desktop": "/images/products/footballs/football-01-desktop.jpg"
    },
    "alt": {
      "ar": "كرة قدم — ACENTEC, white/blue",
      "en": "Football — ACENTEC, white/blue"
    }
  },
  {
    "id": "P002",
    "slug": "football-02",
    "category": "footballs",
    "sub": "football",
    "name": {
      "ar": "كرة قدم",
      "en": "Football"
    },
    "variant": "AFC Asian Qualifiers",
    "priceOMR": 32.0,
    "count": 1,
    "code": "5000",
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/footballs/football-02-mobile.jpg",
      "tablet": "/images/products/footballs/football-02-tablet.jpg",
      "desktop": "/images/products/footballs/football-02-desktop.jpg"
    },
    "alt": {
      "ar": "كرة قدم — AFC Asian Qualifiers",
      "en": "Football — AFC Asian Qualifiers"
    }
  },
  {
    "id": "P003",
    "slug": "football-03",
    "category": "footballs",
    "sub": "football",
    "name": {
      "ar": "كرة قدم",
      "en": "Football"
    },
    "variant": "white/pink/black",
    "priceOMR": 3.5,
    "count": 1,
    "code": null,
    "size": "5",
    "note": null,
    "images": {
      "mobile": "/images/products/footballs/football-03-mobile.jpg",
      "tablet": "/images/products/footballs/football-03-tablet.jpg",
      "desktop": "/images/products/footballs/football-03-desktop.jpg"
    },
    "alt": {
      "ar": "كرة قدم — white/pink/black",
      "en": "Football — white/pink/black"
    },
    "specs": [
      {
        "kind": "size",
        "value": "Size 5",
        "source": "tag"
      }
    ]
  },
  {
    "id": "P004",
    "slug": "football-04",
    "category": "footballs",
    "sub": "football",
    "name": {
      "ar": "كرة قدم",
      "en": "Football"
    },
    "variant": "white/blue/yellow",
    "priceOMR": 3.5,
    "count": 1,
    "code": null,
    "size": "5",
    "note": null,
    "images": {
      "mobile": "/images/products/footballs/football-04-mobile.jpg",
      "tablet": "/images/products/footballs/football-04-tablet.jpg",
      "desktop": "/images/products/footballs/football-04-desktop.jpg"
    },
    "alt": {
      "ar": "كرة قدم — white/blue/yellow",
      "en": "Football — white/blue/yellow"
    },
    "specs": [
      {
        "kind": "size",
        "value": "Size 5",
        "source": "tag"
      }
    ]
  },
  {
    "id": "P005",
    "slug": "football-05",
    "category": "footballs",
    "sub": "football",
    "name": {
      "ar": "كرة قدم",
      "en": "Football"
    },
    "variant": "white/blue/pink/green",
    "priceOMR": 3.5,
    "count": 1,
    "code": null,
    "size": "5",
    "note": null,
    "images": {
      "mobile": "/images/products/footballs/football-05-mobile.jpg",
      "tablet": "/images/products/footballs/football-05-tablet.jpg",
      "desktop": "/images/products/footballs/football-05-desktop.jpg"
    },
    "alt": {
      "ar": "كرة قدم — white/blue/pink/green",
      "en": "Football — white/blue/pink/green"
    },
    "specs": [
      {
        "kind": "size",
        "value": "Size 5",
        "source": "tag"
      }
    ]
  },
  {
    "id": "P006",
    "slug": "football-06",
    "category": "footballs",
    "sub": "football",
    "name": {
      "ar": "كرة قدم",
      "en": "Football"
    },
    "variant": "Vantaggio, orange/white",
    "priceOMR": 5.0,
    "count": 1,
    "code": null,
    "size": "5",
    "note": null,
    "images": {
      "mobile": "/images/products/footballs/football-06-mobile.jpg",
      "tablet": "/images/products/footballs/football-06-tablet.jpg",
      "desktop": "/images/products/footballs/football-06-desktop.jpg"
    },
    "alt": {
      "ar": "كرة قدم — Vantaggio, orange/white",
      "en": "Football — Vantaggio, orange/white"
    },
    "specs": [
      {
        "kind": "size",
        "value": "Size 5",
        "source": "tag"
      }
    ]
  },
  {
    "id": "P007",
    "slug": "football-07",
    "category": "footballs",
    "sub": "football",
    "name": {
      "ar": "كرة قدم",
      "en": "Football"
    },
    "variant": "Molten Vantaggio Official Match Ball, blue",
    "priceOMR": 5.0,
    "count": 1,
    "code": null,
    "size": "5",
    "note": null,
    "images": {
      "mobile": "/images/products/footballs/football-07-mobile.jpg",
      "tablet": "/images/products/footballs/football-07-tablet.jpg",
      "desktop": "/images/products/footballs/football-07-desktop.jpg"
    },
    "alt": {
      "ar": "كرة قدم — Molten Vantaggio Official Match Ball, blue",
      "en": "Football — Molten Vantaggio Official Match Ball, blue"
    },
    "specs": [
      {
        "kind": "size",
        "value": "Size 5",
        "source": "tag"
      }
    ]
  },
  {
    "id": "P008",
    "slug": "football-08",
    "category": "footballs",
    "sub": "football",
    "name": {
      "ar": "كرة قدم",
      "en": "Football"
    },
    "variant": "Molten AFC Champions League, gold",
    "priceOMR": 5.0,
    "count": 1,
    "code": null,
    "size": "5",
    "note": null,
    "images": {
      "mobile": "/images/products/footballs/football-08-mobile.jpg",
      "tablet": "/images/products/footballs/football-08-tablet.jpg",
      "desktop": "/images/products/footballs/football-08-desktop.jpg"
    },
    "alt": {
      "ar": "كرة قدم — Molten AFC Champions League, gold",
      "en": "Football — Molten AFC Champions League, gold"
    },
    "specs": [
      {
        "kind": "size",
        "value": "Size 5",
        "source": "tag"
      }
    ]
  },
  {
    "id": "P009",
    "slug": "football-09",
    "category": "footballs",
    "sub": "football",
    "name": {
      "ar": "كرة قدم",
      "en": "Football"
    },
    "variant": "Molten AFC 5000, blue",
    "priceOMR": 5.0,
    "count": 1,
    "code": null,
    "size": "5",
    "note": null,
    "images": {
      "mobile": "/images/products/footballs/football-09-mobile.jpg",
      "tablet": "/images/products/footballs/football-09-tablet.jpg",
      "desktop": "/images/products/footballs/football-09-desktop.jpg"
    },
    "alt": {
      "ar": "كرة قدم — Molten AFC 5000, blue",
      "en": "Football — Molten AFC 5000, blue"
    },
    "specs": [
      {
        "kind": "size",
        "value": "Size 5",
        "source": "tag"
      }
    ]
  },
  {
    "id": "P010",
    "slug": "football-10",
    "category": "footballs",
    "sub": "football",
    "name": {
      "ar": "كرة قدم",
      "en": "Football"
    },
    "variant": "Molten, blue/white",
    "priceOMR": 7.0,
    "count": 1,
    "code": null,
    "size": "5",
    "note": null,
    "images": {
      "mobile": "/images/products/footballs/football-10-mobile.jpg",
      "tablet": "/images/products/footballs/football-10-tablet.jpg",
      "desktop": "/images/products/footballs/football-10-desktop.jpg"
    },
    "alt": {
      "ar": "كرة قدم — Molten, blue/white",
      "en": "Football — Molten, blue/white"
    },
    "specs": [
      {
        "kind": "size",
        "value": "Size 5",
        "source": "tag"
      }
    ]
  },
  {
    "id": "P011",
    "slug": "football-11",
    "category": "footballs",
    "sub": "football",
    "name": {
      "ar": "كرة قدم",
      "en": "Football"
    },
    "variant": "Molten Vantaggio, blue/white",
    "priceOMR": 7.0,
    "count": 1,
    "code": null,
    "size": "5",
    "note": null,
    "images": {
      "mobile": "/images/products/footballs/football-11-mobile.jpg",
      "tablet": "/images/products/footballs/football-11-tablet.jpg",
      "desktop": "/images/products/footballs/football-11-desktop.jpg"
    },
    "alt": {
      "ar": "كرة قدم — Molten Vantaggio, blue/white",
      "en": "Football — Molten Vantaggio, blue/white"
    },
    "specs": [
      {
        "kind": "size",
        "value": "Size 5",
        "source": "tag"
      }
    ]
  },
  {
    "id": "P012",
    "slug": "football-12",
    "category": "footballs",
    "sub": "football",
    "name": {
      "ar": "كرة قدم",
      "en": "Football"
    },
    "variant": "Molten Vantaggio, red/white",
    "priceOMR": 7.0,
    "count": 1,
    "code": null,
    "size": "5",
    "note": null,
    "images": {
      "mobile": "/images/products/footballs/football-12-mobile.jpg",
      "tablet": "/images/products/footballs/football-12-tablet.jpg",
      "desktop": "/images/products/footballs/football-12-desktop.jpg"
    },
    "alt": {
      "ar": "كرة قدم — Molten Vantaggio, red/white",
      "en": "Football — Molten Vantaggio, red/white"
    },
    "specs": [
      {
        "kind": "size",
        "value": "Size 5",
        "source": "tag"
      }
    ]
  },
  {
    "id": "P013",
    "slug": "football-13",
    "category": "footballs",
    "sub": "football",
    "name": {
      "ar": "كرة قدم",
      "en": "Football"
    },
    "variant": "Molten Vantaggio, yellow/black",
    "priceOMR": 7.0,
    "count": 1,
    "code": null,
    "size": "5",
    "note": null,
    "images": {
      "mobile": "/images/products/footballs/football-13-mobile.jpg",
      "tablet": "/images/products/footballs/football-13-tablet.jpg",
      "desktop": "/images/products/footballs/football-13-desktop.jpg"
    },
    "alt": {
      "ar": "كرة قدم — Molten Vantaggio, yellow/black",
      "en": "Football — Molten Vantaggio, yellow/black"
    },
    "specs": [
      {
        "kind": "size",
        "value": "Size 5",
        "source": "tag"
      }
    ]
  },
  {
    "id": "P014",
    "slug": "ball-pressure-gauge-01",
    "category": "pumps-gauges",
    "sub": "gauge",
    "name": {
      "ar": "مقياس ضغط الكور",
      "en": "Ball pressure gauge"
    },
    "variant": "",
    "priceOMR": 2.5,
    "count": 1,
    "code": "MK-872",
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/pumps-gauges/ball-pressure-gauge-01-mobile.jpg",
      "tablet": "/images/products/pumps-gauges/ball-pressure-gauge-01-tablet.jpg",
      "desktop": "/images/products/pumps-gauges/ball-pressure-gauge-01-desktop.jpg"
    },
    "alt": {
      "ar": "مقياس ضغط الكور",
      "en": "Ball pressure gauge"
    }
  },
  {
    "id": "P015",
    "slug": "electric-pump-01",
    "category": "pumps-gauges",
    "sub": "pump",
    "name": {
      "ar": "منفاخ كهربائي",
      "en": "Electric pump"
    },
    "variant": "",
    "priceOMR": 15.0,
    "count": 1,
    "code": "CM-0830",
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/pumps-gauges/electric-pump-01-mobile.jpg",
      "tablet": "/images/products/pumps-gauges/electric-pump-01-tablet.jpg",
      "desktop": "/images/products/pumps-gauges/electric-pump-01-desktop.jpg"
    },
    "alt": {
      "ar": "منفاخ كهربائي",
      "en": "Electric pump"
    }
  },
  {
    "id": "P016",
    "slug": "hand-pump-01",
    "category": "pumps-gauges",
    "sub": "pump",
    "name": {
      "ar": "منفاخ يدوي",
      "en": "Hand pump"
    },
    "variant": "NQ3011",
    "priceOMR": 3.0,
    "count": 1,
    "code": "NQ3011",
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/pumps-gauges/hand-pump-01-mobile.jpg",
      "tablet": "/images/products/pumps-gauges/hand-pump-01-tablet.jpg",
      "desktop": "/images/products/pumps-gauges/hand-pump-01-desktop.jpg"
    },
    "alt": {
      "ar": "منفاخ يدوي — NQ3011",
      "en": "Hand pump — NQ3011"
    },
    "specs": [
      {
        "kind": "height",
        "value": "43 cm",
        "source": "printed arrow on photo"
      }
    ]
  },
  {
    "id": "P017",
    "slug": "hand-pump-02",
    "category": "pumps-gauges",
    "sub": "pump",
    "name": {
      "ar": "منفاخ يدوي",
      "en": "Hand pump"
    },
    "variant": "NQ032",
    "priceOMR": 3.0,
    "count": 1,
    "code": "NQ032",
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/pumps-gauges/hand-pump-02-mobile.jpg",
      "tablet": "/images/products/pumps-gauges/hand-pump-02-tablet.jpg",
      "desktop": "/images/products/pumps-gauges/hand-pump-02-desktop.jpg"
    },
    "alt": {
      "ar": "منفاخ يدوي — NQ032",
      "en": "Hand pump — NQ032"
    },
    "specs": [
      {
        "kind": "height",
        "value": "34 cm",
        "source": "printed arrow on photo"
      }
    ]
  },
  {
    "id": "P018",
    "slug": "finger-support-01",
    "category": "supports-protectors",
    "sub": "finger",
    "name": {
      "ar": "دعامة الإصبع",
      "en": "Finger support"
    },
    "variant": "thumb splint, beige",
    "priceOMR": 1.5,
    "count": 1,
    "code": "8372",
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/supports-protectors/finger-support-01-mobile.jpg",
      "tablet": "/images/products/supports-protectors/finger-support-01-tablet.jpg",
      "desktop": "/images/products/supports-protectors/finger-support-01-desktop.jpg"
    },
    "alt": {
      "ar": "دعامة الإصبع — thumb splint, beige",
      "en": "Finger support — thumb splint, beige"
    }
  },
  {
    "id": "P019",
    "slug": "finger-supports-01",
    "category": "supports-protectors",
    "sub": "finger",
    "name": {
      "ar": "دعامة الأصابع",
      "en": "Finger supports"
    },
    "variant": "blue, pack of 10",
    "priceOMR": 1.5,
    "count": 10,
    "code": "NH735",
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/supports-protectors/finger-supports-01-mobile.jpg",
      "tablet": "/images/products/supports-protectors/finger-supports-01-tablet.jpg",
      "desktop": "/images/products/supports-protectors/finger-supports-01-desktop.jpg"
    },
    "alt": {
      "ar": "دعامة الأصابع — blue, pack of 10",
      "en": "Finger supports — blue, pack of 10"
    }
  },
  {
    "id": "P020",
    "slug": "knee-support-01",
    "category": "supports-protectors",
    "sub": "knee",
    "name": {
      "ar": "دعامة الركبة",
      "en": "Knee support"
    },
    "variant": "spring-stabiliser, black",
    "priceOMR": 3.5,
    "count": 2,
    "code": "PRO-3011",
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/supports-protectors/knee-support-01-mobile.jpg",
      "tablet": "/images/products/supports-protectors/knee-support-01-tablet.jpg",
      "desktop": "/images/products/supports-protectors/knee-support-01-desktop.jpg"
    },
    "alt": {
      "ar": "دعامة الركبة — spring-stabiliser, black",
      "en": "Knee support — spring-stabiliser, black"
    }
  },
  {
    "id": "P021",
    "slug": "knee-support-02",
    "category": "supports-protectors",
    "sub": "knee",
    "name": {
      "ar": "دعامة الركبة",
      "en": "Knee support"
    },
    "variant": "padded, black",
    "priceOMR": 2.0,
    "count": 2,
    "code": "PRO-7791",
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/supports-protectors/knee-support-02-mobile.jpg",
      "tablet": "/images/products/supports-protectors/knee-support-02-tablet.jpg",
      "desktop": "/images/products/supports-protectors/knee-support-02-desktop.jpg"
    },
    "alt": {
      "ar": "دعامة الركبة — padded, black",
      "en": "Knee support — padded, black"
    }
  },
  {
    "id": "P022",
    "slug": "knee-support-03",
    "category": "supports-protectors",
    "sub": "knee",
    "name": {
      "ar": "دعامة الركبة",
      "en": "Knee support"
    },
    "variant": "blue sleeve",
    "priceOMR": 1.5,
    "count": 2,
    "code": "XS136",
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/supports-protectors/knee-support-03-mobile.jpg",
      "tablet": "/images/products/supports-protectors/knee-support-03-tablet.jpg",
      "desktop": "/images/products/supports-protectors/knee-support-03-desktop.jpg"
    },
    "alt": {
      "ar": "دعامة الركبة — blue sleeve",
      "en": "Knee support — blue sleeve"
    }
  },
  {
    "id": "P023",
    "slug": "knee-support-04",
    "category": "supports-protectors",
    "sub": "knee",
    "name": {
      "ar": "دعامة الركبة",
      "en": "Knee support"
    },
    "variant": "padded, black/white",
    "priceOMR": 2.5,
    "count": 2,
    "code": "NH251",
    "size": "S-M-L",
    "note": null,
    "images": {
      "mobile": "/images/products/supports-protectors/knee-support-04-mobile.jpg",
      "tablet": "/images/products/supports-protectors/knee-support-04-tablet.jpg",
      "desktop": "/images/products/supports-protectors/knee-support-04-desktop.jpg"
    },
    "alt": {
      "ar": "دعامة الركبة — padded, black/white",
      "en": "Knee support — padded, black/white"
    },
    "specs": [
      {
        "kind": "sizes",
        "value": "S · M · L",
        "source": "pill"
      }
    ]
  },
  {
    "id": "P024",
    "slug": "knee-support-05",
    "category": "supports-protectors",
    "sub": "knee",
    "name": {
      "ar": "دعامة الركبة",
      "en": "Knee support"
    },
    "variant": "patella strap, black",
    "priceOMR": 1.5,
    "count": 1,
    "code": "NH722",
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/supports-protectors/knee-support-05-mobile.jpg",
      "tablet": "/images/products/supports-protectors/knee-support-05-tablet.jpg",
      "desktop": "/images/products/supports-protectors/knee-support-05-desktop.jpg"
    },
    "alt": {
      "ar": "دعامة الركبة — patella strap, black",
      "en": "Knee support — patella strap, black"
    }
  },
  {
    "id": "P025",
    "slug": "foot-support-01",
    "category": "supports-protectors",
    "sub": "foot",
    "name": {
      "ar": "دعامة القدم",
      "en": "Foot support"
    },
    "variant": "blue/black sleeve",
    "priceOMR": 1.5,
    "count": 2,
    "code": "XS138",
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/supports-protectors/foot-support-01-mobile.jpg",
      "tablet": "/images/products/supports-protectors/foot-support-01-tablet.jpg",
      "desktop": "/images/products/supports-protectors/foot-support-01-desktop.jpg"
    },
    "alt": {
      "ar": "دعامة القدم — blue/black sleeve",
      "en": "Foot support — blue/black sleeve"
    }
  },
  {
    "id": "P026",
    "slug": "elbow-support-01",
    "category": "supports-protectors",
    "sub": "elbow",
    "name": {
      "ar": "دعامة المرفق",
      "en": "Elbow support"
    },
    "variant": "blue/black sleeve",
    "priceOMR": 1.5,
    "count": 2,
    "code": "XS132",
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/supports-protectors/elbow-support-01-mobile.jpg",
      "tablet": "/images/products/supports-protectors/elbow-support-01-tablet.jpg",
      "desktop": "/images/products/supports-protectors/elbow-support-01-desktop.jpg"
    },
    "alt": {
      "ar": "دعامة المرفق — blue/black sleeve",
      "en": "Elbow support — blue/black sleeve"
    }
  },
  {
    "id": "P027",
    "slug": "elbow-support-02",
    "category": "supports-protectors",
    "sub": "elbow",
    "name": {
      "ar": "دعامة المرفق",
      "en": "Elbow support"
    },
    "variant": "strap, black",
    "priceOMR": 2.0,
    "count": 1,
    "code": "LS5756",
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/supports-protectors/elbow-support-02-mobile.jpg",
      "tablet": "/images/products/supports-protectors/elbow-support-02-tablet.jpg",
      "desktop": "/images/products/supports-protectors/elbow-support-02-desktop.jpg"
    },
    "alt": {
      "ar": "دعامة المرفق — strap, black",
      "en": "Elbow support — strap, black"
    }
  },
  {
    "id": "P028",
    "slug": "elbow-support-03",
    "category": "supports-protectors",
    "sub": "elbow",
    "name": {
      "ar": "دعامة المرفق",
      "en": "Elbow support"
    },
    "variant": "padded sleeve, black",
    "priceOMR": 2.0,
    "count": 1,
    "code": "LS5798",
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/supports-protectors/elbow-support-03-mobile.jpg",
      "tablet": "/images/products/supports-protectors/elbow-support-03-tablet.jpg",
      "desktop": "/images/products/supports-protectors/elbow-support-03-desktop.jpg"
    },
    "alt": {
      "ar": "دعامة المرفق — padded sleeve, black",
      "en": "Elbow support — padded sleeve, black"
    }
  },
  {
    "id": "P029",
    "slug": "wrist-support-01",
    "category": "supports-protectors",
    "sub": "wrist",
    "name": {
      "ar": "دعامة المعصم",
      "en": "Wrist support"
    },
    "variant": "grey/orange wrap",
    "priceOMR": 2.0,
    "count": 1,
    "code": "LS5632",
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/supports-protectors/wrist-support-01-mobile.jpg",
      "tablet": "/images/products/supports-protectors/wrist-support-01-tablet.jpg",
      "desktop": "/images/products/supports-protectors/wrist-support-01-desktop.jpg"
    },
    "alt": {
      "ar": "دعامة المعصم — grey/orange wrap",
      "en": "Wrist support — grey/orange wrap"
    }
  },
  {
    "id": "P030",
    "slug": "wrist-support-02",
    "category": "supports-protectors",
    "sub": "wrist",
    "name": {
      "ar": "دعامة المعصم",
      "en": "Wrist support"
    },
    "variant": "grey wrap",
    "priceOMR": 1.5,
    "count": 1,
    "code": "LS5671",
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/supports-protectors/wrist-support-02-mobile.jpg",
      "tablet": "/images/products/supports-protectors/wrist-support-02-tablet.jpg",
      "desktop": "/images/products/supports-protectors/wrist-support-02-desktop.jpg"
    },
    "alt": {
      "ar": "دعامة المعصم — grey wrap",
      "en": "Wrist support — grey wrap"
    }
  },
  {
    "id": "P031",
    "slug": "wrist-support-03",
    "category": "supports-protectors",
    "sub": "wrist",
    "name": {
      "ar": "دعامة المعصم",
      "en": "Wrist support"
    },
    "variant": "blue palm sleeves",
    "priceOMR": 1.5,
    "count": 2,
    "code": "NH751",
    "size": null,
    "note": "Instagram label on the original post: \"AI content\"",
    "images": {
      "mobile": "/images/products/supports-protectors/wrist-support-03-mobile.jpg",
      "tablet": "/images/products/supports-protectors/wrist-support-03-tablet.jpg",
      "desktop": "/images/products/supports-protectors/wrist-support-03-desktop.jpg"
    },
    "alt": {
      "ar": "دعامة المعصم — blue palm sleeves",
      "en": "Wrist support — blue palm sleeves"
    }
  },
  {
    "id": "P032",
    "slug": "wrist-support-04",
    "category": "supports-protectors",
    "sub": "wrist",
    "name": {
      "ar": "دعامة المعصم",
      "en": "Wrist support"
    },
    "variant": "black wrap",
    "priceOMR": 1.5,
    "count": 1,
    "code": "NH703",
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/supports-protectors/wrist-support-04-mobile.jpg",
      "tablet": "/images/products/supports-protectors/wrist-support-04-tablet.jpg",
      "desktop": "/images/products/supports-protectors/wrist-support-04-desktop.jpg"
    },
    "alt": {
      "ar": "دعامة المعصم — black wrap",
      "en": "Wrist support — black wrap"
    }
  },
  {
    "id": "P033",
    "slug": "wrist-support-05",
    "category": "supports-protectors",
    "sub": "wrist",
    "name": {
      "ar": "دعامة المعصم",
      "en": "Wrist support"
    },
    "variant": "beige sleeve",
    "priceOMR": 1.0,
    "count": 1,
    "code": "NH211",
    "size": "S-M-L",
    "note": null,
    "images": {
      "mobile": "/images/products/supports-protectors/wrist-support-05-mobile.jpg",
      "tablet": "/images/products/supports-protectors/wrist-support-05-tablet.jpg",
      "desktop": "/images/products/supports-protectors/wrist-support-05-desktop.jpg"
    },
    "alt": {
      "ar": "دعامة المعصم — beige sleeve",
      "en": "Wrist support — beige sleeve"
    },
    "specs": [
      {
        "kind": "sizes",
        "value": "S · M · L",
        "source": "pill"
      }
    ]
  },
  {
    "id": "P034",
    "slug": "shoulder-support-01",
    "category": "supports-protectors",
    "sub": "shoulder",
    "name": {
      "ar": "دعامة الكتف",
      "en": "Shoulder support"
    },
    "variant": "double shoulder, black",
    "priceOMR": 4.0,
    "count": 1,
    "code": "NH746",
    "size": "M-L-XL",
    "note": null,
    "images": {
      "mobile": "/images/products/supports-protectors/shoulder-support-01-mobile.jpg",
      "tablet": "/images/products/supports-protectors/shoulder-support-01-tablet.jpg",
      "desktop": "/images/products/supports-protectors/shoulder-support-01-desktop.jpg"
    },
    "alt": {
      "ar": "دعامة الكتف — double shoulder, black",
      "en": "Shoulder support — double shoulder, black"
    },
    "specs": [
      {
        "kind": "sizes",
        "value": "M · L · XL",
        "source": "pill"
      }
    ]
  },
  {
    "id": "P035",
    "slug": "shoulder-support-02",
    "category": "supports-protectors",
    "sub": "shoulder",
    "name": {
      "ar": "دعامة الكتف",
      "en": "Shoulder support"
    },
    "variant": "single shoulder, black",
    "priceOMR": 3.0,
    "count": 1,
    "code": "NH745",
    "size": "M-L-XL",
    "note": null,
    "images": {
      "mobile": "/images/products/supports-protectors/shoulder-support-02-mobile.jpg",
      "tablet": "/images/products/supports-protectors/shoulder-support-02-tablet.jpg",
      "desktop": "/images/products/supports-protectors/shoulder-support-02-desktop.jpg"
    },
    "alt": {
      "ar": "دعامة الكتف — single shoulder, black",
      "en": "Shoulder support — single shoulder, black"
    },
    "specs": [
      {
        "kind": "sizes",
        "value": "M · L · XL",
        "source": "pill"
      }
    ]
  },
  {
    "id": "P036",
    "slug": "leg-support-01",
    "category": "supports-protectors",
    "sub": "leg",
    "name": {
      "ar": "دعامة الساق",
      "en": "Leg support"
    },
    "variant": "beige sleeve",
    "priceOMR": 1.5,
    "count": 1,
    "code": "NH266",
    "size": "S-M-L",
    "note": null,
    "images": {
      "mobile": "/images/products/supports-protectors/leg-support-01-mobile.jpg",
      "tablet": "/images/products/supports-protectors/leg-support-01-tablet.jpg",
      "desktop": "/images/products/supports-protectors/leg-support-01-desktop.jpg"
    },
    "alt": {
      "ar": "دعامة الساق — beige sleeve",
      "en": "Leg support — beige sleeve"
    },
    "specs": [
      {
        "kind": "sizes",
        "value": "S · M · L",
        "source": "pill"
      }
    ]
  },
  {
    "id": "P037",
    "slug": "nose-guard-mask-01",
    "category": "supports-protectors",
    "sub": "face",
    "name": {
      "ar": "قناع واقي الأنف",
      "en": "Nose-guard mask"
    },
    "variant": "black",
    "priceOMR": 5.0,
    "count": 1,
    "code": "CM-S099",
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/supports-protectors/nose-guard-mask-01-mobile.jpg",
      "tablet": "/images/products/supports-protectors/nose-guard-mask-01-tablet.jpg",
      "desktop": "/images/products/supports-protectors/nose-guard-mask-01-desktop.jpg"
    },
    "alt": {
      "ar": "قناع واقي الأنف — black",
      "en": "Nose-guard mask — black"
    }
  },
  {
    "id": "P038",
    "slug": "resistance-band-01",
    "category": "fitness-training",
    "sub": "bands",
    "name": {
      "ar": "شريط التقوية",
      "en": "Resistance band"
    },
    "variant": "XL, grey",
    "priceOMR": 1.5,
    "count": 1,
    "code": "LS3204",
    "size": "XL",
    "note": null,
    "images": {
      "mobile": "/images/products/fitness-training/resistance-band-01-mobile.jpg",
      "tablet": "/images/products/fitness-training/resistance-band-01-tablet.jpg",
      "desktop": "/images/products/fitness-training/resistance-band-01-desktop.jpg"
    },
    "alt": {
      "ar": "شريط التقوية — XL, grey",
      "en": "Resistance band — XL, grey"
    },
    "specs": [
      {
        "kind": "size",
        "value": "XL",
        "source": "tag"
      }
    ]
  },
  {
    "id": "P039",
    "slug": "resistance-band-02",
    "category": "fitness-training",
    "sub": "bands",
    "name": {
      "ar": "شريط التقوية",
      "en": "Resistance band"
    },
    "variant": "L, blue",
    "priceOMR": 1.5,
    "count": 1,
    "code": "LS3204",
    "size": "L",
    "note": null,
    "images": {
      "mobile": "/images/products/fitness-training/resistance-band-02-mobile.jpg",
      "tablet": "/images/products/fitness-training/resistance-band-02-tablet.jpg",
      "desktop": "/images/products/fitness-training/resistance-band-02-desktop.jpg"
    },
    "alt": {
      "ar": "شريط التقوية — L, blue",
      "en": "Resistance band — L, blue"
    },
    "specs": [
      {
        "kind": "size",
        "value": "L",
        "source": "tag"
      }
    ]
  },
  {
    "id": "P040",
    "slug": "resistance-band-03",
    "category": "fitness-training",
    "sub": "bands",
    "name": {
      "ar": "شريط التقوية",
      "en": "Resistance band"
    },
    "variant": "M, green",
    "priceOMR": 1.5,
    "count": 1,
    "code": "LS3204",
    "size": "M",
    "note": null,
    "images": {
      "mobile": "/images/products/fitness-training/resistance-band-03-mobile.jpg",
      "tablet": "/images/products/fitness-training/resistance-band-03-tablet.jpg",
      "desktop": "/images/products/fitness-training/resistance-band-03-desktop.jpg"
    },
    "alt": {
      "ar": "شريط التقوية — M, green",
      "en": "Resistance band — M, green"
    },
    "specs": [
      {
        "kind": "size",
        "value": "M",
        "source": "tag"
      }
    ]
  },
  {
    "id": "P041",
    "slug": "resistance-band-04",
    "category": "fitness-training",
    "sub": "bands",
    "name": {
      "ar": "شريط التقوية",
      "en": "Resistance band"
    },
    "variant": "S, pink",
    "priceOMR": 1.5,
    "count": 1,
    "code": "LS3204",
    "size": "S",
    "note": null,
    "images": {
      "mobile": "/images/products/fitness-training/resistance-band-04-mobile.jpg",
      "tablet": "/images/products/fitness-training/resistance-band-04-tablet.jpg",
      "desktop": "/images/products/fitness-training/resistance-band-04-desktop.jpg"
    },
    "alt": {
      "ar": "شريط التقوية — S, pink",
      "en": "Resistance band — S, pink"
    },
    "specs": [
      {
        "kind": "size",
        "value": "S",
        "source": "tag"
      }
    ]
  },
  {
    "id": "P042",
    "slug": "jump-training-belt-01",
    "category": "fitness-training",
    "sub": "cardio",
    "name": {
      "ar": "حزام تمارين القفز",
      "en": "Jump-training belt"
    },
    "variant": "",
    "priceOMR": 5.0,
    "count": 1,
    "code": null,
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/fitness-training/jump-training-belt-01-mobile.jpg",
      "tablet": "/images/products/fitness-training/jump-training-belt-01-tablet.jpg",
      "desktop": "/images/products/fitness-training/jump-training-belt-01-desktop.jpg"
    },
    "alt": {
      "ar": "حزام تمارين القفز",
      "en": "Jump-training belt"
    }
  },
  {
    "id": "P043",
    "slug": "skipping-rope-01",
    "category": "fitness-training",
    "sub": "cardio",
    "name": {
      "ar": "حبل نط",
      "en": "Skipping rope"
    },
    "variant": "",
    "priceOMR": 1.0,
    "count": 1,
    "code": "855",
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/fitness-training/skipping-rope-01-mobile.jpg",
      "tablet": "/images/products/fitness-training/skipping-rope-01-tablet.jpg",
      "desktop": "/images/products/fitness-training/skipping-rope-01-desktop.jpg"
    },
    "alt": {
      "ar": "حبل نط",
      "en": "Skipping rope"
    }
  },
  {
    "id": "P044",
    "slug": "foldable-trampoline-01",
    "category": "fitness-training",
    "sub": "cardio",
    "name": {
      "ar": "ترامبولين قابل للطي",
      "en": "Foldable trampoline"
    },
    "variant": "",
    "priceOMR": 20.0,
    "count": 1,
    "code": null,
    "size": "100 CM",
    "note": null,
    "images": {
      "mobile": "/images/products/fitness-training/foldable-trampoline-01-mobile.jpg",
      "tablet": "/images/products/fitness-training/foldable-trampoline-01-tablet.jpg",
      "desktop": "/images/products/fitness-training/foldable-trampoline-01-desktop.jpg"
    },
    "alt": {
      "ar": "ترامبولين قابل للطي",
      "en": "Foldable trampoline"
    },
    "specs": [
      {
        "kind": "size",
        "value": "100 cm",
        "source": "pill"
      }
    ]
  },
  {
    "id": "P045",
    "slug": "trampoline-01",
    "category": "fitness-training",
    "sub": "cardio",
    "name": {
      "ar": "ترامبولين",
      "en": "Trampoline"
    },
    "variant": "with handlebar",
    "priceOMR": 35.0,
    "count": 1,
    "code": null,
    "size": "115 CM",
    "note": null,
    "images": {
      "mobile": "/images/products/fitness-training/trampoline-01-mobile.jpg",
      "tablet": "/images/products/fitness-training/trampoline-01-tablet.jpg",
      "desktop": "/images/products/fitness-training/trampoline-01-desktop.jpg"
    },
    "alt": {
      "ar": "ترامبولين — with handlebar",
      "en": "Trampoline — with handlebar"
    },
    "specs": [
      {
        "kind": "size",
        "value": "115 cm",
        "source": "pill"
      }
    ]
  },
  {
    "id": "P046",
    "slug": "exercise-and-rehabilitation-bike-01",
    "category": "fitness-training",
    "sub": "cardio",
    "name": {
      "ar": "دراجة الرياضة والتأهيل",
      "en": "Exercise & rehabilitation bike"
    },
    "variant": "",
    "priceOMR": 12.0,
    "count": 1,
    "code": null,
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/fitness-training/exercise-and-rehabilitation-bike-01-mobile.jpg",
      "tablet": "/images/products/fitness-training/exercise-and-rehabilitation-bike-01-tablet.jpg",
      "desktop": "/images/products/fitness-training/exercise-and-rehabilitation-bike-01-desktop.jpg"
    },
    "alt": {
      "ar": "دراجة الرياضة والتأهيل",
      "en": "Exercise & rehabilitation bike"
    }
  },
  {
    "id": "P047",
    "slug": "aerobic-step-01",
    "category": "fitness-training",
    "sub": "cardio",
    "name": {
      "ar": "كرسي ايروبيك",
      "en": "Aerobic step"
    },
    "variant": "",
    "priceOMR": 7.0,
    "count": 1,
    "code": "20142",
    "size": "68x28x15CM",
    "note": null,
    "images": {
      "mobile": "/images/products/fitness-training/aerobic-step-01-mobile.jpg",
      "tablet": "/images/products/fitness-training/aerobic-step-01-tablet.jpg",
      "desktop": "/images/products/fitness-training/aerobic-step-01-desktop.jpg"
    },
    "alt": {
      "ar": "كرسي ايروبيك",
      "en": "Aerobic step"
    },
    "specs": [
      {
        "kind": "dimensions",
        "value": "68 × 28 × 15 cm",
        "source": "pill"
      }
    ]
  },
  {
    "id": "P048",
    "slug": "multi-exercise-device-01",
    "category": "fitness-training",
    "sub": "strength-aids",
    "name": {
      "ar": "جهاز تمارين متعدد",
      "en": "Multi-exercise device"
    },
    "variant": "",
    "priceOMR": 1.5,
    "count": 1,
    "code": "LE10",
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/fitness-training/multi-exercise-device-01-mobile.jpg",
      "tablet": "/images/products/fitness-training/multi-exercise-device-01-tablet.jpg",
      "desktop": "/images/products/fitness-training/multi-exercise-device-01-desktop.jpg"
    },
    "alt": {
      "ar": "جهاز تمارين متعدد",
      "en": "Multi-exercise device"
    }
  },
  {
    "id": "P049",
    "slug": "push-up-stand-01",
    "category": "fitness-training",
    "sub": "strength-aids",
    "name": {
      "ar": "مسند ضغط",
      "en": "Push-up stand"
    },
    "variant": "",
    "priceOMR": 1.5,
    "count": 2,
    "code": "1107",
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/fitness-training/push-up-stand-01-mobile.jpg",
      "tablet": "/images/products/fitness-training/push-up-stand-01-tablet.jpg",
      "desktop": "/images/products/fitness-training/push-up-stand-01-desktop.jpg"
    },
    "alt": {
      "ar": "مسند ضغط",
      "en": "Push-up stand"
    }
  },
  {
    "id": "P050",
    "slug": "abdominal-machine-01",
    "category": "fitness-training",
    "sub": "core",
    "name": {
      "ar": "آلة شد البطن",
      "en": "Abdominal machine"
    },
    "variant": "",
    "priceOMR": 10.0,
    "count": 1,
    "code": "LS9030",
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/fitness-training/abdominal-machine-01-mobile.jpg",
      "tablet": "/images/products/fitness-training/abdominal-machine-01-tablet.jpg",
      "desktop": "/images/products/fitness-training/abdominal-machine-01-desktop.jpg"
    },
    "alt": {
      "ar": "آلة شد البطن",
      "en": "Abdominal machine"
    }
  },
  {
    "id": "P051",
    "slug": "ab-wheel-01",
    "category": "fitness-training",
    "sub": "core",
    "name": {
      "ar": "عجلة شد البطن",
      "en": "Ab wheel"
    },
    "variant": "",
    "priceOMR": 1.5,
    "count": 1,
    "code": "1601",
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/fitness-training/ab-wheel-01-mobile.jpg",
      "tablet": "/images/products/fitness-training/ab-wheel-01-tablet.jpg",
      "desktop": "/images/products/fitness-training/ab-wheel-01-desktop.jpg"
    },
    "alt": {
      "ar": "عجلة شد البطن",
      "en": "Ab wheel"
    }
  },
  {
    "id": "P052",
    "slug": "plank-support-01",
    "category": "fitness-training",
    "sub": "core",
    "name": {
      "ar": "مسند بلانك",
      "en": "Plank support"
    },
    "variant": "",
    "priceOMR": 4.0,
    "count": 1,
    "code": null,
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/fitness-training/plank-support-01-mobile.jpg",
      "tablet": "/images/products/fitness-training/plank-support-01-tablet.jpg",
      "desktop": "/images/products/fitness-training/plank-support-01-desktop.jpg"
    },
    "alt": {
      "ar": "مسند بلانك",
      "en": "Plank support"
    }
  },
  {
    "id": "P053",
    "slug": "balance-ball-01",
    "category": "fitness-training",
    "sub": "balance",
    "name": {
      "ar": "كرة توازن",
      "en": "Balance ball"
    },
    "variant": "blue spiked disc",
    "priceOMR": 3.0,
    "count": 1,
    "code": null,
    "size": "33 CM",
    "note": null,
    "images": {
      "mobile": "/images/products/fitness-training/balance-ball-01-mobile.jpg",
      "tablet": "/images/products/fitness-training/balance-ball-01-tablet.jpg",
      "desktop": "/images/products/fitness-training/balance-ball-01-desktop.jpg"
    },
    "alt": {
      "ar": "كرة توازن — blue spiked disc",
      "en": "Balance ball — blue spiked disc"
    },
    "specs": [
      {
        "kind": "size",
        "value": "33 cm",
        "source": "pill"
      }
    ]
  },
  {
    "id": "P054",
    "slug": "balance-ball-02",
    "category": "fitness-training",
    "sub": "balance",
    "name": {
      "ar": "كرة توازن",
      "en": "Balance ball"
    },
    "variant": "dome with straps",
    "priceOMR": 20.0,
    "count": 1,
    "code": "6368",
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/fitness-training/balance-ball-02-mobile.jpg",
      "tablet": "/images/products/fitness-training/balance-ball-02-tablet.jpg",
      "desktop": "/images/products/fitness-training/balance-ball-02-desktop.jpg"
    },
    "alt": {
      "ar": "كرة توازن — dome with straps",
      "en": "Balance ball — dome with straps"
    }
  },
  {
    "id": "P055",
    "slug": "rehabilitation-sand-weight-01",
    "category": "weights-strength",
    "sub": "weights",
    "name": {
      "ar": "وزن رمل للتأهيل",
      "en": "Rehabilitation sand weight"
    },
    "variant": "",
    "priceOMR": 5.0,
    "count": 2,
    "code": null,
    "size": "2.5KG",
    "note": null,
    "images": {
      "mobile": "/images/products/weights-strength/rehabilitation-sand-weight-01-mobile.jpg",
      "tablet": "/images/products/weights-strength/rehabilitation-sand-weight-01-tablet.jpg",
      "desktop": "/images/products/weights-strength/rehabilitation-sand-weight-01-desktop.jpg"
    },
    "alt": {
      "ar": "وزن رمل للتأهيل",
      "en": "Rehabilitation sand weight"
    },
    "specs": [
      {
        "kind": "weight",
        "value": "2.5 kg",
        "source": "pill"
      }
    ]
  },
  {
    "id": "P056",
    "slug": "hand-grip-strengthener-01",
    "category": "weights-strength",
    "sub": "grip",
    "name": {
      "ar": "قبضة تقوية اليد",
      "en": "Hand grip strengthener"
    },
    "variant": "",
    "priceOMR": 1.5,
    "count": 2,
    "code": "N6317",
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/weights-strength/hand-grip-strengthener-01-mobile.jpg",
      "tablet": "/images/products/weights-strength/hand-grip-strengthener-01-tablet.jpg",
      "desktop": "/images/products/weights-strength/hand-grip-strengthener-01-desktop.jpg"
    },
    "alt": {
      "ar": "قبضة تقوية اليد",
      "en": "Hand grip strengthener"
    }
  },
  {
    "id": "P057",
    "slug": "medicine-ball-01",
    "category": "weights-strength",
    "sub": "weights",
    "name": {
      "ar": "كرة طبية",
      "en": "Medicine ball"
    },
    "variant": "",
    "priceOMR": 8.0,
    "count": 1,
    "code": null,
    "size": "4 KG",
    "note": null,
    "images": {
      "mobile": "/images/products/weights-strength/medicine-ball-01-mobile.jpg",
      "tablet": "/images/products/weights-strength/medicine-ball-01-tablet.jpg",
      "desktop": "/images/products/weights-strength/medicine-ball-01-desktop.jpg"
    },
    "alt": {
      "ar": "كرة طبية",
      "en": "Medicine ball"
    },
    "specs": [
      {
        "kind": "weight",
        "value": "4 kg",
        "source": "pill"
      }
    ]
  },
  {
    "id": "P058",
    "slug": "iron-dumbbell-01",
    "category": "weights-strength",
    "sub": "weights",
    "name": {
      "ar": "دنبل حديد",
      "en": "Iron dumbbell"
    },
    "variant": "",
    "priceOMR": 10.0,
    "count": 1,
    "code": null,
    "size": "10 KG",
    "note": null,
    "images": {
      "mobile": "/images/products/weights-strength/iron-dumbbell-01-mobile.jpg",
      "tablet": "/images/products/weights-strength/iron-dumbbell-01-tablet.jpg",
      "desktop": "/images/products/weights-strength/iron-dumbbell-01-desktop.jpg"
    },
    "alt": {
      "ar": "دنبل حديد",
      "en": "Iron dumbbell"
    },
    "specs": [
      {
        "kind": "weight",
        "value": "10 kg",
        "source": "pill"
      }
    ]
  },
  {
    "id": "P059",
    "slug": "olympic-plate-01",
    "category": "weights-strength",
    "sub": "weights",
    "name": {
      "ar": "قرص أولمبي",
      "en": "Olympic plate"
    },
    "variant": "",
    "priceOMR": 3.0,
    "count": 1,
    "code": null,
    "size": "2.5KG",
    "note": null,
    "images": {
      "mobile": "/images/products/weights-strength/olympic-plate-01-mobile.jpg",
      "tablet": "/images/products/weights-strength/olympic-plate-01-tablet.jpg",
      "desktop": "/images/products/weights-strength/olympic-plate-01-desktop.jpg"
    },
    "alt": {
      "ar": "قرص أولمبي",
      "en": "Olympic plate"
    },
    "specs": [
      {
        "kind": "weight",
        "value": "2.5 kg",
        "source": "pill"
      }
    ]
  },
  {
    "id": "P060",
    "slug": "weight-plate-01",
    "category": "weights-strength",
    "sub": "weights",
    "name": {
      "ar": "قرص وزن",
      "en": "Weight plate"
    },
    "variant": "",
    "priceOMR": 2.5,
    "count": 1,
    "code": null,
    "size": "2.5 KG",
    "note": null,
    "images": {
      "mobile": "/images/products/weights-strength/weight-plate-01-mobile.jpg",
      "tablet": "/images/products/weights-strength/weight-plate-01-tablet.jpg",
      "desktop": "/images/products/weights-strength/weight-plate-01-desktop.jpg"
    },
    "alt": {
      "ar": "قرص وزن",
      "en": "Weight plate"
    },
    "specs": [
      {
        "kind": "weight",
        "value": "2.5 kg",
        "source": "pill"
      }
    ]
  },
  {
    "id": "P061",
    "slug": "dumbbell-set-in-case-01",
    "category": "weights-strength",
    "sub": "weights",
    "name": {
      "ar": "حقيبة أوزان",
      "en": "Dumbbell set in case"
    },
    "variant": "",
    "priceOMR": 15.0,
    "count": 1,
    "code": null,
    "size": "15 KG",
    "note": null,
    "images": {
      "mobile": "/images/products/weights-strength/dumbbell-set-in-case-01-mobile.jpg",
      "tablet": "/images/products/weights-strength/dumbbell-set-in-case-01-tablet.jpg",
      "desktop": "/images/products/weights-strength/dumbbell-set-in-case-01-desktop.jpg"
    },
    "alt": {
      "ar": "حقيبة أوزان",
      "en": "Dumbbell set in case"
    },
    "specs": [
      {
        "kind": "weight",
        "value": "15 kg",
        "source": "pill"
      }
    ]
  },
  {
    "id": "P062",
    "slug": "foldable-goals-01",
    "category": "team-sports",
    "sub": "goals",
    "name": {
      "ar": "أهداف قابلة للطي",
      "en": "Foldable goals"
    },
    "variant": "",
    "priceOMR": 10.0,
    "count": 2,
    "code": null,
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/team-sports/foldable-goals-01-mobile.jpg",
      "tablet": "/images/products/team-sports/foldable-goals-01-tablet.jpg",
      "desktop": "/images/products/team-sports/foldable-goals-01-desktop.jpg"
    },
    "alt": {
      "ar": "أهداف قابلة للطي",
      "en": "Foldable goals"
    }
  },
  {
    "id": "P063",
    "slug": "iron-goals-01",
    "category": "team-sports",
    "sub": "goals",
    "name": {
      "ar": "أهداف حديد",
      "en": "Iron goals"
    },
    "variant": "",
    "priceOMR": 25.0,
    "count": 2,
    "code": null,
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/team-sports/iron-goals-01-mobile.jpg",
      "tablet": "/images/products/team-sports/iron-goals-01-tablet.jpg",
      "desktop": "/images/products/team-sports/iron-goals-01-desktop.jpg"
    },
    "alt": {
      "ar": "أهداف حديد",
      "en": "Iron goals"
    },
    "specs": [
      {
        "kind": "height",
        "value": "80 cm",
        "source": "printed arrow on photo"
      },
      {
        "kind": "length",
        "value": "120 cm",
        "source": "printed arrow on photo"
      },
      {
        "kind": "depth",
        "value": "55 cm",
        "source": "printed arrow on photo"
      }
    ]
  },
  {
    "id": "P064",
    "slug": "rebound-wall-01",
    "category": "team-sports",
    "sub": "training",
    "name": {
      "ar": "حائط إرتداد",
      "en": "Rebound wall"
    },
    "variant": "",
    "priceOMR": 24.0,
    "count": 1,
    "code": null,
    "size": "100 CM",
    "note": null,
    "images": {
      "mobile": "/images/products/team-sports/rebound-wall-01-mobile.jpg",
      "tablet": "/images/products/team-sports/rebound-wall-01-tablet.jpg",
      "desktop": "/images/products/team-sports/rebound-wall-01-desktop.jpg"
    },
    "alt": {
      "ar": "حائط إرتداد",
      "en": "Rebound wall"
    },
    "specs": [
      {
        "kind": "size",
        "value": "100 cm",
        "source": "pill"
      }
    ]
  },
  {
    "id": "P065",
    "slug": "training-dummy-with-base-01",
    "category": "team-sports",
    "sub": "training",
    "name": {
      "ar": "شاخص مع قاعدة",
      "en": "Training dummy with base"
    },
    "variant": "",
    "priceOMR": 18.0,
    "count": 1,
    "code": null,
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/team-sports/training-dummy-with-base-01-mobile.jpg",
      "tablet": "/images/products/team-sports/training-dummy-with-base-01-tablet.jpg",
      "desktop": "/images/products/team-sports/training-dummy-with-base-01-desktop.jpg"
    },
    "alt": {
      "ar": "شاخص مع قاعدة",
      "en": "Training dummy with base"
    }
  },
  {
    "id": "P066",
    "slug": "training-board-01",
    "category": "team-sports",
    "sub": "training",
    "name": {
      "ar": "سبورة تدريب",
      "en": "Training board"
    },
    "variant": "",
    "priceOMR": 7.0,
    "count": 1,
    "code": null,
    "size": "40x60CM",
    "note": null,
    "images": {
      "mobile": "/images/products/team-sports/training-board-01-mobile.jpg",
      "tablet": "/images/products/team-sports/training-board-01-tablet.jpg",
      "desktop": "/images/products/team-sports/training-board-01-desktop.jpg"
    },
    "alt": {
      "ar": "سبورة تدريب",
      "en": "Training board"
    },
    "specs": [
      {
        "kind": "dimensions",
        "value": "40 × 60 cm",
        "source": "pill"
      }
    ]
  },
  {
    "id": "P067",
    "slug": "scoreboard-01",
    "category": "team-sports",
    "sub": "accessories",
    "name": {
      "ar": "لوحة نتائج",
      "en": "Scoreboard"
    },
    "variant": "",
    "priceOMR": 4.0,
    "count": 1,
    "code": null,
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/team-sports/scoreboard-01-mobile.jpg",
      "tablet": "/images/products/team-sports/scoreboard-01-tablet.jpg",
      "desktop": "/images/products/team-sports/scoreboard-01-desktop.jpg"
    },
    "alt": {
      "ar": "لوحة نتائج",
      "en": "Scoreboard"
    }
  },
  {
    "id": "P068",
    "slug": "stopwatch-01",
    "category": "team-sports",
    "sub": "accessories",
    "name": {
      "ar": "ساعة إيقاف",
      "en": "Stopwatch"
    },
    "variant": "",
    "priceOMR": 5.0,
    "count": 1,
    "code": "FS-830",
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/team-sports/stopwatch-01-mobile.jpg",
      "tablet": "/images/products/team-sports/stopwatch-01-tablet.jpg",
      "desktop": "/images/products/team-sports/stopwatch-01-desktop.jpg"
    },
    "alt": {
      "ar": "ساعة إيقاف",
      "en": "Stopwatch"
    },
    "specs": [
      {
        "kind": "capacity",
        "value": "30 players",
        "source": "printed on post"
      }
    ]
  },
  {
    "id": "P069",
    "slug": "basketball-hoop-01",
    "category": "team-sports",
    "sub": "basketball",
    "name": {
      "ar": "حلقة كرة سلة",
      "en": "Basketball hoop"
    },
    "variant": "",
    "priceOMR": 6.0,
    "count": 1,
    "code": null,
    "size": "45 CM",
    "note": null,
    "images": {
      "mobile": "/images/products/team-sports/basketball-hoop-01-mobile.jpg",
      "tablet": "/images/products/team-sports/basketball-hoop-01-tablet.jpg",
      "desktop": "/images/products/team-sports/basketball-hoop-01-desktop.jpg"
    },
    "alt": {
      "ar": "حلقة كرة سلة",
      "en": "Basketball hoop"
    },
    "specs": [
      {
        "kind": "size",
        "value": "45 cm",
        "source": "pill"
      }
    ]
  },
  {
    "id": "P070",
    "slug": "ball-collection-net-01",
    "category": "team-sports",
    "sub": "ball-storage",
    "name": {
      "ar": "شبك تجميع الكور",
      "en": "Ball collection net"
    },
    "variant": "",
    "priceOMR": 1.0,
    "count": 1,
    "code": null,
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/team-sports/ball-collection-net-01-mobile.jpg",
      "tablet": "/images/products/team-sports/ball-collection-net-01-tablet.jpg",
      "desktop": "/images/products/team-sports/ball-collection-net-01-desktop.jpg"
    },
    "alt": {
      "ar": "شبك تجميع الكور",
      "en": "Ball collection net"
    }
  },
  {
    "id": "P071",
    "slug": "ball-collection-basket-01",
    "category": "team-sports",
    "sub": "ball-storage",
    "name": {
      "ar": "سلة تجميع الكور",
      "en": "Ball collection basket"
    },
    "variant": "",
    "priceOMR": 30.0,
    "count": 1,
    "code": null,
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/team-sports/ball-collection-basket-01-mobile.jpg",
      "tablet": "/images/products/team-sports/ball-collection-basket-01-tablet.jpg",
      "desktop": "/images/products/team-sports/ball-collection-basket-01-desktop.jpg"
    },
    "alt": {
      "ar": "سلة تجميع الكور",
      "en": "Ball collection basket"
    }
  },
  {
    "id": "P072",
    "slug": "ball-collection-bag-01",
    "category": "team-sports",
    "sub": "ball-storage",
    "name": {
      "ar": "حقيبة تجميع الكور",
      "en": "Ball collection bag"
    },
    "variant": "",
    "priceOMR": 3.5,
    "count": 1,
    "code": null,
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/team-sports/ball-collection-bag-01-mobile.jpg",
      "tablet": "/images/products/team-sports/ball-collection-bag-01-tablet.jpg",
      "desktop": "/images/products/team-sports/ball-collection-bag-01-desktop.jpg"
    },
    "alt": {
      "ar": "حقيبة تجميع الكور",
      "en": "Ball collection bag"
    }
  },
  {
    "id": "P073",
    "slug": "massage-device-01",
    "category": "massage-recovery",
    "sub": "massage",
    "name": {
      "ar": "جهاز مساج",
      "en": "Massage device"
    },
    "variant": "",
    "priceOMR": 2.5,
    "count": 1,
    "code": null,
    "size": null,
    "note": null,
    "images": {
      "mobile": "/images/products/massage-recovery/massage-device-01-mobile.jpg",
      "tablet": "/images/products/massage-recovery/massage-device-01-tablet.jpg",
      "desktop": "/images/products/massage-recovery/massage-device-01-desktop.jpg"
    },
    "alt": {
      "ar": "جهاز مساج",
      "en": "Massage device"
    }
  },
  {
    "id": "P074",
    "slug": "massage-roller-01",
    "category": "massage-recovery",
    "sub": "roller",
    "name": {
      "ar": "رول مساج",
      "en": "Massage roller"
    },
    "variant": "",
    "priceOMR": 3.0,
    "count": 1,
    "code": null,
    "size": "45 CM",
    "note": null,
    "images": {
      "mobile": "/images/products/massage-recovery/massage-roller-01-mobile.jpg",
      "tablet": "/images/products/massage-recovery/massage-roller-01-tablet.jpg",
      "desktop": "/images/products/massage-recovery/massage-roller-01-desktop.jpg"
    },
    "alt": {
      "ar": "رول مساج",
      "en": "Massage roller"
    },
    "specs": [
      {
        "kind": "size",
        "value": "45 cm",
        "source": "pill"
      }
    ]
  },
  {
    "id": "P075",
    "slug": "sports-jersey-01",
    "category": "apparel-footwear-bags",
    "sub": "apparel",
    "name": {
      "ar": "فانيلة رياضية",
      "en": "Sports jersey"
    },
    "variant": "red",
    "priceOMR": 4.0,
    "count": 1,
    "code": null,
    "size": "M-6XL",
    "note": null,
    "images": {
      "mobile": "/images/products/apparel-footwear-bags/sports-jersey-01-mobile.jpg",
      "tablet": "/images/products/apparel-footwear-bags/sports-jersey-01-tablet.jpg",
      "desktop": "/images/products/apparel-footwear-bags/sports-jersey-01-desktop.jpg"
    },
    "alt": {
      "ar": "فانيلة رياضية — red",
      "en": "Sports jersey — red"
    },
    "specs": [
      {
        "kind": "sizes",
        "value": "M-6XL",
        "source": "pill"
      }
    ]
  },
  {
    "id": "P076",
    "slug": "sports-kit-01",
    "category": "apparel-footwear-bags",
    "sub": "apparel",
    "name": {
      "ar": "بدلة رياضية",
      "en": "Sports kit"
    },
    "variant": "maroon/white",
    "priceOMR": 3.5,
    "count": 1,
    "code": null,
    "size": "M-2XL",
    "note": null,
    "images": {
      "mobile": "/images/products/apparel-footwear-bags/sports-kit-01-mobile.jpg",
      "tablet": "/images/products/apparel-footwear-bags/sports-kit-01-tablet.jpg",
      "desktop": "/images/products/apparel-footwear-bags/sports-kit-01-desktop.jpg"
    },
    "alt": {
      "ar": "بدلة رياضية — maroon/white",
      "en": "Sports kit — maroon/white"
    },
    "specs": [
      {
        "kind": "sizes",
        "value": "M-2XL",
        "source": "pill"
      }
    ]
  },
  {
    "id": "P077",
    "slug": "body-shaping-shirt-01",
    "category": "apparel-footwear-bags",
    "sub": "apparel",
    "name": {
      "ar": "قميص شد الجسم",
      "en": "Body-shaping shirt"
    },
    "variant": "white and black",
    "priceOMR": 3.5,
    "count": 1,
    "code": null,
    "size": "S-3XL",
    "note": null,
    "images": {
      "mobile": "/images/products/apparel-footwear-bags/body-shaping-shirt-01-mobile.jpg",
      "tablet": "/images/products/apparel-footwear-bags/body-shaping-shirt-01-tablet.jpg",
      "desktop": "/images/products/apparel-footwear-bags/body-shaping-shirt-01-desktop.jpg"
    },
    "alt": {
      "ar": "قميص شد الجسم — white and black",
      "en": "Body-shaping shirt — white and black"
    },
    "specs": [
      {
        "kind": "sizes",
        "value": "S-3XL",
        "source": "pill"
      }
    ]
  },
  {
    "id": "P078",
    "slug": "sports-bag-01",
    "category": "apparel-footwear-bags",
    "sub": "bags",
    "name": {
      "ar": "حقيبة رياضية",
      "en": "Sports bag"
    },
    "variant": "black drawstring",
    "priceOMR": 1.0,
    "count": null,
    "code": null,
    "size": "43x33CM",
    "note": null,
    "images": {
      "mobile": "/images/products/apparel-footwear-bags/sports-bag-01-mobile.jpg",
      "tablet": "/images/products/apparel-footwear-bags/sports-bag-01-tablet.jpg",
      "desktop": "/images/products/apparel-footwear-bags/sports-bag-01-desktop.jpg"
    },
    "alt": {
      "ar": "حقيبة رياضية — black drawstring",
      "en": "Sports bag — black drawstring"
    },
    "specs": [
      {
        "kind": "dimensions",
        "value": "43 × 33 cm",
        "source": "pill"
      }
    ]
  },
  {
    "id": "P079",
    "slug": "walking-shoe-01",
    "category": "apparel-footwear-bags",
    "sub": "footwear",
    "name": {
      "ar": "حذاء مشي",
      "en": "Walking shoe"
    },
    "variant": "brown/black sandal",
    "priceOMR": 9.0,
    "count": null,
    "code": "SS7650",
    "size": "40-45",
    "note": null,
    "images": {
      "mobile": "/images/products/apparel-footwear-bags/walking-shoe-01-mobile.jpg",
      "tablet": "/images/products/apparel-footwear-bags/walking-shoe-01-tablet.jpg",
      "desktop": "/images/products/apparel-footwear-bags/walking-shoe-01-desktop.jpg"
    },
    "alt": {
      "ar": "حذاء مشي — brown/black sandal",
      "en": "Walking shoe — brown/black sandal"
    },
    "specs": [
      {
        "kind": "sizes",
        "value": "40-45",
        "source": "pill"
      }
    ]
  }
];
