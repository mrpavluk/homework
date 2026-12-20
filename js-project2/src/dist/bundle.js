(() => {
  // src/data/items.json
  var items_default = [
    {
      id: 1,
      sku: "YAM-F310-TBS",
      name: "Yamaha F310 Tobacco Sunburst",
      category: "acoustic-guitars",
      categoryLabel: "\u0410\u043A\u0443\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0433\u0438\u0442\u0430\u0440\u044B",
      brand: "Yamaha",
      price: 24900,
      rating: 4.8,
      inStock: true,
      image: "./assets/images/products/item-1-1.jpg",
      description: "\u041F\u043E\u043B\u043D\u043E\u0440\u0430\u0437\u043C\u0435\u0440\u043D\u044B\u0439 \u0434\u0440\u0435\u0434\u043D\u043E\u0443\u0442 \u0441 \u0432\u0435\u0440\u0445\u043D\u0435\u0439 \u0434\u0435\u043A\u043E\u0439 \u0438\u0437 \u0435\u043B\u0438 \u0438 \u044F\u0440\u043A\u0438\u043C \u0441\u0431\u0430\u043B\u0430\u043D\u0441\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u043C \u0442\u0435\u043C\u0431\u0440\u043E\u043C. \u0418\u0434\u0435\u0430\u043B\u0435\u043D \u043A\u0430\u043A \u0434\u043B\u044F \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u044F, \u0442\u0430\u043A \u0438 \u0434\u043B\u044F \u0441\u0442\u0443\u0434\u0438\u0439\u043D\u043E\u0439 \u0437\u0430\u043F\u0438\u0441\u0438.",
      specs: {
        "\u0424\u043E\u0440\u043C\u0430 \u043A\u043E\u0440\u043F\u0443\u0441\u0430": "\u0414\u0440\u0435\u0434\u043D\u043E\u0443\u0442 (Western)",
        "\u0412\u0435\u0440\u0445\u043D\u044F\u044F \u0434\u0435\u043A\u0430": "\u0415\u043B\u044C",
        "\u041D\u0438\u0436\u043D\u044F\u044F \u0434\u0435\u043A\u0430 \u0438 \u043E\u0431\u0435\u0447\u0430\u0439\u043A\u0430": "\u041C\u0435\u0440\u0430\u043D\u0442\u0438",
        \u0413\u0440\u0438\u0444: "\u041D\u0430\u0442\u043E, \u043D\u0430\u043A\u043B\u0430\u0434\u043A\u0430 \u043F\u0430\u043B\u0438\u0441\u0430\u043D\u0434\u0440",
        "\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u043B\u0430\u0434\u043E\u0432": "20",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12 \u043C\u0435\u0441\u044F\u0446\u0435\u0432"
      },
      images: [
        "./assets/images/products/item-1-1.jpg",
        "./assets/images/products/item-1-2.jpg",
        "./assets/images/products/item-1-w3.jpg"
      ]
    },
    {
      id: 2,
      sku: "TAY-214CE-RW",
      name: "Taylor 214ce Rosewood",
      category: "acoustic-guitars",
      categoryLabel: "\u0410\u043A\u0443\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0433\u0438\u0442\u0430\u0440\u044B",
      brand: "Taylor",
      price: 139e3,
      rating: 4.9,
      inStock: true,
      image: "./assets/images/products/item-2-1.jpg",
      description: "\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u0430\u043A\u0443\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0433\u0438\u0442\u0430\u0440\u0430 \u0444\u043E\u0440\u043C\u044B Grand Auditorium \u0441 \u043C\u0430\u0441\u0441\u0438\u0432\u043E\u043C \u0441\u0438\u0442\u0445\u0438\u043D\u0441\u043A\u043E\u0439 \u0435\u043B\u0438, \u0432\u0435\u043D\u0435\u0446\u0438\u0430\u043D\u0441\u043A\u0438\u043C \u0432\u044B\u0440\u0435\u0437\u043E\u043C \u0438 \u0444\u0438\u0440\u043C\u0435\u043D\u043D\u044B\u043C \u043F\u044C\u0435\u0437\u043E\u0434\u0430\u0442\u0447\u0438\u043A\u043E\u043C Expression System 2.",
      specs: {
        "\u0424\u043E\u0440\u043C\u0430 \u043A\u043E\u0440\u043F\u0443\u0441\u0430": "Grand Auditorium \u0441 \u0432\u044B\u0440\u0435\u0437\u043E\u043C",
        "\u0412\u0435\u0440\u0445\u043D\u044F\u044F \u0434\u0435\u043A\u0430": "\u041C\u0430\u0441\u0441\u0438\u0432 \u0441\u0438\u0442\u0445\u0438\u043D\u0441\u043A\u043E\u0439 \u0435\u043B\u0438",
        "\u041D\u0438\u0436\u043D\u044F\u044F \u0434\u0435\u043A\u0430 \u0438 \u043E\u0431\u0435\u0447\u0430\u0439\u043A\u0430": "\u0421\u043B\u043E\u0438\u0441\u0442\u044B\u0439 \u043F\u0430\u043B\u0438\u0441\u0430\u043D\u0434\u0440",
        \u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u0438\u043A\u0430: "Taylor ES2",
        \u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0442\u0430\u0446\u0438\u044F: "\u0424\u0438\u0440\u043C\u0435\u043D\u043D\u044B\u0439 \u0447\u0435\u0445\u043E\u043B Taylor",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "24 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-2-1.jpg",
        "./assets/images/products/item-2-2.jpg"
      ]
    },
    {
      id: 3,
      sku: "FEN-CD60S-NAT",
      name: "Fender CD-60S Natural",
      category: "acoustic-guitars",
      categoryLabel: "\u0410\u043A\u0443\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0433\u0438\u0442\u0430\u0440\u044B",
      brand: "Fender",
      price: 32500,
      rating: 4.7,
      inStock: true,
      image: "./assets/images/products/item-3-1.jpg",
      description: "\u0410\u043A\u0443\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0433\u0438\u0442\u0430\u0440\u0430 \u0441 \u0446\u0435\u043B\u044C\u043D\u043E\u0439 \u0432\u0435\u0440\u0445\u043D\u0435\u0439 \u0434\u0435\u043A\u043E\u0439 \u0438\u0437 \u0435\u043B\u0438 \u0438 \u0443\u0434\u043E\u0431\u043D\u044B\u043C \u043F\u0440\u043E\u0444\u0438\u043B\u0435\u043C \u0433\u0440\u0438\u0444\u0430 Easy-to-Play \u0441\u043E \u0441\u043A\u0440\u0443\u0433\u043B\u0451\u043D\u043D\u044B\u043C\u0438 \u043A\u0440\u0430\u044F\u043C\u0438 \u043D\u0430\u043A\u043B\u0430\u0434\u043A\u0438.",
      specs: {
        "\u0424\u043E\u0440\u043C\u0430 \u043A\u043E\u0440\u043F\u0443\u0441\u0430": "\u0414\u0440\u0435\u0434\u043D\u043E\u0443\u0442",
        "\u0412\u0435\u0440\u0445\u043D\u044F\u044F \u0434\u0435\u043A\u0430": "\u041C\u0430\u0441\u0441\u0438\u0432 \u0435\u043B\u0438",
        "\u041D\u0438\u0436\u043D\u044F\u044F \u0434\u0435\u043A\u0430 \u0438 \u043E\u0431\u0435\u0447\u0430\u0439\u043A\u0430": "\u041A\u0440\u0430\u0441\u043D\u043E\u0435 \u0434\u0435\u0440\u0435\u0432\u043E",
        \u0413\u0440\u0438\u0444: "\u041A\u0440\u0430\u0441\u043D\u043E\u0435 \u0434\u0435\u0440\u0435\u0432\u043E, \u043E\u0440\u0435\u0445",
        \u041C\u0435\u043D\u0437\u0443\u0440\u0430: "643 \u043C\u043C",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12 \u043C\u0435\u0441\u044F\u0446\u0435\u0432"
      },
      images: [
        "./assets/images/products/item-3-1.jpg",
        "./assets/images/products/item-3-3.jpg",
        "./assets/images/products/item-3-w3.jpg"
      ]
    },
    {
      id: 4,
      sku: "COR-E70-OP",
      name: "Cort Earth 70 Open Pore",
      category: "acoustic-guitars",
      categoryLabel: "\u0410\u043A\u0443\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0433\u0438\u0442\u0430\u0440\u044B",
      brand: "Cort",
      price: 27400,
      rating: 4.6,
      inStock: false,
      image: "./assets/images/products/item-4-1.jpg",
      description: "\u041A\u043B\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0434\u0440\u0435\u0434\u043D\u043E\u0443\u0442 \u0441 \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u043C \u043C\u0430\u0442\u043E\u0432\u044B\u043C \u043B\u0430\u043A\u043E\u043C Open Pore \u0434\u043B\u044F \u043C\u0430\u043A\u0441\u0438\u043C\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u0440\u0435\u0437\u043E\u043D\u0430\u043D\u0441\u0430 \u043A\u043E\u0440\u043F\u0443\u0441\u0430 \u0438 \u043B\u0451\u0433\u043A\u043E\u0441\u0442\u0438 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u0430.",
      specs: {
        "\u0424\u043E\u0440\u043C\u0430 \u043A\u043E\u0440\u043F\u0443\u0441\u0430": "\u0414\u0440\u0435\u0434\u043D\u043E\u0443\u0442",
        "\u0412\u0435\u0440\u0445\u043D\u044F\u044F \u0434\u0435\u043A\u0430": "\u041C\u0430\u0441\u0441\u0438\u0432 \u0435\u043B\u0438",
        "\u041D\u0438\u0436\u043D\u044F\u044F \u0434\u0435\u043A\u0430 \u0438 \u043E\u0431\u0435\u0447\u0430\u0439\u043A\u0430": "\u041A\u0440\u0430\u0441\u043D\u043E\u0435 \u0434\u0435\u0440\u0435\u0432\u043E",
        \u041F\u043E\u043A\u0440\u044B\u0442\u0438\u0435: "Open Pore (\u043C\u0430\u0442\u043E\u0432\u043E\u0435)",
        "\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u043B\u0430\u0434\u043E\u0432": "20",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12 \u043C\u0435\u0441\u044F\u0446\u0435\u0432"
      },
      images: [
        "./assets/images/products/item-4-1.jpg",
        "./assets/images/products/item-4-2.jpg",
        "./assets/images/products/item-4-3.jpg"
      ]
    },
    {
      id: 5,
      sku: "FEN-STRAT-HSS",
      name: "Fender Player Stratocaster HSS",
      category: "electric-guitars",
      categoryLabel: "\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u0433\u0438\u0442\u0430\u0440\u044B",
      brand: "Fender",
      price: 98500,
      rating: 4.9,
      inStock: true,
      image: "./assets/images/products/item-5-w1.jpg",
      description: "\u0423\u043D\u0438\u0432\u0435\u0440\u0441\u0430\u043B\u044C\u043D\u0430\u044F \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u0433\u0438\u0442\u0430\u0440\u0430 \u043C\u0435\u043A\u0441\u0438\u043A\u0430\u043D\u0441\u043A\u043E\u0433\u043E \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0430 \u0441 \u0434\u0432\u0443\u043C\u044F \u0441\u0438\u043D\u0433\u043B\u0430\u043C\u0438 Player Series \u0438 \u043C\u043E\u0449\u043D\u044B\u043C \u0431\u0440\u0438\u0434\u0436\u0435\u0432\u044B\u043C \u0445\u0430\u043C\u0431\u0430\u043A\u0435\u0440\u043E\u043C Alnico II.",
      specs: {
        \u041A\u043E\u0440\u043F\u0443\u0441: "\u041E\u043B\u044C\u0445\u0430",
        \u0413\u0440\u0438\u0444: "\u041A\u043B\u0451\u043D, \u043F\u0440\u043E\u0444\u0438\u043B\u044C Modern C",
        \u0417\u0432\u0443\u043A\u043E\u0441\u043D\u0438\u043C\u0430\u0442\u0435\u043B\u0438: "HSS (Alnico V / II)",
        \u0411\u0440\u0438\u0434\u0436: "2-Point Synchronized Tremolo",
        "\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u043B\u0430\u0434\u043E\u0432": "22 Medium Jumbo",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "24 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-5-w1.jpg",
        "./assets/images/products/item-5-w2.jpg",
        "./assets/images/products/item-5-w3.jpg"
      ]
    },
    {
      id: 6,
      sku: "GIB-LP60-STD",
      name: "Gibson Les Paul Standard '60s",
      category: "electric-guitars",
      categoryLabel: "\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u0433\u0438\u0442\u0430\u0440\u044B",
      brand: "Gibson",
      price: 265e3,
      rating: 5,
      inStock: true,
      image: "./assets/images/products/item-6-1.jpg",
      description: "\u041B\u0435\u0433\u0435\u043D\u0434\u0430\u0440\u043D\u044B\u0439 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442 \u0438\u0437 \u043A\u0440\u0430\u0441\u043D\u043E\u0433\u043E \u0434\u0435\u0440\u0435\u0432\u0430 \u0441 \u0442\u043E\u043F\u043E\u043C \u0438\u0437 \u0432\u043E\u043B\u043D\u0438\u0441\u0442\u043E\u0433\u043E \u043A\u043B\u0451\u043D\u0430 \u043A\u043B\u0430\u0441\u0441\u0430 AA, \u0442\u043E\u043D\u043A\u0438\u043C \u0433\u0440\u0438\u0444\u043E\u043C SlimTaper \u0438 \u0434\u0430\u0442\u0447\u0438\u043A\u0430\u043C\u0438 Burstbucker '61.",
      specs: {
        \u041A\u043E\u0440\u043F\u0443\u0441: "\u041C\u0430\u0445\u0430\u0433\u043E\u043D\u0438 + \u0442\u043E\u043F \u0444\u0438\u0433\u0443\u0440\u043D\u044B\u0439 \u043A\u043B\u0451\u043D AA",
        \u0413\u0440\u0438\u0444: "\u041C\u0430\u0445\u0430\u0433\u043E\u043D\u0438, SlimTaper, \u043F\u0430\u043B\u0438\u0441\u0430\u043D\u0434\u0440",
        \u0417\u0432\u0443\u043A\u043E\u0441\u043D\u0438\u043C\u0430\u0442\u0435\u043B\u0438: "2 \xD7 Burstbucker 61R / 61T",
        "\u0421\u0442\u0440\u0430\u043D\u0430 \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0430": "\u0421\u0428\u0410",
        \u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0442\u0430\u0446\u0438\u044F: "\u0416\u0451\u0441\u0442\u043A\u0438\u0439 \u043A\u0435\u0439\u0441 Gibson",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "24 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-6-1.jpg",
        "./assets/images/products/item-6-2.jpg",
        "./assets/images/products/item-6-3.jpg"
      ]
    },
    {
      id: 7,
      sku: "IBZ-RG550-GEN",
      name: "Ibanez RG550 Genesis",
      category: "electric-guitars",
      categoryLabel: "\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u0433\u0438\u0442\u0430\u0440\u044B",
      brand: "Ibanez",
      price: 118e3,
      rating: 4.8,
      inStock: true,
      image: "./assets/images/products/item-7-1.jpg",
      description: "\u041A\u0443\u043B\u044C\u0442\u043E\u0432\u044B\u0439 \u0441\u0443\u043F\u0435\u0440\u0441\u0442\u0440\u0430\u0442 \u044F\u043F\u043E\u043D\u0441\u043A\u043E\u0439 \u0441\u0435\u0440\u0438\u0438 Genesis Collection \u0441\u043E \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u043D\u044B\u043C 5-\u0441\u043B\u043E\u0439\u043D\u044B\u043C \u0433\u0440\u0438\u0444\u043E\u043C Super Wizard \u0438 \u0442\u0440\u0435\u043C\u043E\u043B\u043E Edge.",
      specs: {
        \u041A\u043E\u0440\u043F\u0443\u0441: "\u041B\u0438\u043F\u0430",
        \u0413\u0440\u0438\u0444: "5-\u0441\u043B\u043E\u0439\u043D\u044B\u0439 \u043A\u043B\u0451\u043D/\u043E\u0440\u0435\u0445 Super Wizard",
        \u0417\u0432\u0443\u043A\u043E\u0441\u043D\u0438\u043C\u0430\u0442\u0435\u043B\u0438: "H-S-H (V7 / S1 / V8)",
        \u0411\u0440\u0438\u0434\u0436: "Edge Locking Tremolo",
        "\u0421\u0442\u0440\u0430\u043D\u0430 \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0430": "\u042F\u043F\u043E\u043D\u0438\u044F",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "24 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-7-1.jpg",
        "./assets/images/products/item-7-2.jpg",
        "./assets/images/products/item-7-3.jpg"
      ]
    },
    {
      id: 8,
      sku: "PRS-SE24-CHR",
      name: "PRS SE Custom 24 Charcoal",
      category: "electric-guitars",
      categoryLabel: "\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u0433\u0438\u0442\u0430\u0440\u044B",
      brand: "PRS",
      price: 94e3,
      rating: 4.8,
      inStock: true,
      image: "./assets/images/products/item-8-w1.jpg",
      description: "24 \u043B\u0430\u0434\u0430 \u0441 \u0444\u0438\u0440\u043C\u0435\u043D\u043D\u044B\u043C\u0438 \u0438\u043D\u043A\u0440\u0443\u0441\u0442\u0430\u0446\u0438\u044F\u043C\u0438 \u0432 \u0432\u0438\u0434\u0435 \u043F\u0442\u0438\u0446, \u043E\u0442\u0441\u0435\u0447\u043A\u0430 \u043A\u0430\u0442\u0443\u0448\u0435\u043A push/pull \u0438 \u044D\u0440\u0433\u043E\u043D\u043E\u043C\u0438\u0447\u043D\u044B\u0439 \u043A\u043E\u0440\u043F\u0443\u0441 \u0438\u0437 \u043A\u0440\u0430\u0441\u043D\u043E\u0433\u043E \u0434\u0435\u0440\u0435\u0432\u0430 \u0441 \u043A\u043B\u0435\u043D\u043E\u0432\u044B\u043C \u0442\u043E\u043F\u043E\u043C.",
      specs: {
        \u041A\u043E\u0440\u043F\u0443\u0441: "\u041C\u0430\u0445\u0430\u0433\u043E\u043D\u0438 + \u0448\u043F\u043E\u043D \u043E\u0433\u043D\u0435\u043D\u043D\u043E\u0433\u043E \u043A\u043B\u0451\u043D\u0430",
        \u0413\u0440\u0438\u0444: "\u041A\u043B\u0451\u043D, Wide Thin, 24 \u043B\u0430\u0434\u0430",
        \u0417\u0432\u0443\u043A\u043E\u0441\u043D\u0438\u043C\u0430\u0442\u0435\u043B\u0438: "2 \xD7 PRS 85/15 S (\u043E\u0442\u0441\u0435\u0447\u043A\u0430)",
        \u0411\u0440\u0438\u0434\u0436: "PRS Patented Tremolo",
        \u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0442\u0430\u0446\u0438\u044F: "\u0424\u0438\u0440\u043C\u0435\u043D\u043D\u044B\u0439 \u0447\u0435\u0445\u043E\u043B PRS",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12 \u043C\u0435\u0441\u044F\u0446\u0435\u0432"
      },
      images: [
        "./assets/images/products/item-8-w1.jpg",
        "./assets/images/products/item-8-w2.jpg",
        "./assets/images/products/item-8-w3.jpg"
      ]
    },
    {
      id: 9,
      sku: "TAM-IMP5-BLK",
      name: "Tama Imperialstar 5-Piece",
      category: "drums",
      categoryLabel: "\u0411\u0430\u0440\u0430\u0431\u0430\u043D\u044B \u0438 \u0443\u0434\u0430\u0440\u043D\u044B\u0435",
      brand: "Tama",
      price: 89e3,
      rating: 4.7,
      inStock: true,
      image: "./assets/images/products/item-9-1.jpg",
      description: '\u041F\u043E\u043B\u043D\u0430\u044F \u0430\u043A\u0443\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0443\u0434\u0430\u0440\u043D\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u0438\u0437 5 \u0431\u0430\u0440\u0430\u0431\u0430\u043D\u043E\u0432 (\u0431\u043E\u0447\u043A\u0430 22", \u0442\u043E\u043C\u044B 10" \u0438 12", \u043D\u0430\u043F\u043E\u043B\u044C\u043D\u044B\u0439 \u0442\u043E\u043C 16", \u043C\u0430\u043B\u044B\u0439 14") \u0441\u043E \u0441\u0442\u043E\u0439\u043A\u0430\u043C\u0438 \u0438 \u0442\u0430\u0440\u0435\u043B\u043A\u0430\u043C\u0438.',
      specs: {
        "\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B \u043A\u043E\u0440\u043F\u0443\u0441\u043E\u0432": "\u0422\u043E\u043F\u043E\u043B\u044C (6 \u0441\u043B\u043E\u0451\u0432, 8 \u043C\u043C)",
        "\u0411\u0430\u0441-\u0431\u0430\u0440\u0430\u0431\u0430\u043D": '22" \xD7 16"',
        "\u0422\u043E\u043C\u044B \u0438 \u043C\u0430\u043B\u044B\u0439": '10", 12", 16", 14" \xD7 5"',
        \u0424\u0443\u0440\u043D\u0438\u0442\u0443\u0440\u0430: "\u0421\u0442\u043E\u0439\u043A\u0438, \u043F\u0435\u0434\u0430\u043B\u044C \u0438 \u0441\u0442\u0443\u043B \u0432 \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12 \u043C\u0435\u0441\u044F\u0446\u0435\u0432"
      },
      images: [
        "./assets/images/products/item-9-1.jpg",
        "./assets/images/products/item-9-2.jpg",
        "./assets/images/products/item-9-w3.jpg"
      ]
    },
    {
      id: 10,
      sku: "ROL-TD17-KVX2",
      name: "Roland TD-17KVX2 V-Drums",
      category: "drums",
      categoryLabel: "\u0411\u0430\u0440\u0430\u0431\u0430\u043D\u044B \u0438 \u0443\u0434\u0430\u0440\u043D\u044B\u0435",
      brand: "Roland",
      price: 189e3,
      rating: 4.9,
      inStock: true,
      image: "./assets/images/real/drums-1.jpg",
      description: "\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u0430\u044F \u0443\u0434\u0430\u0440\u043D\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u0441 \u0434\u0432\u0443\u0445\u0441\u043B\u043E\u0439\u043D\u044B\u043C\u0438 \u0441\u0435\u0442\u0447\u0430\u0442\u044B\u043C\u0438 \u043F\u044D\u0434\u0430\u043C\u0438, \u0441\u0442\u043E\u0439\u043A\u043E\u0439 \u0434\u043B\u044F \u0445\u0430\u0439-\u0445\u044D\u0442\u0430 \u0438 \u0437\u0432\u0443\u043A\u043E\u0432\u044B\u043C \u043C\u043E\u0434\u0443\u043B\u0435\u043C TD-17 \u0441 Bluetooth.",
      specs: {
        "\u0417\u0432\u0443\u043A\u043E\u0432\u043E\u0439 \u043C\u043E\u0434\u0443\u043B\u044C": "Roland TD-17 (70 \u043D\u0430\u0431\u043E\u0440\u043E\u0432)",
        "\u041C\u0430\u043B\u044B\u0439 \u0431\u0430\u0440\u0430\u0431\u0430\u043D": 'PDX-12 (12" \u0441\u0435\u0442\u043A\u0430)',
        \u0422\u043E\u043C\u044B: '3 \xD7 PDX-8 (8" \u0441\u0435\u0442\u043A\u0430)',
        \u0422\u0430\u0440\u0435\u043B\u043A\u0438: "VH-10, 2 \xD7 CY-12C-T, CY-14R-T",
        \u0418\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u044B: "USB Audio/MIDI, Bluetooth",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "24 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/real/drums-1.jpg"
      ]
    },
    {
      id: 11,
      sku: "PRL-EXX725-S",
      name: "Pearl Export EXX725S",
      category: "drums",
      categoryLabel: "\u0411\u0430\u0440\u0430\u0431\u0430\u043D\u044B \u0438 \u0443\u0434\u0430\u0440\u043D\u044B\u0435",
      brand: "Pearl",
      price: 96500,
      rating: 4.8,
      inStock: true,
      image: "./assets/images/products/item-11-w1.jpg",
      description: "\u0421\u0430\u043C\u0430\u044F \u043F\u043E\u043F\u0443\u043B\u044F\u0440\u043D\u0430\u044F \u0441\u0435\u0440\u0438\u044F \u0443\u0434\u0430\u0440\u043D\u044B\u0445 \u0432 \u043C\u0438\u0440\u0435 \u0441 \u043A\u043E\u0440\u043F\u0443\u0441\u0430\u043C\u0438 \u0438\u0437 \u0442\u043E\u043F\u043E\u043B\u044F \u0438 \u0430\u0437\u0438\u0430\u0442\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u0430\u0441\u043D\u043E\u0433\u043E \u0434\u0435\u0440\u0435\u0432\u0430 \u0438 \u0441\u0438\u0441\u0442\u0435\u043C\u043E\u0439 \u043F\u043E\u0434\u0432\u0435\u0441\u0430 \u0442\u043E\u043C\u043E\u0432 Opti-Loc.",
      specs: {
        "\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B \u043A\u043E\u0440\u043F\u0443\u0441\u043E\u0432": "\u0422\u043E\u043F\u043E\u043B\u044C / \u043C\u0430\u0445\u0430\u0433\u043E\u043D\u0438 (SST)",
        "\u0411\u0430\u0441-\u0431\u0430\u0440\u0430\u0431\u0430\u043D": '22" \xD7 18"',
        "\u041F\u043E\u0434\u0432\u0435\u0441 \u0442\u043E\u043C\u043E\u0432": "Opti-Loc Mounting System",
        \u0425\u0430\u0440\u0434\u0432\u0435\u0440: "\u0421\u0435\u0440\u0438\u044F Pearl 830 + \u043F\u0435\u0434\u0430\u043B\u044C P-930",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "24 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-11-w1.jpg",
        "./assets/images/products/item-11-w2.jpg",
        "./assets/images/products/item-11-w3.jpg"
      ]
    },
    {
      id: 12,
      sku: "ZIL-ACST-PCK",
      name: "Zildjian A Custom Cymbal Pack",
      category: "drums",
      categoryLabel: "\u0411\u0430\u0440\u0430\u0431\u0430\u043D\u044B \u0438 \u0443\u0434\u0430\u0440\u043D\u044B\u0435",
      brand: "Zildjian",
      price: 112e3,
      rating: 4.9,
      inStock: false,
      image: "./assets/images/products/item-12-1.jpg",
      description: '\u041F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442 \u0442\u0430\u0440\u0435\u043B\u043E\u043A \u0438\u0437 \u043A\u043E\u0432\u0430\u043D\u043E\u0439 \u0431\u0440\u043E\u043D\u0437\u044B B20 \u0441 \u043F\u043E\u043B\u0438\u0440\u043E\u0432\u043A\u043E\u0439 Brilliant: \u0445\u0430\u0439-\u0445\u044D\u0442 14", \u0434\u0432\u0430 \u043A\u0440\u044D\u0448\u0430 16" \u0438 18", \u0440\u0430\u0439\u0434 20".',
      specs: {
        \u0421\u043F\u043B\u0430\u0432: "\u0411\u0440\u043E\u043D\u0437\u0430 B20 (80% \u043C\u0435\u0434\u044C, 20% \u043E\u043B\u043E\u0432\u043E)",
        \u041E\u0442\u0434\u0435\u043B\u043A\u0430: "Brilliant Finish",
        "\u0421\u043E\u0441\u0442\u0430\u0432 \u043D\u0430\u0431\u043E\u0440\u0430": '14" HiHat, 16" & 18" Crash, 20" Ride',
        "\u0421\u0442\u0440\u0430\u043D\u0430 \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0430": "\u0421\u0428\u0410",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12 \u043C\u0435\u0441\u044F\u0446\u0435\u0432"
      },
      images: [
        "./assets/images/products/item-12-1.jpg",
        "./assets/images/products/item-12-2.jpg",
        "./assets/images/products/item-12-3.jpg"
      ]
    },
    {
      id: 13,
      sku: "YAM-GB1K-SLN",
      name: "Yamaha GB1K Silent Grand Piano",
      category: "pianos",
      categoryLabel: "\u0420\u043E\u044F\u043B\u0438 \u0438 \u043F\u0438\u0430\u043D\u0438\u043D\u043E",
      brand: "Yamaha",
      price: 145e4,
      rating: 5,
      inStock: true,
      image: "./assets/images/products/item-13-1.jpg",
      description: "\u041A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u044B\u0439 \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u043D\u044B\u0439 \u0430\u043A\u0443\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0440\u043E\u044F\u043B\u044C \u0434\u043B\u0438\u043D\u043E\u0439 151 \u0441\u043C \u0441 \u0441\u0438\u0441\u0442\u0435\u043C\u043E\u0439 \u0431\u0435\u0441\u0448\u0443\u043C\u043D\u043E\u0439 \u0438\u0433\u0440\u044B Silent Piano \u0438 \u0441\u044D\u043C\u043F\u043B\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435\u043C CFX.",
      specs: {
        \u0422\u0438\u043F: "\u041A\u0430\u0431\u0438\u043D\u0435\u0442\u043D\u044B\u0439 \u0430\u043A\u0443\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0440\u043E\u044F\u043B\u044C",
        \u0414\u043B\u0438\u043D\u0430: "151 \u0441\u043C",
        \u041A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0430: "88 \u043A\u043B\u0430\u0432\u0438\u0448 (\u0430\u043A\u0440\u0438\u043B / \u0444\u0435\u043D\u043E\u043B)",
        "\u0421\u0438\u0441\u0442\u0435\u043C\u0430 Silent": "SH3 (\u0438\u0433\u0440\u0430 \u0432 \u043D\u0430\u0443\u0448\u043D\u0438\u043A\u0430\u0445)",
        \u041E\u0442\u0434\u0435\u043B\u043A\u0430: "\u0427\u0451\u0440\u043D\u044B\u0439 \u043F\u043E\u043B\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0439 (PE)",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "60 \u043C\u0435\u0441\u044F\u0446\u0435\u0432"
      },
      images: [
        "./assets/images/products/item-13-1.jpg",
        "./assets/images/products/item-13-2.jpg",
        "./assets/images/products/item-13-3.jpg"
      ]
    },
    {
      id: 14,
      sku: "KAW-K300-UPR",
      name: "Kawai K-300 Acoustic Upright",
      category: "pianos",
      categoryLabel: "\u0420\u043E\u044F\u043B\u0438 \u0438 \u043F\u0438\u0430\u043D\u0438\u043D\u043E",
      brand: "Kawai",
      price: 68e4,
      rating: 4.9,
      inStock: true,
      image: "./assets/images/kawai-k300.jpg",
      description: "\u0410\u043A\u0443\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0435 \u043F\u0438\u0430\u043D\u0438\u043D\u043E \u0432\u044B\u0441\u043E\u0442\u043E\u0439 122 \u0441\u043C \u0441 \u043A\u0430\u0440\u0431\u043E\u043D\u043E\u0432\u043E\u0439 \u043C\u0435\u0445\u0430\u043D\u0438\u043A\u043E\u0439 Millennium III, \u043E\u0431\u0435\u0441\u043F\u0435\u0447\u0438\u0432\u0430\u044E\u0449\u0435\u0439 \u0438\u0441\u043A\u043B\u044E\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u0443\u044E \u043E\u0442\u0437\u044B\u0432\u0447\u0438\u0432\u043E\u0441\u0442\u044C \u0438 \u0441\u0442\u0430\u0431\u0438\u043B\u044C\u043D\u043E\u0441\u0442\u044C.",
      specs: {
        \u0412\u044B\u0441\u043E\u0442\u0430: "122 \u0441\u043C",
        \u041C\u0435\u0445\u0430\u043D\u0438\u043A\u0430: "Millennium III (ABS-Carbon)",
        "\u0420\u0435\u0437\u043E\u043D\u0430\u043D\u0441\u043D\u0430\u044F \u0434\u0435\u043A\u0430": "\u041C\u0430\u0441\u0441\u0438\u0432 \u0435\u043B\u0438",
        \u041F\u0435\u0434\u0430\u043B\u0438: "3 (\u043B\u0430\u0442\u0443\u043D\u044C, \u043C\u043E\u0434\u0435\u0440\u0430\u0442\u043E\u0440)",
        "\u0421\u0442\u0440\u0430\u043D\u0430 \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0430": "\u042F\u043F\u043E\u043D\u0438\u044F / \u0418\u043D\u0434\u043E\u043D\u0435\u0437\u0438\u044F",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "60 \u043C\u0435\u0441\u044F\u0446\u0435\u0432"
      },
      images: [
        "./assets/images/kawai-k300.jpg"
      ]
    },
    {
      id: 15,
      sku: "ROL-FP30X-BK",
      name: "Roland FP-30X Digital Piano",
      category: "pianos",
      categoryLabel: "\u0420\u043E\u044F\u043B\u0438 \u0438 \u043F\u0438\u0430\u043D\u0438\u043D\u043E",
      brand: "Roland",
      price: 84900,
      rating: 4.8,
      inStock: true,
      image: "./assets/images/products/item-15-1.jpg",
      description: "\u041A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u043E\u0435 \u0446\u0438\u0444\u0440\u043E\u0432\u043E\u0435 \u043F\u0438\u0430\u043D\u0438\u043D\u043E \u0441 \u043C\u043E\u043B\u043E\u0442\u043E\u0447\u043A\u043E\u0432\u043E\u0439 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u043E\u0439 PHA-4 Standard, \u043F\u043E\u043B\u0438\u0444\u043E\u043D\u0438\u0435\u0439 256 \u0433\u043E\u043B\u043E\u0441\u043E\u0432 \u0438 \u0432\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u043E\u0439 \u0430\u043A\u0443\u0441\u0442\u0438\u043A\u043E\u0439 2\xD711 \u0412\u0442.",
      specs: {
        \u041A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0430: "88 \u043A\u043B\u0430\u0432\u0438\u0448, PHA-4 Standard",
        "\u0417\u0432\u0443\u043A\u043E\u0432\u043E\u0439 \u0434\u0432\u0438\u0436\u043E\u043A": "SuperNATURAL Piano",
        \u041F\u043E\u043B\u0438\u0444\u043E\u043D\u0438\u044F: "256 \u0433\u043E\u043B\u043E\u0441\u043E\u0432",
        "\u0411\u0435\u0441\u043F\u0440\u043E\u0432\u043E\u0434\u043D\u0430\u044F \u0441\u0432\u044F\u0437\u044C": "Bluetooth Audio & MIDI",
        \u0412\u0435\u0441: "14.8 \u043A\u0433",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "24 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-15-1.jpg",
        "./assets/images/products/item-15-2.jpg",
        "./assets/images/products/item-15-3.jpg"
      ]
    },
    {
      id: 16,
      sku: "CAS-PX1100-BK",
      name: "Casio Privia PX-S1100",
      category: "pianos",
      categoryLabel: "\u0420\u043E\u044F\u043B\u0438 \u0438 \u043F\u0438\u0430\u043D\u0438\u043D\u043E",
      brand: "Casio",
      price: 69500,
      rating: 4.7,
      inStock: true,
      image: "./assets/images/products/item-16-1.jpg",
      description: "\u0421\u0430\u043C\u043E\u0435 \u043A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u043E\u0435 \u0432 \u043C\u0438\u0440\u0435 \u0446\u0438\u0444\u0440\u043E\u0432\u043E\u0435 \u043F\u0438\u0430\u043D\u0438\u043D\u043E \u0441 \u043F\u043E\u043B\u043D\u043E\u0440\u0430\u0437\u043C\u0435\u0440\u043D\u043E\u0439 \u0432\u0437\u0432\u0435\u0448\u0435\u043D\u043D\u043E\u0439 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u043E\u0439 Smart Scaled Hammer Action \u0438 \u0441\u0435\u043D\u0441\u043E\u0440\u043D\u043E\u0439 \u043F\u0430\u043D\u0435\u043B\u044C\u044E.",
      specs: {
        \u041A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0430: "88 \u043A\u043B\u0430\u0432\u0438\u0448, Smart Scaled Hammer",
        \u041F\u043E\u043B\u0438\u0444\u043E\u043D\u0438\u044F: "192 \u0433\u043E\u043B\u043E\u0441\u0430",
        \u0410\u043A\u0443\u0441\u0442\u0438\u043A\u0430: "2 \xD7 8 \u0412\u0442",
        \u041F\u0438\u0442\u0430\u043D\u0438\u0435: "\u041E\u0442 \u0441\u0435\u0442\u0438 \u0438\u043B\u0438 6 \u0431\u0430\u0442\u0430\u0440\u0435\u0435\u043A AA",
        \u0412\u0435\u0441: "11.2 \u043A\u0433",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "24 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-16-1.jpg",
        "./assets/images/products/item-16-2.jpg",
        "./assets/images/products/item-16-w3.jpg"
      ]
    },
    {
      id: 17,
      sku: "STW-MODM-BLK",
      name: "Steinway & Sons Model M",
      category: "pianos",
      categoryLabel: "\u0420\u043E\u044F\u043B\u0438 \u0438 \u043F\u0438\u0430\u043D\u0438\u043D\u043E",
      brand: "Steinway",
      price: 495e4,
      rating: 5,
      inStock: false,
      image: "./assets/images/products/item-17-w1.jpg",
      description: "\u041A\u043E\u043D\u0446\u0435\u0440\u0442\u043D\u043E-\u0441\u0430\u043B\u043E\u043D\u043D\u044B\u0439 \u0440\u043E\u044F\u043B\u044C \u0440\u0443\u0447\u043D\u043E\u0439 \u0441\u0431\u043E\u0440\u043A\u0438 \u0434\u043B\u0438\u043D\u043E\u0439 170 \u0441\u043C \u0441 \u0437\u0430\u043F\u0430\u0442\u0435\u043D\u0442\u043E\u0432\u0430\u043D\u043D\u043E\u0439 \u0434\u0438\u0430\u0444\u0440\u0430\u0433\u043C\u0430\u043B\u044C\u043D\u043E\u0439 \u0434\u0435\u043A\u043E\u0439 \u0438 \u043D\u0435\u043F\u043E\u0432\u0442\u043E\u0440\u0438\u043C\u044B\u043C \u043F\u0435\u0432\u0443\u0447\u0438\u043C \u0442\u0435\u043C\u0431\u0440\u043E\u043C.",
      specs: {
        \u0414\u043B\u0438\u043D\u0430: "170 \u0441\u043C",
        \u0414\u0435\u043A\u0430: "\u0421\u0438\u0442\u0445\u0438\u043D\u0441\u043A\u0430\u044F \u0435\u043B\u044C (\u0434\u0438\u0430\u0444\u0440\u0430\u0433\u043C\u0430\u043B\u044C\u043D\u0430\u044F)",
        \u0424\u0443\u0442\u043E\u0440: "\u041C\u043D\u043E\u0433\u043E\u0441\u043B\u043E\u0439\u043D\u044B\u0439 \u043A\u043B\u0451\u043D",
        "\u0421\u0442\u0440\u0430\u043D\u0430 \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0430": "\u0413\u0435\u0440\u043C\u0430\u043D\u0438\u044F (\u0413\u0430\u043C\u0431\u0443\u0440\u0433)",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "60 \u043C\u0435\u0441\u044F\u0446\u0435\u0432"
      },
      images: [
        "./assets/images/products/item-17-w1.jpg",
        "./assets/images/products/item-17-w2.jpg",
        "./assets/images/products/item-17-w3.jpg"
      ]
    },
    {
      id: 18,
      sku: "MAR-DSL40-CR",
      name: "Marshall DSL40CR Tube Combo",
      category: "amps",
      categoryLabel: "\u041A\u043E\u043C\u0431\u0438\u043A\u0438 \u0438 \u0443\u0441\u0438\u043B\u0438\u0442\u0435\u043B\u0438",
      brand: "Marshall",
      price: 88e3,
      rating: 4.9,
      inStock: true,
      image: "./assets/images/products/item-18-1.jpg",
      description: '\u041B\u0430\u043C\u043F\u043E\u0432\u044B\u0439 \u0433\u0438\u0442\u0430\u0440\u043D\u044B\u0439 \u043A\u043E\u043C\u0431\u043E\u0443\u0441\u0438\u043B\u0438\u0442\u0435\u043B\u044C 40 \u0412\u0442 \u0441 \u0434\u0438\u043D\u0430\u043C\u0438\u043A\u043E\u043C Celestion V-Type 12", \u0434\u0432\u0443\u043C\u044F \u043A\u0430\u043D\u0430\u043B\u0430\u043C\u0438 \u0438 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435\u043C \u043C\u043E\u0449\u043D\u043E\u0441\u0442\u0438 \u043D\u0430 20 \u0412\u0442.',
      specs: {
        \u041C\u043E\u0449\u043D\u043E\u0441\u0442\u044C: "40 \u0412\u0442 / 20 \u0412\u0442 (\u043B\u0430\u043C\u043F\u043E\u0432\u044B\u0439)",
        \u041B\u0430\u043C\u043F\u044B: "4 \xD7 ECC83, 2 \xD7 EL34",
        \u0414\u0438\u043D\u0430\u043C\u0438\u043A: '12" Celestion V-Type',
        \u042D\u0444\u0444\u0435\u043A\u0442\u044B: "\u0426\u0438\u0444\u0440\u043E\u0432\u043E\u0439 \u0440\u0435\u0432\u0435\u0440\u0431\u0435\u0440\u0430\u0442\u043E\u0440, \u043F\u0435\u0442\u043B\u044F FX",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12 \u043C\u0435\u0441\u044F\u0446\u0435\u0432"
      },
      images: [
        "./assets/images/products/item-18-1.jpg",
        "./assets/images/products/item-18-2.jpg",
        "./assets/images/products/item-18-w3.jpg"
      ]
    },
    {
      id: 19,
      sku: "BOS-KTN100-M2",
      name: "Boss Katana-100 MkII",
      category: "amps",
      categoryLabel: "\u041A\u043E\u043C\u0431\u0438\u043A\u0438 \u0438 \u0443\u0441\u0438\u043B\u0438\u0442\u0435\u043B\u0438",
      brand: "Boss",
      price: 44500,
      rating: 4.8,
      inStock: true,
      image: "./assets/images/products/item-19-1.jpg",
      description: "\u041C\u043E\u0434\u0435\u043B\u0438\u0440\u0443\u044E\u0449\u0438\u0439 \u0433\u0438\u0442\u0430\u0440\u043D\u044B\u0439 \u043A\u043E\u043C\u0431\u043E\u0443\u0441\u0438\u043B\u0438\u0442\u0435\u043B\u044C 100 \u0412\u0442 \u0441 5 \u0445\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u0430\u043C\u0438 \u0437\u0432\u0443\u0447\u0430\u043D\u0438\u044F, \u0432\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u044B\u043C\u0438 \u044D\u0444\u0444\u0435\u043A\u0442\u0430\u043C\u0438 Boss \u0438 \u0430\u0442\u0442\u0435\u043D\u044E\u0430\u0442\u043E\u0440\u043E\u043C 0.5/50/100 \u0412\u0442.",
      specs: {
        \u041C\u043E\u0449\u043D\u043E\u0441\u0442\u044C: "100 \u0412\u0442 (0.5 / 50 / 100 \u0412\u0442)",
        \u0414\u0438\u043D\u0430\u043C\u0438\u043A: '12" Custom Boss',
        \u041F\u0440\u0435\u0441\u0435\u0442\u044B: "8 \u044F\u0447\u0435\u0435\u043A \u043F\u0430\u043C\u044F\u0442\u0438 Tone Setting",
        \u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435: "USB Audio, Line Out, Power Amp In",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "24 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-19-1.jpg",
        "./assets/images/products/item-19-2.jpg",
        "./assets/images/products/item-19-3.jpg"
      ]
    },
    {
      id: 20,
      sku: "FEN-TWIN65-RV",
      name: "Fender '65 Twin Reverb",
      category: "amps",
      categoryLabel: "\u041A\u043E\u043C\u0431\u0438\u043A\u0438 \u0438 \u0443\u0441\u0438\u043B\u0438\u0442\u0435\u043B\u0438",
      brand: "Fender",
      price: 179e3,
      rating: 4.9,
      inStock: true,
      image: "./assets/images/products/item-20-w1.jpg",
      description: '\u041A\u043B\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043B\u0430\u043C\u043F\u043E\u0432\u044B\u0439 \u043A\u043E\u043C\u0431\u043E\u0443\u0441\u0438\u043B\u0438\u0442\u0435\u043B\u044C 85 \u0412\u0442 \u0441 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u044C\u043D\u044B\u043C \u0447\u0438\u0441\u0442\u044B\u043C \u043A\u0430\u043D\u0430\u043B\u043E\u043C, \u043F\u0440\u0443\u0436\u0438\u043D\u043D\u044B\u043C \u0440\u0435\u0432\u0435\u0440\u0431\u0435\u0440\u0430\u0442\u043E\u0440\u043E\u043C \u0438 \u0434\u0432\u0443\u043C\u044F 12" \u0434\u0438\u043D\u0430\u043C\u0438\u043A\u0430\u043C\u0438 Jensen.',
      specs: {
        \u041C\u043E\u0449\u043D\u043E\u0441\u0442\u044C: "85 \u0412\u0442 (\u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E \u043B\u0430\u043C\u043F\u043E\u0432\u044B\u0439)",
        \u0414\u0438\u043D\u0430\u043C\u0438\u043A\u0438: '2 \xD7 12" Jensen C12K',
        \u041B\u0430\u043C\u043F\u044B: "4 \xD7 12AX7, 2 \xD7 12AT7, 4 \xD7 6L6",
        \u042D\u0444\u0444\u0435\u043A\u0442\u044B: "\u041F\u0440\u0443\u0436\u0438\u043D\u043D\u044B\u0439 \u0440\u0435\u0432\u0435\u0440\u0431\u0435\u0440\u0430\u0442\u043E\u0440, \u0432\u0438\u0431\u0440\u0430\u0442\u043E",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "24 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-20-w1.jpg",
        "./assets/images/products/item-20-w2.jpg",
        "./assets/images/products/item-20-w3.jpg"
      ]
    },
    {
      id: 21,
      sku: "AMP-RB115-BS",
      name: "Ampeg RB-115 Bass Combo",
      category: "amps",
      categoryLabel: "\u041A\u043E\u043C\u0431\u0438\u043A\u0438 \u0438 \u0443\u0441\u0438\u043B\u0438\u0442\u0435\u043B\u0438",
      brand: "Ampeg",
      price: 56e3,
      rating: 4.7,
      inStock: true,
      image: "./assets/images/products/item-21-1.jpg",
      description: "\u0411\u0430\u0441\u043E\u0432\u044B\u0439 \u043A\u043E\u043C\u0431\u043E\u0443\u0441\u0438\u043B\u0438\u0442\u0435\u043B\u044C \u043C\u043E\u0449\u043D\u043E\u0441\u0442\u044C\u044E 200 \u0412\u0442 \u0441 15-\u0434\u044E\u0439\u043C\u043E\u0432\u044B\u043C \u0434\u0438\u043D\u0430\u043C\u0438\u043A\u043E\u043C Eminence, \u0442\u0432\u0438\u0442\u0435\u0440\u043E\u043C \u0438 \u0444\u0438\u0440\u043C\u0435\u043D\u043D\u044B\u043C \u043E\u0432\u0435\u0440\u0434\u0440\u0430\u0439\u0432\u043E\u043C Super Grit Technology.",
      specs: {
        \u041C\u043E\u0449\u043D\u043E\u0441\u0442\u044C: "200 \u0412\u0442",
        \u0414\u0438\u043D\u0430\u043C\u0438\u043A: '15" Eminence + \u0412\u0427-\u0440\u0443\u043F\u043E\u0440',
        \u042D\u043A\u0432\u0430\u043B\u0430\u0439\u0437\u0435\u0440: "3-\u043F\u043E\u043B\u043E\u0441\u043D\u044B\u0439 + Ultra Hi / Ultra Lo",
        \u0412\u044B\u0445\u043E\u0434\u044B: "XLR DI, \u043F\u0435\u0442\u043B\u044F \u044D\u0444\u0444\u0435\u043A\u0442\u043E\u0432, \u043D\u0430\u0443\u0448\u043D\u0438\u043A\u0438",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12 \u043C\u0435\u0441\u044F\u0446\u0435\u0432"
      },
      images: [
        "./assets/images/products/item-21-1.jpg",
        "./assets/images/products/item-21-2.jpg",
        "./assets/images/products/item-21-3.jpg"
      ]
    },
    {
      id: 22,
      sku: "AHT-ZED14-USB",
      name: "Allen & Heath ZED-14 Mixer",
      category: "mixers",
      categoryLabel: "\u041C\u0438\u043A\u0448\u0435\u0440\u044B \u0438 \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435",
      brand: "Allen & Heath",
      price: 54900,
      rating: 4.8,
      inStock: true,
      image: "./assets/images/products/item-22-1.jpg",
      description: "14-\u043A\u0430\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u0430\u043D\u0430\u043B\u043E\u0433\u043E\u0432\u044B\u0439 \u043C\u0438\u043A\u0448\u0435\u0440\u043D\u044B\u0439 \u043F\u0443\u043B\u044C\u0442 \u0441 \u0434\u043B\u0438\u043D\u043D\u043E\u0445\u043E\u0434\u043D\u044B\u043C\u0438 \u0444\u0435\u0439\u0434\u0435\u0440\u0430\u043C\u0438 100 \u043C\u043C, USB-\u0430\u0443\u0434\u0438\u043E\u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u043E\u043C \u0438 \u043F\u0440\u0435\u0430\u043C\u043F\u0430\u043C\u0438 DuoPre.",
      specs: {
        \u041A\u0430\u043D\u0430\u043B\u044B: "6 \u043C\u043E\u043D\u043E + 4 \u0441\u0442\u0435\u0440\u0435\u043E",
        \u041F\u0440\u0435\u0434\u0443\u0441\u0438\u043B\u0438\u0442\u0435\u043B\u0438: "DuoPre (\u0444\u0430\u043D\u0442\u043E\u043C +48 \u0412)",
        "USB-\u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441": "\u0421\u0442\u0435\u0440\u0435\u043E \u0432\u0445\u043E\u0434/\u0432\u044B\u0445\u043E\u0434 16-bit",
        \u0424\u0435\u0439\u0434\u0435\u0440\u044B: "100 \u043C\u043C ALPS",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "24 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-22-1.jpg",
        "./assets/images/products/item-22-2.jpg",
        "./assets/images/products/item-22-3.jpg"
      ]
    },
    {
      id: 23,
      sku: "BEH-X32-CMP",
      name: "Behringer X32 Compact",
      category: "mixers",
      categoryLabel: "\u041C\u0438\u043A\u0448\u0435\u0440\u044B \u0438 \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435",
      brand: "Behringer",
      price: 215e3,
      rating: 4.8,
      inStock: true,
      image: "./assets/images/products/item-23-1.jpg",
      description: '\u0426\u0438\u0444\u0440\u043E\u0432\u043E\u0439 \u043C\u0438\u043A\u0448\u0435\u0440\u043D\u044B\u0439 \u043F\u0443\u043B\u044C\u0442 \u0441 17 \u043C\u043E\u0442\u043E\u0440\u0438\u0437\u043E\u0432\u0430\u043D\u043D\u044B\u043C\u0438 \u0444\u0435\u0439\u0434\u0435\u0440\u0430\u043C\u0438, 16 \u043F\u0440\u0435\u0430\u043C\u043F\u0430\u043C\u0438 Midas, \u0446\u0432\u0435\u0442\u043D\u044B\u043C \u0434\u0438\u0441\u043F\u043B\u0435\u0435\u043C 7" \u0438 32-\u043A\u0430\u043D\u0430\u043B\u044C\u043D\u043E\u0439 \u0437\u0430\u043F\u0438\u0441\u044C\u044E \u043F\u043E USB.',
      specs: {
        \u0412\u0445\u043E\u0434\u044B: "40 \u0432\u0445\u043E\u0434\u043D\u044B\u0445 \u043A\u0430\u043D\u0430\u043B\u043E\u0432, 16 XLR Midas",
        \u0424\u0435\u0439\u0434\u0435\u0440\u044B: "17 \u043C\u043E\u0442\u043E\u0440\u0438\u0437\u043E\u0432\u0430\u043D\u043D\u044B\u0445 100 \u043C\u043C",
        \u0428\u0438\u043D\u044B: "25 \u043C\u0438\u043A\u0441-\u0448\u0438\u043D, 8 DCA",
        \u0410\u0443\u0434\u0438\u043E\u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441: "32 \xD7 32 USB 2.0",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "24 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-23-1.jpg",
        "./assets/images/products/item-23-2.jpg",
        "./assets/images/products/item-23-w3.jpg"
      ]
    },
    {
      id: 24,
      sku: "YAM-MG10-XU",
      name: "Yamaha MG10XU",
      category: "mixers",
      categoryLabel: "\u041C\u0438\u043A\u0448\u0435\u0440\u044B \u0438 \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435",
      brand: "Yamaha",
      price: 26900,
      rating: 4.7,
      inStock: true,
      image: "./assets/images/products/item-24-2.jpg",
      description: "\u041A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u044B\u0439 10-\u043A\u0430\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u043C\u0438\u043A\u0448\u0435\u0440 \u0432 \u043C\u0435\u0442\u0430\u043B\u043B\u0438\u0447\u0435\u0441\u043A\u043E\u043C \u043A\u043E\u0440\u043F\u0443\u0441\u0435 \u0441 \u043F\u0440\u043E\u0446\u0435\u0441\u0441\u043E\u0440\u043E\u043C \u044D\u0444\u0444\u0435\u043A\u0442\u043E\u0432 SPX (24 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u044B) \u0438 \u043A\u043E\u043C\u043F\u0440\u0435\u0441\u0441\u043E\u0440\u0430\u043C\u0438 \u043E\u0434\u043D\u043E\u0439 \u0440\u0443\u0447\u043A\u043E\u0439.",
      specs: {
        \u041A\u0430\u043D\u0430\u043B\u044B: "10 (4 \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D\u043D\u044B\u0445 + 3 \u0441\u0442\u0435\u0440\u0435\u043E)",
        \u041F\u0440\u0435\u0434\u0443\u0441\u0438\u043B\u0438\u0442\u0435\u043B\u0438: "D-PRE \u043A\u043B\u0430\u0441\u0441\u0430 A",
        "\u041F\u0440\u043E\u0446\u0435\u0441\u0441\u043E\u0440 \u044D\u0444\u0444\u0435\u043A\u0442\u043E\u0432": "SPX (24 \u0430\u043B\u0433\u043E\u0440\u0438\u0442\u043C\u0430)",
        USB: "24-\u0431\u0438\u0442 / 192 \u043A\u0413\u0446 (2\xD72)",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12 \u043C\u0435\u0441\u044F\u0446\u0435\u0432"
      },
      images: [
        "./assets/images/products/item-24-2.jpg",
        "./assets/images/products/item-24-3.jpg",
        "./assets/images/products/item-24-w3.jpg"
      ]
    },
    {
      id: 25,
      sku: "FOC-SC4I4-G4",
      name: "Focusrite Scarlett 4i4 4th Gen",
      category: "mixers",
      categoryLabel: "\u041C\u0438\u043A\u0448\u0435\u0440\u044B \u0438 \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435",
      brand: "Focusrite",
      price: 36500,
      rating: 4.9,
      inStock: true,
      image: "./assets/images/products/item-25-1.jpg",
      description: "\u0421\u0442\u0443\u0434\u0438\u0439\u043D\u044B\u0439 USB-C \u0430\u0443\u0434\u0438\u043E\u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441 4\xD74 \u0447\u0435\u0442\u0432\u0451\u0440\u0442\u043E\u0433\u043E \u043F\u043E\u043A\u043E\u043B\u0435\u043D\u0438\u044F \u0441 \u0443\u043B\u044C\u0442\u0440\u0430\u0447\u0438\u0441\u0442\u044B\u043C\u0438 \u043F\u0440\u0435\u0430\u043C\u043F\u0430\u043C\u0438 (69 \u0434\u0411 \u0443\u0441\u0438\u043B\u0435\u043D\u0438\u044F), \u0440\u0435\u0436\u0438\u043C\u043E\u043C Air \u0438 \u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u043C \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u043E\u043C 120 \u0434\u0411.",
      specs: {
        \u041A\u0430\u043D\u0430\u043B\u044B: "4 \u0432\u0445\u043E\u0434\u0430 / 4 \u0432\u044B\u0445\u043E\u0434\u0430",
        \u041F\u0440\u0435\u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u043D\u0438\u0435: "24-\u0431\u0438\u0442 / 192 \u043A\u0413\u0446 (120 \u0434\u0411)",
        "\u0420\u0435\u0436\u0438\u043C Air": "Presence & Harmonic Drive",
        MIDI: "In / Out (5-pin DIN)",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "36 \u043C\u0435\u0441\u044F\u0446\u0435\u0432"
      },
      images: [
        "./assets/images/products/item-25-1.jpg",
        "./assets/images/products/item-25-2.jpg",
        "./assets/images/products/item-25-w3.jpg"
      ]
    },
    {
      id: 26,
      sku: "YAM-FG800-NT",
      name: "Yamaha FG800 Natural",
      category: "acoustic-guitars",
      categoryLabel: "\u0410\u043A\u0443\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0433\u0438\u0442\u0430\u0440\u044B",
      brand: "Yamaha",
      price: 34900,
      rating: 4.8,
      inStock: true,
      image: "./assets/images/products/item-26-w1.jpg",
      description: "\u0414\u0440\u0435\u0434\u043D\u043E\u0443\u0442 \u0441 \u043C\u0430\u0441\u0441\u0438\u0432\u043E\u043C \u0441\u0438\u0442\u0445\u0438\u043D\u0441\u043A\u043E\u0439 \u0435\u043B\u0438 \u0438 \u0444\u0435\u0441\u0442\u043E\u043D\u0447\u0430\u0442\u044B\u043C\u0438 \u043F\u0440\u0443\u0436\u0438\u043D\u0430\u043C\u0438 \u0434\u0435\u043A\u0438.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Yamaha",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "YAM-FG800-NT",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0410\u043A\u0443\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0433\u0438\u0442\u0430\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-26-w1.jpg",
        "./assets/images/products/item-26-w2.jpg",
        "./assets/images/products/item-26-w3.jpg"
      ]
    },
    {
      id: 27,
      sku: "TAK-GD20-NS",
      name: "Takamine GD20-NS",
      category: "acoustic-guitars",
      categoryLabel: "\u0410\u043A\u0443\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0433\u0438\u0442\u0430\u0440\u044B",
      brand: "Takamine",
      price: 42500,
      rating: 4.7,
      inStock: true,
      image: "./assets/images/products/item-27-1.jpg",
      description: "\u0422\u0451\u043F\u043B\u043E\u0435 \u0438 \u0431\u0430\u0440\u0445\u0430\u0442\u0438\u0441\u0442\u043E\u0435 \u0437\u0432\u0443\u0447\u0430\u043D\u0438\u0435 \u0431\u043B\u0430\u0433\u043E\u0434\u0430\u0440\u044F \u0432\u0435\u0440\u0445\u043D\u0435\u0439 \u0434\u0435\u043A\u0435 \u0438\u0437 \u043C\u0430\u0441\u0441\u0438\u0432\u0430 \u043A\u0435\u0434\u0440\u0430.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Takamine",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "TAK-GD20-NS",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0410\u043A\u0443\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0433\u0438\u0442\u0430\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-27-1.jpg",
        "./assets/images/products/item-27-2.jpg",
        "./assets/images/products/item-27-w3.jpg"
      ]
    },
    {
      id: 28,
      sku: "MAR-D28-STD",
      name: "Martin D-28 Standard",
      category: "acoustic-guitars",
      categoryLabel: "\u0410\u043A\u0443\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0433\u0438\u0442\u0430\u0440\u044B",
      brand: "Martin",
      price: 349e3,
      rating: 5,
      inStock: true,
      image: "./assets/images/products/item-28-1.jpg",
      description: "\u042D\u0442\u0430\u043B\u043E\u043D\u043D\u044B\u0439 \u0430\u043C\u0435\u0440\u0438\u043A\u0430\u043D\u0441\u043A\u0438\u0439 \u0434\u0440\u0435\u0434\u043D\u043E\u0443\u0442 \u0441 \u043C\u0430\u0441\u0441\u0438\u0432\u043E\u043C \u0435\u043B\u0438 \u0438 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E-\u0438\u043D\u0434\u0438\u0439\u0441\u043A\u043E\u0433\u043E \u043F\u0430\u043B\u0438\u0441\u0430\u043D\u0434\u0440\u0430.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Martin",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "MAR-D28-STD",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0410\u043A\u0443\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0433\u0438\u0442\u0430\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-28-1.jpg",
        "./assets/images/products/item-28-w2.jpg",
        "./assets/images/products/item-28-w3.jpg"
      ]
    },
    {
      id: 29,
      sku: "GIB-J45-VS",
      name: "Gibson J-45 Standard Vintage Sunburst",
      category: "acoustic-guitars",
      categoryLabel: "\u0410\u043A\u0443\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0433\u0438\u0442\u0430\u0440\u044B",
      brand: "Gibson",
      price: 289e3,
      rating: 4.9,
      inStock: true,
      image: "./assets/images/products/item-29-1.jpg",
      description: "\u041B\u0435\u0433\u0435\u043D\u0434\u0430\u0440\u043D\u044B\u0439 \u0434\u0440\u0435\u0434\u043D\u043E\u0443\u0442 Round Shoulder \u0441 \u043F\u044C\u0435\u0437\u043E\u0434\u0430\u0442\u0447\u0438\u043A\u043E\u043C LR Baggs VTC.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Gibson",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "GIB-J45-VS",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0410\u043A\u0443\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0433\u0438\u0442\u0430\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-29-1.jpg",
        "./assets/images/products/item-29-2.jpg",
        "./assets/images/products/item-29-3.jpg"
      ]
    },
    {
      id: 30,
      sku: "EPI-DR100-EB",
      name: "Epiphone DR-100 Ebony",
      category: "acoustic-guitars",
      categoryLabel: "\u0410\u043A\u0443\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0433\u0438\u0442\u0430\u0440\u044B",
      brand: "Epiphone",
      price: 19900,
      rating: 4.6,
      inStock: true,
      image: "./assets/images/products/item-30-1.jpg",
      description: "\u0414\u043E\u0441\u0442\u0443\u043F\u043D\u0430\u044F \u043F\u043E\u043B\u043D\u043E\u0440\u0430\u0437\u043C\u0435\u0440\u043D\u0430\u044F \u0430\u043A\u0443\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0433\u0438\u0442\u0430\u0440\u0430 \u0441 \u043D\u0430\u0434\u0451\u0436\u043D\u044B\u043C\u0438 \u043A\u043E\u043B\u043A\u0430\u043C\u0438.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Epiphone",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "EPI-DR100-EB",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0410\u043A\u0443\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0433\u0438\u0442\u0430\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-30-1.jpg",
        "./assets/images/products/item-30-2.jpg",
        "./assets/images/products/item-30-3.jpg"
      ]
    },
    {
      id: 31,
      sku: "SIG-OME-15",
      name: "Sigma OME All-Mahogany",
      category: "acoustic-guitars",
      categoryLabel: "\u0410\u043A\u0443\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0433\u0438\u0442\u0430\u0440\u044B",
      brand: "Sigma",
      price: 38900,
      rating: 4.8,
      inStock: false,
      image: "./assets/images/real/acoustic-guitars-6.jpg",
      description: "\u041A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u044B\u0439 \u043A\u043E\u0440\u043F\u0443\u0441 Orchestra \u0441 \u0432\u0435\u0440\u0445\u043D\u0435\u0439 \u0434\u0435\u043A\u043E\u0439 \u0438\u0437 \u043C\u0430\u0441\u0441\u0438\u0432\u0430 \u043A\u0440\u0430\u0441\u043D\u043E\u0433\u043E \u0434\u0435\u0440\u0435\u0432\u0430.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Sigma",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "SIG-OME-15",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0410\u043A\u0443\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0433\u0438\u0442\u0430\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u041F\u043E\u0434 \u0437\u0430\u043A\u0430\u0437 (7\u201314 \u0434\u043D\u0435\u0439)",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/real/acoustic-guitars-6.jpg"
      ]
    },
    {
      id: 32,
      sku: "FEN-TELE-BTR",
      name: "Fender Player Telecaster Butterscotch",
      category: "electric-guitars",
      categoryLabel: "\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u0433\u0438\u0442\u0430\u0440\u044B",
      brand: "Fender",
      price: 96500,
      rating: 4.9,
      inStock: true,
      image: "./assets/images/products/item-32-w1.jpg",
      description: "\u041A\u043B\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043A\u0438\u0439 Telecaster \u0441 \u0434\u0432\u0443\u043C\u044F \u0441\u0438\u043D\u0433\u043B\u0430\u043C\u0438 Alnico V \u0438 \u0431\u0440\u0438\u0434\u0436\u0435\u043C \u0441\u043E \u0441\u0442\u0440\u0443\u043D\u0430\u043C\u0438 \u0441\u043A\u0432\u043E\u0437\u044C \u043A\u043E\u0440\u043F\u0443\u0441.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Fender",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "FEN-TELE-BTR",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u0433\u0438\u0442\u0430\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-32-w1.jpg",
        "./assets/images/products/item-32-w2.jpg",
        "./assets/images/products/item-32-w3.jpg"
      ]
    },
    {
      id: 33,
      sku: "GIB-SG-STD",
      name: "Gibson SG Standard Heritage Cherry",
      category: "electric-guitars",
      categoryLabel: "\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u0433\u0438\u0442\u0430\u0440\u044B",
      brand: "Gibson",
      price: 199e3,
      rating: 4.9,
      inStock: true,
      image: "./assets/images/products/item-33-w1.jpg",
      description: "\u041B\u0451\u0433\u043A\u0438\u0439 \u043A\u043E\u0440\u043F\u0443\u0441 \u0438\u0437 \u043C\u0430\u0445\u0430\u0433\u043E\u043D\u0438 \u0441 \u0434\u0432\u043E\u0439\u043D\u044B\u043C \u0432\u044B\u0440\u0435\u0437\u043E\u043C \u0438 \u0445\u0430\u043C\u0431\u0430\u043A\u0435\u0440\u0430\u043C\u0438 490R/490T.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Gibson",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "GIB-SG-STD",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u0433\u0438\u0442\u0430\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-33-w1.jpg",
        "./assets/images/products/item-33-w2.jpg",
        "./assets/images/products/item-33-w3.jpg"
      ]
    },
    {
      id: 34,
      sku: "ESP-EC1000-BLK",
      name: "ESP LTD EC-1000 Vintage Black",
      category: "electric-guitars",
      categoryLabel: "\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u0433\u0438\u0442\u0430\u0440\u044B",
      brand: "ESP",
      price: 112e3,
      rating: 4.8,
      inStock: true,
      image: "./assets/images/products/item-34-w1.jpg",
      description: "\u0418\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442 \u0434\u043B\u044F \u0442\u044F\u0436\u0451\u043B\u043E\u0439 \u043C\u0443\u0437\u044B\u043A\u0438 \u0441 \u0430\u043A\u0442\u0438\u0432\u043D\u044B\u043C\u0438 \u0437\u0432\u0443\u043A\u043E\u0441\u043D\u0438\u043C\u0430\u0442\u0435\u043B\u044F\u043C\u0438 EMG 81/60.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "ESP",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "ESP-EC1000-BLK",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u0433\u0438\u0442\u0430\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-34-w1.jpg",
        "./assets/images/products/item-34-w2.jpg",
        "./assets/images/products/item-34-w3.jpg"
      ]
    },
    {
      id: 35,
      sku: "JAC-SL2-BLK",
      name: "Jackson Pro Series Soloist SL2",
      category: "electric-guitars",
      categoryLabel: "\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u0433\u0438\u0442\u0430\u0440\u044B",
      brand: "Jackson",
      price: 124e3,
      rating: 4.8,
      inStock: true,
      image: "./assets/images/products/item-35-1.jpg",
      description: "\u0421\u043A\u0432\u043E\u0437\u043D\u043E\u0439 \u0433\u0440\u0438\u0444, Floyd Rose 1000 \u0438 \u0445\u0430\u043C\u0431\u0430\u043A\u0435\u0440\u044B Seymour Duncan Distortion.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Jackson",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "JAC-SL2-BLK",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u0433\u0438\u0442\u0430\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-35-1.jpg",
        "./assets/images/products/item-35-2.jpg",
        "./assets/images/products/item-35-3.jpg"
      ]
    },
    {
      id: 36,
      sku: "YAM-PAC612-V2",
      name: "Yamaha Pacifica 612VIIFM",
      category: "electric-guitars",
      categoryLabel: "\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u0433\u0438\u0442\u0430\u0440\u044B",
      brand: "Yamaha",
      price: 79900,
      rating: 4.8,
      inStock: true,
      image: "./assets/images/products/item-36-1.jpg",
      description: "\u0423\u043D\u0438\u0432\u0435\u0440\u0441\u0430\u043B\u044C\u043D\u0430\u044F \u043A\u043E\u043D\u0444\u0438\u0433\u0443\u0440\u0430\u0446\u0438\u044F HSS Seymour Duncan, \u043B\u043E\u043A\u043E\u0432\u044B\u0435 \u043A\u043E\u043B\u043A\u0438 Grover \u0438 \u0442\u0440\u0435\u043C\u043E\u043B\u043E Wilkinson.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Yamaha",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "YAM-PAC612-V2",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u0433\u0438\u0442\u0430\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-36-1.jpg",
        "./assets/images/products/item-36-2.jpg",
        "./assets/images/products/item-36-w3.jpg"
      ]
    },
    {
      id: 37,
      sku: "SCH-HELL-C1",
      name: "Schecter Hellraiser C-1 FR",
      category: "electric-guitars",
      categoryLabel: "\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u0433\u0438\u0442\u0430\u0440\u044B",
      brand: "Schecter",
      price: 109e3,
      rating: 4.7,
      inStock: false,
      image: "./assets/images/products/item-37-1.jpg",
      description: "\u0412\u043A\u043B\u0435\u0435\u043D\u043D\u044B\u0439 \u0433\u0440\u0438\u0444, 24 \u043B\u0430\u0434\u0430 X-Jumbo \u0438 \u0434\u0430\u0442\u0447\u0438\u043A\u0438 EMG 81TW/89 \u0441 \u043E\u0442\u0441\u0435\u0447\u043A\u043E\u0439.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Schecter",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "SCH-HELL-C1",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u0433\u0438\u0442\u0430\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u041F\u043E\u0434 \u0437\u0430\u043A\u0430\u0437 (7\u201314 \u0434\u043D\u0435\u0439)",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-37-1.jpg",
        "./assets/images/products/item-37-2.jpg",
        "./assets/images/products/item-37-3.jpg"
      ]
    },
    {
      id: 38,
      sku: "FEN-JBASS-3TS",
      name: "Fender Player Jazz Bass 3-Tone Sunburst",
      category: "bass-guitars",
      categoryLabel: "\u0411\u0430\u0441-\u0433\u0438\u0442\u0430\u0440\u044B",
      brand: "Fender",
      price: 102e3,
      rating: 4.9,
      inStock: true,
      image: "./assets/images/products/item-38-w1.jpg",
      description: "\u041A\u043B\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043A\u0438\u0439 4-\u0441\u0442\u0440\u0443\u043D\u043D\u044B\u0439 Jazz Bass \u0441 \u0434\u0432\u0443\u043C\u044F \u0441\u0438\u043D\u0433\u043B\u0430\u043C\u0438 Alnico V \u0438 \u0442\u043E\u043D\u043A\u0438\u043C \u0433\u0440\u0438\u0444\u043E\u043C.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Fender",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "FEN-JBASS-3TS",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0411\u0430\u0441-\u0433\u0438\u0442\u0430\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-38-w1.jpg",
        "./assets/images/products/item-38-w2.jpg",
        "./assets/images/products/item-38-w3.jpg"
      ]
    },
    {
      id: 39,
      sku: "FEN-PBASS-BLK",
      name: "Fender Player Precision Bass Black",
      category: "bass-guitars",
      categoryLabel: "\u0411\u0430\u0441-\u0433\u0438\u0442\u0430\u0440\u044B",
      brand: "Fender",
      price: 99e3,
      rating: 4.9,
      inStock: true,
      image: "./assets/images/products/item-39-w1.jpg",
      description: "\u041B\u0435\u0433\u0435\u043D\u0434\u0430\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0431\u0438\u0432\u043D\u043E\u0439 \u0442\u043E\u043D \u0441\u043F\u043B\u0438\u0442-\u043A\u043E\u0439\u043B\u0430 Precision Bass \u0434\u043B\u044F \u0440\u043E\u043A- \u0438 \u043F\u043E\u043F-\u043C\u0438\u043A\u0441\u0430.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Fender",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "FEN-PBASS-BLK",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0411\u0430\u0441-\u0433\u0438\u0442\u0430\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-39-w1.jpg",
        "./assets/images/products/item-39-w2.jpg",
        "./assets/images/products/item-39-w3.jpg"
      ]
    },
    {
      id: 40,
      sku: "YAM-TRBX304-BK",
      name: "Yamaha TRBX304 Black",
      category: "bass-guitars",
      categoryLabel: "\u0411\u0430\u0441-\u0433\u0438\u0442\u0430\u0440\u044B",
      brand: "Yamaha",
      price: 46900,
      rating: 4.8,
      inStock: true,
      image: "./assets/images/products/item-40-1.jpg",
      description: "4-\u0441\u0442\u0440\u0443\u043D\u043D\u044B\u0439 \u0431\u0430\u0441 \u0441 \u0430\u043A\u0442\u0438\u0432\u043D\u044B\u043C 2-\u043F\u043E\u043B\u043E\u0441\u043D\u044B\u043C \u044D\u043A\u0432\u0430\u043B\u0430\u0439\u0437\u0435\u0440\u043E\u043C \u0438 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u0435\u043B\u0435\u043C Performance EQ.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Yamaha",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "YAM-TRBX304-BK",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0411\u0430\u0441-\u0433\u0438\u0442\u0430\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-40-1.jpg",
        "./assets/images/products/item-40-2.jpg",
        "./assets/images/products/item-40-w3.jpg"
      ]
    },
    {
      id: 41,
      sku: "YAM-BB434-TBS",
      name: "Yamaha BB434 Tobacco Brown Sunburst",
      category: "bass-guitars",
      categoryLabel: "\u0411\u0430\u0441-\u0433\u0438\u0442\u0430\u0440\u044B",
      brand: "Yamaha",
      price: 62900,
      rating: 4.8,
      inStock: true,
      image: "./assets/images/products/item-41-1.jpg",
      description: "\u0411\u043E\u043B\u0447\u0451\u043D\u044B\u0439 \u0433\u0440\u0438\u0444 \u043D\u0430 6 \u0432\u0438\u043D\u0442\u0430\u0445, \u0434\u0430\u0442\u0447\u0438\u043A\u0438 V5 Alnico \u0438 \u0432\u0438\u043D\u0442\u0430\u0436\u043D\u044B\u0439 \u0441\u0442\u0438\u043B\u044C \u0441\u0435\u0440\u0438\u0438 BB.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Yamaha",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "YAM-BB434-TBS",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0411\u0430\u0441-\u0433\u0438\u0442\u0430\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-41-1.jpg",
        "./assets/images/products/item-41-2.jpg",
        "./assets/images/products/item-41-3.jpg"
      ]
    },
    {
      id: 42,
      sku: "IBZ-SR500E-BM",
      name: "Ibanez SR500E Brown Mahogany",
      category: "bass-guitars",
      categoryLabel: "\u0411\u0430\u0441-\u0433\u0438\u0442\u0430\u0440\u044B",
      brand: "Ibanez",
      price: 78500,
      rating: 4.8,
      inStock: true,
      image: "./assets/images/products/item-42-1.jpg",
      description: "\u0423\u043B\u044C\u0442\u0440\u0430\u0442\u043E\u043D\u043A\u0438\u0439 5-\u0441\u043B\u043E\u0439\u043D\u044B\u0439 \u0433\u0440\u0438\u0444, \u0434\u0430\u0442\u0447\u0438\u043A\u0438 Bartolini BH2 \u0438 3-\u043F\u043E\u043B\u043E\u0441\u043D\u044B\u0439 \u043F\u0440\u0435\u0430\u043C\u043F.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Ibanez",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "IBZ-SR500E-BM",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0411\u0430\u0441-\u0433\u0438\u0442\u0430\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-42-1.jpg",
        "./assets/images/products/item-42-2.jpg",
        "./assets/images/products/item-42-3.jpg"
      ]
    },
    {
      id: 43,
      sku: "MM-STING4-MNT",
      name: "Sterling by Music Man StingRay Ray4",
      category: "bass-guitars",
      categoryLabel: "\u0411\u0430\u0441-\u0433\u0438\u0442\u0430\u0440\u044B",
      brand: "Music Man",
      price: 49900,
      rating: 4.7,
      inStock: true,
      image: "./assets/images/products/item-43-1.jpg",
      description: "\u0423\u0437\u043D\u0430\u0432\u0430\u0435\u043C\u044B\u0439 \u0444\u0430\u043D\u043A\u043E\u0432\u044B\u0439 \u0440\u044B\u043A \u0431\u0440\u0438\u0434\u0436\u0435\u0432\u043E\u0433\u043E \u0445\u0430\u043C\u0431\u0430\u043A\u0435\u0440\u0430 \u0441 \u0430\u043A\u0442\u0438\u0432\u043D\u044B\u043C 2-\u043F\u043E\u043B\u043E\u0441\u043D\u044B\u043C \u043F\u0440\u0435\u0430\u043C\u043F\u043E\u043C.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Music Man",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "MM-STING4-MNT",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0411\u0430\u0441-\u0433\u0438\u0442\u0430\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-43-1.jpg",
        "./assets/images/products/item-43-2.jpg",
        "./assets/images/products/item-43-3.jpg"
      ]
    },
    {
      id: 44,
      sku: "SQ-CV70-JB",
      name: "Squier Classic Vibe 70s Jazz Bass",
      category: "bass-guitars",
      categoryLabel: "\u0411\u0430\u0441-\u0433\u0438\u0442\u0430\u0440\u044B",
      brand: "Squier",
      price: 54900,
      rating: 4.8,
      inStock: true,
      image: "./assets/images/products/item-44-1.jpg",
      description: "\u0412\u0438\u043D\u0442\u0430\u0436\u043D\u044B\u0439 \u0434\u0438\u0437\u0430\u0439\u043D 70-\u0445 \u0441 \u0431\u043B\u043E\u0447\u043D\u044B\u043C\u0438 \u0438\u043D\u043A\u0440\u0443\u0441\u0442\u0430\u0446\u0438\u044F\u043C\u0438 \u043D\u0430 \u043A\u043B\u0435\u043D\u043E\u0432\u043E\u0439 \u043D\u0430\u043A\u043B\u0430\u0434\u043A\u0435.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Squier",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "SQ-CV70-JB",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0411\u0430\u0441-\u0433\u0438\u0442\u0430\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-44-1.jpg",
        "./assets/images/products/item-44-2.jpg",
        "./assets/images/products/item-44-3.jpg"
      ]
    },
    {
      id: 45,
      sku: "COR-ACT5-OPB",
      name: "Cort Action V Plus 5-String",
      category: "bass-guitars",
      categoryLabel: "\u0411\u0430\u0441-\u0433\u0438\u0442\u0430\u0440\u044B",
      brand: "Cort",
      price: 32900,
      rating: 4.6,
      inStock: true,
      image: "./assets/images/products/item-45-w1.jpg",
      description: "\u0414\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u0439 5-\u0441\u0442\u0440\u0443\u043D\u043D\u044B\u0439 \u0431\u0430\u0441 \u0441 \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0439 \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u0438\u043A\u043E\u0439 \u0438 \u044D\u0440\u0433\u043E\u043D\u043E\u043C\u0438\u0447\u043D\u044B\u043C \u043A\u043E\u0440\u043F\u0443\u0441\u043E\u043C.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Cort",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "COR-ACT5-OPB",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0411\u0430\u0441-\u0433\u0438\u0442\u0430\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-45-w1.jpg",
        "./assets/images/products/item-45-w2.jpg",
        "./assets/images/products/item-45-w3.jpg"
      ]
    },
    {
      id: 46,
      sku: "GIB-THUNDER-EB",
      name: "Gibson Thunderbird Bass Heritage",
      category: "bass-guitars",
      categoryLabel: "\u0411\u0430\u0441-\u0433\u0438\u0442\u0430\u0440\u044B",
      brand: "Gibson",
      price: 245e3,
      rating: 4.9,
      inStock: false,
      image: "./assets/images/products/item-46-1.jpg",
      description: "\u0421\u043A\u0432\u043E\u0437\u043D\u043E\u0439 9-\u0441\u043B\u043E\u0439\u043D\u044B\u0439 \u0433\u0440\u0438\u0444 \u043C\u0430\u0445\u0430\u0433\u043E\u043D\u0438/\u043E\u0440\u0435\u0445 \u0438 \u043C\u043E\u0449\u043D\u044B\u0435 \u0445\u0430\u043C\u0431\u0430\u043A\u0435\u0440\u044B Rhythm & Lead.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Gibson",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "GIB-THUNDER-EB",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0411\u0430\u0441-\u0433\u0438\u0442\u0430\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u041F\u043E\u0434 \u0437\u0430\u043A\u0430\u0437 (7\u201314 \u0434\u043D\u0435\u0439)",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-46-1.jpg",
        "./assets/images/products/item-46-2.jpg",
        "./assets/images/products/item-46-3.jpg"
      ]
    },
    {
      id: 47,
      sku: "SIR-V7-ALDER",
      name: "Sire Marcus Miller V7 Alder 4",
      category: "bass-guitars",
      categoryLabel: "\u0411\u0430\u0441-\u0433\u0438\u0442\u0430\u0440\u044B",
      brand: "Sire",
      price: 74900,
      rating: 4.9,
      inStock: true,
      image: "./assets/images/products/item-47-w1.jpg",
      description: "\u041F\u0440\u0435\u0430\u043C\u043F Marcus Heritage-3 \u0441 \u043F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u0438\u0447\u0435\u0441\u043A\u043E\u0439 \u0441\u0435\u0440\u0435\u0434\u0438\u043D\u043E\u0439 \u0438 \u0441\u043A\u0440\u0443\u0433\u043B\u0451\u043D\u043D\u044B\u043C\u0438 \u043A\u0440\u0430\u044F\u043C\u0438 \u043D\u0430\u043A\u043B\u0430\u0434\u043A\u0438.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Sire",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "SIR-V7-ALDER",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0411\u0430\u0441-\u0433\u0438\u0442\u0430\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-47-w1.jpg",
        "./assets/images/products/item-47-w2.jpg",
        "./assets/images/products/item-47-w3.jpg"
      ]
    },
    {
      id: 48,
      sku: "YAM-RYDEEN-BLK",
      name: "Yamaha Rydeen 5-Piece Drum Set",
      category: "drums",
      categoryLabel: "\u0411\u0430\u0440\u0430\u0431\u0430\u043D\u044B \u0438 \u0443\u0434\u0430\u0440\u043D\u044B\u0435",
      brand: "Yamaha",
      price: 79900,
      rating: 4.8,
      inStock: true,
      image: "./assets/images/products/item-48-w1.jpg",
      description: "\u041D\u0430\u0434\u0451\u0436\u043D\u0430\u044F 5-\u0431\u0430\u0440\u0430\u0431\u0430\u043D\u043D\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 Yamaha \u0441 \u0448\u0430\u0440\u043E\u0432\u044B\u043C\u0438 \u0434\u0435\u0440\u0436\u0430\u0442\u0435\u043B\u044F\u043C\u0438 \u0442\u043E\u043C\u043E\u0432 \u0438 \u0441\u0442\u043E\u0439\u043A\u0430\u043C\u0438.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Yamaha",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "YAM-RYDEEN-BLK",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0411\u0430\u0440\u0430\u0431\u0430\u043D\u044B \u0438 \u0443\u0434\u0430\u0440\u043D\u044B\u0435",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-48-w1.jpg",
        "./assets/images/products/item-48-w2.jpg",
        "./assets/images/products/item-48-w3.jpg"
      ]
    },
    {
      id: 49,
      sku: "MAP-MARS-5P",
      name: "Mapex Mars 5-Piece Birch Shell Pack",
      category: "drums",
      categoryLabel: "\u0411\u0430\u0440\u0430\u0431\u0430\u043D\u044B \u0438 \u0443\u0434\u0430\u0440\u043D\u044B\u0435",
      brand: "Mapex",
      price: 84500,
      rating: 4.7,
      inStock: true,
      image: "./assets/images/products/item-49-1.jpg",
      description: "100% \u0431\u0435\u0440\u0451\u0437\u043E\u0432\u044B\u0435 \u043A\u043E\u0440\u043F\u0443\u0441\u0430 \u0441\u043E \u0441\u043A\u043E\u0448\u0435\u043D\u043D\u043E\u0439 \u043A\u0440\u043E\u043C\u043A\u043E\u0439 SONIClear \u0434\u043B\u044F \u0431\u044B\u0441\u0442\u0440\u043E\u0439 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Mapex",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "MAP-MARS-5P",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0411\u0430\u0440\u0430\u0431\u0430\u043D\u044B \u0438 \u0443\u0434\u0430\u0440\u043D\u044B\u0435",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-49-1.jpg",
        "./assets/images/products/item-49-2.jpg",
        "./assets/images/products/item-49-3.jpg"
      ]
    },
    {
      id: 50,
      sku: "ALES-NITRO-MAX",
      name: "Alesis Nitro Max Kit",
      category: "drums",
      categoryLabel: "\u0411\u0430\u0440\u0430\u0431\u0430\u043D\u044B \u0438 \u0443\u0434\u0430\u0440\u043D\u044B\u0435",
      brand: "Alesis",
      price: 54900,
      rating: 4.7,
      inStock: true,
      image: "./assets/images/products/item-50-1.jpg",
      description: "\u0422\u0438\u0445\u0430\u044F \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u0430\u044F \u0443\u0434\u0430\u0440\u043D\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u0441 \u0441\u0435\u0442\u0447\u0430\u0442\u044B\u043C\u0438 \u043F\u044D\u0434\u0430\u043C\u0438 \u0438 Bluetooth-\u043F\u0440\u0438\u0451\u043C\u043D\u0438\u043A\u043E\u043C.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Alesis",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "ALES-NITRO-MAX",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0411\u0430\u0440\u0430\u0431\u0430\u043D\u044B \u0438 \u0443\u0434\u0430\u0440\u043D\u044B\u0435",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-50-1.jpg",
        "./assets/images/products/item-50-3.jpg",
        "./assets/images/products/item-50-w3.jpg"
      ]
    },
    {
      id: 51,
      sku: "ROL-TD07-DMK",
      name: "Roland TD-07DMK V-Drums",
      category: "drums",
      categoryLabel: "\u0411\u0430\u0440\u0430\u0431\u0430\u043D\u044B \u0438 \u0443\u0434\u0430\u0440\u043D\u044B\u0435",
      brand: "Roland",
      price: 109e3,
      rating: 4.8,
      inStock: true,
      image: "./assets/images/products/item-51-2.jpg",
      description: "\u041A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u0430\u044F \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u0441 \u0434\u0432\u0443\u0445\u0441\u043B\u043E\u0439\u043D\u044B\u043C\u0438 \u0441\u0435\u0442\u043A\u0430\u043C\u0438 \u0438 USB Audio/MIDI.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Roland",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "ROL-TD07-DMK",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0411\u0430\u0440\u0430\u0431\u0430\u043D\u044B \u0438 \u0443\u0434\u0430\u0440\u043D\u044B\u0435",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-51-2.jpg",
        "./assets/images/products/item-51-3.jpg",
        "./assets/images/products/item-51-w3.jpg"
      ]
    },
    {
      id: 52,
      sku: "SAB-XSR-PACK",
      name: "Sabian XSR Performance Cymbal Set",
      category: "drums",
      categoryLabel: "\u0411\u0430\u0440\u0430\u0431\u0430\u043D\u044B \u0438 \u0443\u0434\u0430\u0440\u043D\u044B\u0435",
      brand: "Sabian",
      price: 76500,
      rating: 4.8,
      inStock: true,
      image: "./assets/images/products/item-52-w1.jpg",
      description: '\u0423\u043D\u0438\u0432\u0435\u0440\u0441\u0430\u043B\u044C\u043D\u044B\u0439 \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442 \u0442\u0430\u0440\u0435\u043B\u043E\u043A \u0438\u0437 \u0431\u0440\u043E\u043D\u0437\u044B B20: 14" Hats, 16" Crash, 20" Ride.',
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Sabian",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "SAB-XSR-PACK",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0411\u0430\u0440\u0430\u0431\u0430\u043D\u044B \u0438 \u0443\u0434\u0430\u0440\u043D\u044B\u0435",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-52-w1.jpg",
        "./assets/images/products/item-52-w2.jpg"
      ]
    },
    {
      id: 53,
      sku: "GRE-CAT-MAPLE",
      name: "Gretsch Catalina Maple 5-Piece",
      category: "drums",
      categoryLabel: "\u0411\u0430\u0440\u0430\u0431\u0430\u043D\u044B \u0438 \u0443\u0434\u0430\u0440\u043D\u044B\u0435",
      brand: "Gretsch",
      price: 135e3,
      rating: 4.9,
      inStock: false,
      image: "./assets/images/products/item-53-1.jpg",
      description: "7-\u0441\u043B\u043E\u0439\u043D\u044B\u0435 \u043A\u043B\u0435\u043D\u043E\u0432\u044B\u0435 \u043A\u043E\u0440\u043F\u0443\u0441\u0430 Gretsch Formula \u0441 \u043A\u0440\u043E\u043C\u043A\u043E\u0439 30 \u0433\u0440\u0430\u0434\u0443\u0441\u043E\u0432.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Gretsch",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "GRE-CAT-MAPLE",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0411\u0430\u0440\u0430\u0431\u0430\u043D\u044B \u0438 \u0443\u0434\u0430\u0440\u043D\u044B\u0435",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u041F\u043E\u0434 \u0437\u0430\u043A\u0430\u0437 (7\u201314 \u0434\u043D\u0435\u0439)",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-53-1.jpg",
        "./assets/images/products/item-53-2.jpg",
        "./assets/images/products/item-53-3.jpg"
      ]
    },
    {
      id: 54,
      sku: "YAM-P145-BK",
      name: "Yamaha P-145 Digital Piano",
      category: "pianos",
      categoryLabel: "\u0420\u043E\u044F\u043B\u0438 \u0438 \u043F\u0438\u0430\u043D\u0438\u043D\u043E",
      brand: "Yamaha",
      price: 59900,
      rating: 4.8,
      inStock: true,
      image: "./assets/images/products/item-54-1.jpg",
      description: "\u041A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u043E\u0435 \u0446\u0438\u0444\u0440\u043E\u0432\u043E\u0435 \u043F\u0438\u0430\u043D\u0438\u043D\u043E \u0441 \u043E\u0431\u043D\u043E\u0432\u043B\u0451\u043D\u043D\u043E\u0439 \u043C\u0435\u0445\u0430\u043D\u0438\u043A\u043E\u0439 GHC (88 \u043A\u043B\u0430\u0432\u0438\u0448) \u0438 \u0442\u0435\u043C\u0431\u0440\u043E\u043C CFIIIS.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Yamaha",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "YAM-P145-BK",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0420\u043E\u044F\u043B\u0438 \u0438 \u043F\u0438\u0430\u043D\u0438\u043D\u043E",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-54-1.jpg",
        "./assets/images/products/item-54-2.jpg",
        "./assets/images/products/item-54-3.jpg"
      ]
    },
    {
      id: 55,
      sku: "YAM-CLP735-B",
      name: "Yamaha Clavinova CLP-735 Black",
      category: "pianos",
      categoryLabel: "\u0420\u043E\u044F\u043B\u0438 \u0438 \u043F\u0438\u0430\u043D\u0438\u043D\u043E",
      brand: "Yamaha",
      price: 249e3,
      rating: 5,
      inStock: true,
      image: "./assets/images/products/item-55-w1.jpg",
      description: "\u041A\u043E\u0440\u043F\u0443\u0441\u043D\u043E\u0435 \u0446\u0438\u0444\u0440\u043E\u0432\u043E\u0435 \u043F\u0438\u0430\u043D\u0438\u043D\u043E \u0441 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u043E\u0439 GrandTouch-S \u0438 \u0431\u0438\u043D\u0430\u0443\u0440\u0430\u043B\u044C\u043D\u044B\u043C \u0441\u044D\u043C\u043F\u043B\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435\u043C CFX \u0438 B\xF6sendorfer.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Yamaha",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "YAM-CLP735-B",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0420\u043E\u044F\u043B\u0438 \u0438 \u043F\u0438\u0430\u043D\u0438\u043D\u043E",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-55-w1.jpg"
      ]
    },
    {
      id: 56,
      sku: "KAW-ES120-BK",
      name: "Kawai ES120 Filo Black",
      category: "pianos",
      categoryLabel: "\u0420\u043E\u044F\u043B\u0438 \u0438 \u043F\u0438\u0430\u043D\u0438\u043D\u043E",
      brand: "Kawai",
      price: 78900,
      rating: 4.8,
      inStock: true,
      image: "./assets/images/real/pianos-6.jpg",
      description: "\u041F\u043E\u0440\u0442\u0430\u0442\u0438\u0432\u043D\u043E\u0435 \u0446\u0438\u0444\u0440\u043E\u0432\u043E\u0435 \u043F\u0438\u0430\u043D\u0438\u043D\u043E \u0441 \u043C\u0435\u0445\u0430\u043D\u0438\u043A\u043E\u0439 Responsive Hammer Compact \u0438 \u0442\u0435\u043C\u0431\u0440\u0430\u043C\u0438 Shigeru Kawai.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Kawai",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "KAW-ES120-BK",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0420\u043E\u044F\u043B\u0438 \u0438 \u043F\u0438\u0430\u043D\u0438\u043D\u043E",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/real/pianos-6.jpg"
      ]
    },
    {
      id: 57,
      sku: "KAW-GL10-PEP",
      name: "Kawai GL-10 Baby Grand Piano",
      category: "pianos",
      categoryLabel: "\u0420\u043E\u044F\u043B\u0438 \u0438 \u043F\u0438\u0430\u043D\u0438\u043D\u043E",
      brand: "Kawai",
      price: 129e4,
      rating: 4.9,
      inStock: true,
      image: "./assets/images/products/item-57-1.jpg",
      description: "\u041C\u0438\u043D\u044C\u043E\u043D-\u0440\u043E\u044F\u043B\u044C \u0434\u043B\u0438\u043D\u043E\u0439 153 \u0441\u043C \u0441 \u043A\u0430\u0440\u0431\u043E\u043D\u043E\u0432\u043E\u0439 \u043C\u0435\u0445\u0430\u043D\u0438\u043A\u043E\u0439 Millennium III.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Kawai",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "KAW-GL10-PEP",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0420\u043E\u044F\u043B\u0438 \u0438 \u043F\u0438\u0430\u043D\u0438\u043D\u043E",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-57-1.jpg",
        "./assets/images/products/item-57-2.jpg",
        "./assets/images/products/item-57-3.jpg"
      ]
    },
    {
      id: 58,
      sku: "YAM-U1-PE",
      name: "Yamaha U1 Acoustic Upright Piano",
      category: "pianos",
      categoryLabel: "\u0420\u043E\u044F\u043B\u0438 \u0438 \u043F\u0438\u0430\u043D\u0438\u043D\u043E",
      brand: "Yamaha",
      price: 118e4,
      rating: 5,
      inStock: true,
      image: "./assets/images/products/item-58-w1.jpg",
      description: "\u041B\u0435\u0433\u0435\u043D\u0434\u0430\u0440\u043D\u043E\u0435 \u044F\u043F\u043E\u043D\u0441\u043A\u043E\u0435 \u043A\u043E\u043D\u0446\u0435\u0440\u0442\u043D\u043E\u0435 \u043F\u0438\u0430\u043D\u0438\u043D\u043E \u0432\u044B\u0441\u043E\u0442\u043E\u0439 121 \u0441\u043C \u2014 \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442 \u043C\u0443\u0437\u044B\u043A\u0430\u043B\u044C\u043D\u044B\u0445 \u043A\u043E\u043D\u0441\u0435\u0440\u0432\u0430\u0442\u043E\u0440\u0438\u0439.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Yamaha",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "YAM-U1-PE",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0420\u043E\u044F\u043B\u0438 \u0438 \u043F\u0438\u0430\u043D\u0438\u043D\u043E",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-58-w1.jpg",
        "./assets/images/products/item-58-w2.jpg",
        "./assets/images/products/item-58-w3.jpg"
      ]
    },
    {
      id: 59,
      sku: "YAM-MODX6-PL",
      name: "Yamaha MODX6+",
      category: "synthesizers",
      categoryLabel: "\u0421\u0438\u043D\u0442\u0435\u0437\u0430\u0442\u043E\u0440\u044B",
      brand: "Yamaha",
      price: 189e3,
      rating: 4.9,
      inStock: true,
      image: "./assets/images/products/item-59-1.jpg",
      description: "\u041C\u043E\u0449\u043D\u0430\u044F \u0440\u0430\u0431\u043E\u0447\u0430\u044F \u0441\u0442\u0430\u043D\u0446\u0438\u044F \u043D\u0430 \u0431\u0430\u0437\u0435 \u0434\u0432\u0438\u0436\u043A\u043E\u0432 AWM2 \u0438 FM-X \u0441 \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u043B\u0435\u0440\u043E\u043C Super Knob.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Yamaha",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "YAM-MODX6-PL",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0421\u0438\u043D\u0442\u0435\u0437\u0430\u0442\u043E\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-59-1.jpg",
        "./assets/images/products/item-59-2.jpg",
        "./assets/images/products/item-59-3.jpg"
      ]
    },
    {
      id: 60,
      sku: "KOR-MINILOG-XD",
      name: "Korg Minilogue XD",
      category: "synthesizers",
      categoryLabel: "\u0421\u0438\u043D\u0442\u0435\u0437\u0430\u0442\u043E\u0440\u044B",
      brand: "Korg",
      price: 74900,
      rating: 4.9,
      inStock: true,
      image: "./assets/images/products/item-60-w1.jpg",
      description: "4-\u0433\u043E\u043B\u043E\u0441\u043D\u044B\u0439 \u0430\u043D\u0430\u043B\u043E\u0433\u043E\u0432\u044B\u0439 \u043F\u043E\u043B\u0438\u0444\u043E\u043D\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0441\u0438\u043D\u0442\u0435\u0437\u0430\u0442\u043E\u0440 \u0441 \u0446\u0438\u0444\u0440\u043E\u0432\u044B\u043C \u043C\u0443\u043B\u044C\u0442\u0438-\u0434\u0432\u0438\u0436\u043A\u043E\u043C \u0438 \u0441\u0435\u043A\u0432\u0435\u043D\u0441\u043E\u0440\u043E\u043C.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Korg",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "KOR-MINILOG-XD",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0421\u0438\u043D\u0442\u0435\u0437\u0430\u0442\u043E\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-60-w1.jpg",
        "./assets/images/products/item-60-w2.jpg",
        "./assets/images/products/item-60-w3.jpg"
      ]
    },
    {
      id: 61,
      sku: "ROL-JUNO-DS61",
      name: "Roland JUNO-DS61",
      category: "synthesizers",
      categoryLabel: "\u0421\u0438\u043D\u0442\u0435\u0437\u0430\u0442\u043E\u0440\u044B",
      brand: "Roland",
      price: 89e3,
      rating: 4.8,
      inStock: true,
      image: "./assets/images/products/item-61-1.jpg",
      description: "\u041B\u0451\u0433\u043A\u0438\u0439 \u0441\u0446\u0435\u043D\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0441\u0438\u043D\u0442\u0435\u0437\u0430\u0442\u043E\u0440 \u0441 \u0432\u043E\u043A\u043E\u0434\u0435\u0440\u043E\u043C, \u0444\u0440\u0430\u0437\u043E\u0432\u044B\u043C\u0438 \u043F\u044D\u0434\u0430\u043C\u0438 \u0438 1200+ \u0442\u0435\u043C\u0431\u0440\u0430\u043C\u0438.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Roland",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "ROL-JUNO-DS61",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0421\u0438\u043D\u0442\u0435\u0437\u0430\u0442\u043E\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-61-1.jpg",
        "./assets/images/products/item-61-2.jpg",
        "./assets/images/products/item-61-3.jpg"
      ]
    },
    {
      id: 62,
      sku: "ROL-FANTOM-06",
      name: "Roland FANTOM-06",
      category: "synthesizers",
      categoryLabel: "\u0421\u0438\u043D\u0442\u0435\u0437\u0430\u0442\u043E\u0440\u044B",
      brand: "Roland",
      price: 195e3,
      rating: 4.9,
      inStock: true,
      image: "./assets/images/products/item-62-w1.jpg",
      description: "\u0424\u043B\u0430\u0433\u043C\u0430\u043D\u0441\u043A\u0430\u044F \u0440\u0430\u0431\u043E\u0447\u0430\u044F \u0441\u0442\u0430\u043D\u0446\u0438\u044F \u0441 \u0434\u0432\u0438\u0436\u043A\u043E\u043C ZEN-Core, \u0441\u044D\u043C\u043F\u043B\u0435\u0440\u043E\u043C \u0438 \u0441\u0435\u043D\u0441\u043E\u0440\u043D\u044B\u043C \u0434\u0438\u0441\u043F\u043B\u0435\u0435\u043C.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Roland",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "ROL-FANTOM-06",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0421\u0438\u043D\u0442\u0435\u0437\u0430\u0442\u043E\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-62-w1.jpg",
        "./assets/images/products/item-62-w2.jpg",
        "./assets/images/products/item-62-w3.jpg"
      ]
    },
    {
      id: 63,
      sku: "NOR-STAGE4-73",
      name: "Nord Stage 4 Compact 73",
      category: "synthesizers",
      categoryLabel: "\u0421\u0438\u043D\u0442\u0435\u0437\u0430\u0442\u043E\u0440\u044B",
      brand: "Nord",
      price: 485e3,
      rating: 5,
      inStock: true,
      image: "./assets/images/products/item-63-1.jpg",
      description: "\u042D\u0442\u0430\u043B\u043E\u043D\u043D\u044B\u0439 \u0441\u0446\u0435\u043D\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442 \u0441 \u0442\u0440\u0435\u043C\u044F \u043D\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043C\u044B\u043C\u0438 \u0441\u0435\u043A\u0446\u0438\u044F\u043C\u0438: Organ, Piano \u0438 Synth.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Nord",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "NOR-STAGE4-73",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0421\u0438\u043D\u0442\u0435\u0437\u0430\u0442\u043E\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-63-1.jpg",
        "./assets/images/products/item-63-2.jpg",
        "./assets/images/products/item-63-3.jpg"
      ]
    },
    {
      id: 64,
      sku: "ART-MINIFREAK",
      name: "Arturia MiniFreak",
      category: "synthesizers",
      categoryLabel: "\u0421\u0438\u043D\u0442\u0435\u0437\u0430\u0442\u043E\u0440\u044B",
      brand: "Arturia",
      price: 66900,
      rating: 4.8,
      inStock: true,
      image: "./assets/images/products/item-64-1.jpg",
      description: "6-\u0433\u043E\u043B\u043E\u0441\u043D\u044B\u0439 \u0433\u0438\u0431\u0440\u0438\u0434\u043D\u044B\u0439 \u043F\u043E\u043B\u0438\u0444\u043E\u043D\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0441\u0438\u043D\u0442\u0435\u0437\u0430\u0442\u043E\u0440 \u0441 \u0434\u0432\u0443\u043C\u044F \u0446\u0438\u0444\u0440\u043E\u0432\u044B\u043C\u0438 \u0434\u0432\u0438\u0436\u043A\u0430\u043C\u0438 \u0438 \u0430\u043D\u0430\u043B\u043E\u0433\u043E\u0432\u044B\u043C\u0438 \u0444\u0438\u043B\u044C\u0442\u0440\u0430\u043C\u0438.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Arturia",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "ART-MINIFREAK",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0421\u0438\u043D\u0442\u0435\u0437\u0430\u0442\u043E\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-64-1.jpg",
        "./assets/images/products/item-64-2.jpg",
        "./assets/images/products/item-64-3.jpg"
      ]
    },
    {
      id: 65,
      sku: "MOO-SUB37-SUB",
      name: "Moog Subsequent 37",
      category: "synthesizers",
      categoryLabel: "\u0421\u0438\u043D\u0442\u0435\u0437\u0430\u0442\u043E\u0440\u044B",
      brand: "Moog",
      price: 229e3,
      rating: 5,
      inStock: true,
      image: "./assets/images/products/item-65-1.jpg",
      description: "\u041F\u0430\u0440\u0430\u0444\u043E\u043D\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0430\u043D\u0430\u043B\u043E\u0433\u043E\u0432\u044B\u0439 \u0441\u0438\u043D\u0442\u0435\u0437\u0430\u0442\u043E\u0440 \u0441 \u043A\u043B\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043A\u0438\u043C \u043B\u0435\u0441\u0442\u043D\u0438\u0447\u043D\u044B\u043C \u0444\u0438\u043B\u044C\u0442\u0440\u043E\u043C Moog.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Moog",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "MOO-SUB37-SUB",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0421\u0438\u043D\u0442\u0435\u0437\u0430\u0442\u043E\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-65-1.jpg",
        "./assets/images/products/item-65-2.jpg",
        "./assets/images/products/item-65-3.jpg"
      ]
    },
    {
      id: 66,
      sku: "BEH-DEEPMIND12",
      name: "Behringer DeepMind 12",
      category: "synthesizers",
      categoryLabel: "\u0421\u0438\u043D\u0442\u0435\u0437\u0430\u0442\u043E\u0440\u044B",
      brand: "Behringer",
      price: 94e3,
      rating: 4.7,
      inStock: true,
      image: "./assets/images/products/item-66-2.jpg",
      description: "12-\u0433\u043E\u043B\u043E\u0441\u043D\u044B\u0439 \u0430\u043D\u0430\u043B\u043E\u0433\u043E\u0432\u044B\u0439 \u0441\u0438\u043D\u0442\u0435\u0437\u0430\u0442\u043E\u0440 \u0441 \u043F\u0440\u043E\u0446\u0435\u0441\u0441\u043E\u0440\u043E\u043C \u044D\u0444\u0444\u0435\u043A\u0442\u043E\u0432 TC Electronic \u0438 \u043C\u0430\u0442\u0440\u0438\u0446\u0435\u0439 \u043C\u043E\u0434\u0443\u043B\u044F\u0446\u0438\u0438.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Behringer",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "BEH-DEEPMIND12",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0421\u0438\u043D\u0442\u0435\u0437\u0430\u0442\u043E\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-66-2.jpg",
        "./assets/images/products/item-66-w2.jpg",
        "./assets/images/products/item-66-w3.jpg"
      ]
    },
    {
      id: 67,
      sku: "KOR-OPSIIX-SE",
      name: "Korg opsix Altered FM Synth",
      category: "synthesizers",
      categoryLabel: "\u0421\u0438\u043D\u0442\u0435\u0437\u0430\u0442\u043E\u0440\u044B",
      brand: "Korg",
      price: 69500,
      rating: 4.8,
      inStock: false,
      image: "./assets/images/products/item-67-1.jpg",
      description: "6-\u043E\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u043D\u044B\u0439 FM-\u0441\u0438\u043D\u0442\u0435\u0437\u0430\u0442\u043E\u0440 \u0441 \u0443\u0434\u043E\u0431\u043D\u044B\u043C\u0438 \u0444\u0435\u0439\u0434\u0435\u0440\u0430\u043C\u0438 \u043E\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u043E\u0432 \u0438 \u0432\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u044B\u043C \u043E\u0441\u0446\u0438\u043B\u043B\u043E\u0433\u0440\u0430\u0444\u043E\u043C.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Korg",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "KOR-OPSIIX-SE",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0421\u0438\u043D\u0442\u0435\u0437\u0430\u0442\u043E\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u041F\u043E\u0434 \u0437\u0430\u043A\u0430\u0437 (7\u201314 \u0434\u043D\u0435\u0439)",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-67-1.jpg",
        "./assets/images/products/item-67-3.jpg",
        "./assets/images/products/item-67-w3.jpg"
      ]
    },
    {
      id: 68,
      sku: "NOV-SUMMIT-16",
      name: "Novation Summit 16-Voice",
      category: "synthesizers",
      categoryLabel: "\u0421\u0438\u043D\u0442\u0435\u0437\u0430\u0442\u043E\u0440\u044B",
      brand: "Novation",
      price: 239e3,
      rating: 4.9,
      inStock: true,
      image: "./assets/images/products/item-68-w1.jpg",
      description: "16-\u0433\u043E\u043B\u043E\u0441\u043D\u044B\u0439 \u0431\u0438\u0442\u0435\u043C\u0431\u0440\u0430\u043B\u044C\u043D\u044B\u0439 \u0433\u0438\u0431\u0440\u0438\u0434\u043D\u044B\u0439 \u0441\u0438\u043D\u0442\u0435\u0437\u0430\u0442\u043E\u0440 \u0441 FPGA-\u043E\u0441\u0446\u0438\u043B\u043B\u044F\u0442\u043E\u0440\u0430\u043C\u0438 \u0438 \u0430\u043D\u0430\u043B\u043E\u0433\u043E\u0432\u044B\u043C\u0438 \u0444\u0438\u043B\u044C\u0442\u0440\u0430\u043C\u0438.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Novation",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "NOV-SUMMIT-16",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u0421\u0438\u043D\u0442\u0435\u0437\u0430\u0442\u043E\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-68-w1.jpg",
        "./assets/images/products/item-68-w2.jpg",
        "./assets/images/products/item-68-w3.jpg"
      ]
    },
    {
      id: 69,
      sku: "AKA-MPKMINI-M3",
      name: "Akai Professional MPK Mini Mk3",
      category: "midi-keyboards",
      categoryLabel: "MIDI-\u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B",
      brand: "Akai",
      price: 14900,
      rating: 4.8,
      inStock: true,
      image: "./assets/images/products/item-69-1.jpg",
      description: "\u041A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u044B\u0439 25-\u043A\u043B\u0430\u0432\u0438\u0448\u043D\u044B\u0439 MIDI-\u043A\u043E\u043D\u0442\u0440\u043E\u043B\u043B\u0435\u0440 \u0441 8 \u043F\u044D\u0434\u0430\u043C\u0438 MPC, OLED-\u044D\u043A\u0440\u0430\u043D\u043E\u043C \u0438 8 \u044D\u043D\u043A\u043E\u0434\u0435\u0440\u0430\u043C\u0438.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Akai",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "AKA-MPKMINI-M3",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "MIDI-\u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-69-1.jpg",
        "./assets/images/products/item-69-w2.jpg",
        "./assets/images/products/item-69-w3.jpg"
      ]
    },
    {
      id: 70,
      sku: "ART-KEYLAB-49E",
      name: "Arturia KeyLab Essential 49 Mk3",
      category: "midi-keyboards",
      categoryLabel: "MIDI-\u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B",
      brand: "Arturia",
      price: 29900,
      rating: 4.9,
      inStock: true,
      image: "./assets/images/products/item-70-2.jpg",
      description: "49 \u043A\u043B\u0430\u0432\u0438\u0448, \u0438\u043D\u0442\u0435\u0433\u0440\u0430\u0446\u0438\u044F \u0441 DAW, \u0444\u0435\u0439\u0434\u0435\u0440\u044B, \u044D\u043D\u043A\u043E\u0434\u0435\u0440\u044B \u0438 \u043F\u0430\u043A\u0435\u0442 Analog Lab V \u0432 \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442\u0435.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Arturia",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "ART-KEYLAB-49E",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "MIDI-\u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-70-2.jpg",
        "./assets/images/products/item-70-w2.jpg",
        "./assets/images/products/item-70-w3.jpg"
      ]
    },
    {
      id: 71,
      sku: "ART-MINILAB3-W",
      name: "Arturia MiniLab 3 White",
      category: "midi-keyboards",
      categoryLabel: "MIDI-\u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B",
      brand: "Arturia",
      price: 15900,
      rating: 4.8,
      inStock: true,
      image: "./assets/images/products/item-71-2.jpg",
      description: "\u0423\u043D\u0438\u0432\u0435\u0440\u0441\u0430\u043B\u044C\u043D\u044B\u0439 \u043F\u043E\u0440\u0442\u0430\u0442\u0438\u0432\u043D\u044B\u0439 MIDI-\u043A\u043E\u043D\u0442\u0440\u043E\u043B\u043B\u0435\u0440 \u0441 25 \u043A\u043B\u0430\u0432\u0438\u0448\u0430\u043C\u0438, 8 \u043F\u044D\u0434\u0430\u043C\u0438 RGB \u0438 4 \u0444\u0435\u0439\u0434\u0435\u0440\u0430\u043C\u0438.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Arturia",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "ART-MINILAB3-W",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "MIDI-\u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-71-2.jpg",
        "./assets/images/products/item-71-w2.jpg",
        "./assets/images/products/item-71-w3.jpg"
      ]
    },
    {
      id: 72,
      sku: "NOV-LAUNCHK-49",
      name: "Novation Launchkey 49 Mk4",
      category: "midi-keyboards",
      categoryLabel: "MIDI-\u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B",
      brand: "Novation",
      price: 33900,
      rating: 4.9,
      inStock: true,
      image: "./assets/images/products/item-72-1.jpg",
      description: "\u0413\u043B\u0443\u0431\u043E\u043A\u0430\u044F \u0438\u043D\u0442\u0435\u0433\u0440\u0430\u0446\u0438\u044F \u0441 Ableton Live, \u0440\u0435\u0436\u0438\u043C\u044B Scale/Chord \u0438 16 \u0447\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0445 \u043F\u044D\u0434\u043E\u0432.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Novation",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "NOV-LAUNCHK-49",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "MIDI-\u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-72-1.jpg",
        "./assets/images/products/item-72-2.jpg",
        "./assets/images/products/item-72-3.jpg"
      ]
    },
    {
      id: 73,
      sku: "NI-KONTROL-S61",
      name: "Native Instruments Kontrol S61 Mk3",
      category: "midi-keyboards",
      categoryLabel: "MIDI-\u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B",
      brand: "Native Instruments",
      price: 98e3,
      rating: 4.9,
      inStock: true,
      image: "./assets/images/products/item-73-2.jpg",
      description: "\u041F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u0430\u044F \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0430 Fatar 61 \u043A\u043B\u0430\u0432\u0438\u0448\u0430 \u0441 \u043F\u043E\u043B\u0438\u0444\u043E\u043D\u0438\u0447\u0435\u0441\u043A\u0438\u043C \u043F\u043E\u0441\u043B\u0435\u043A\u0430\u0441\u0430\u043D\u0438\u0435\u043C \u0438 Light Guide.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Native Instruments",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "NI-KONTROL-S61",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "MIDI-\u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-73-2.jpg",
        "./assets/images/products/item-73-3.jpg",
        "./assets/images/products/item-73-w3.jpg"
      ]
    },
    {
      id: 74,
      sku: "MAU-KEYST-61M3",
      name: "M-Audio Keystation 61 Mk3",
      category: "midi-keyboards",
      categoryLabel: "MIDI-\u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B",
      brand: "M-Audio",
      price: 22900,
      rating: 4.7,
      inStock: true,
      image: "./assets/images/products/item-74-1.jpg",
      description: "\u041F\u043E\u043B\u0443\u0432\u0437\u0432\u0435\u0448\u0435\u043D\u043D\u0430\u044F 61-\u043A\u043B\u0430\u0432\u0438\u0448\u043D\u0430\u044F USB-MIDI \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0430 \u0441 \u043A\u043D\u043E\u043F\u043A\u0430\u043C\u0438 \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u0430.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "M-Audio",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "MAU-KEYST-61M3",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "MIDI-\u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-74-1.jpg",
        "./assets/images/products/item-74-2.jpg",
        "./assets/images/products/item-74-w3.jpg"
      ]
    },
    {
      id: 75,
      sku: "ROL-A88-MK2",
      name: "Roland A-88MKII MIDI Controller",
      category: "midi-keyboards",
      categoryLabel: "MIDI-\u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B",
      brand: "Roland",
      price: 119e3,
      rating: 4.9,
      inStock: true,
      image: "./assets/images/products/item-75-1.jpg",
      description: "88-\u043A\u043B\u0430\u0432\u0438\u0448\u043D\u044B\u0439 MIDI-\u043A\u043E\u043D\u0442\u0440\u043E\u043B\u043B\u0435\u0440 \u0441 \u043C\u043E\u043B\u043E\u0442\u043E\u0447\u043A\u043E\u0432\u043E\u0439 \u043C\u0435\u0445\u0430\u043D\u0438\u043A\u043E\u0439 PHA-4 \u0438 USB-C.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Roland",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "ROL-A88-MK2",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "MIDI-\u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-75-1.jpg",
        "./assets/images/products/item-75-w2.jpg",
        "./assets/images/products/item-75-w3.jpg"
      ]
    },
    {
      id: 76,
      sku: "NEK-IMP-LX61",
      name: "Nektar Impact LX61+",
      category: "midi-keyboards",
      categoryLabel: "MIDI-\u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B",
      brand: "Nektar",
      price: 24500,
      rating: 4.7,
      inStock: true,
      image: "./assets/images/products/item-76-2.jpg",
      description: "61 \u043A\u043B\u0430\u0432\u0438\u0448\u0430, 9 \u0444\u0435\u0439\u0434\u0435\u0440\u043E\u0432 \u0438 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043C\u0430\u043F\u043F\u0438\u043D\u0433 \u0434\u043B\u044F \u043F\u043E\u043F\u0443\u043B\u044F\u0440\u043D\u044B\u0445 DAW.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Nektar",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "NEK-IMP-LX61",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "MIDI-\u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-76-2.jpg",
        "./assets/images/products/item-76-3.jpg",
        "./assets/images/products/item-76-w3.jpg"
      ]
    },
    {
      id: 77,
      sku: "KOR-MICROKEY-37",
      name: "Korg microKEY Air 37",
      category: "midi-keyboards",
      categoryLabel: "MIDI-\u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B",
      brand: "Korg",
      price: 18500,
      rating: 4.6,
      inStock: false,
      image: "./assets/images/products/item-77-1.jpg",
      description: "\u0411\u0435\u0441\u043F\u0440\u043E\u0432\u043E\u0434\u043D\u0430\u044F Bluetooth/USB MIDI-\u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0430 \u0441 37 \u043C\u0438\u043D\u0438-\u043A\u043B\u0430\u0432\u0438\u0448\u0430\u043C\u0438 Natural Touch.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Korg",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "KOR-MICROKEY-37",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "MIDI-\u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u041F\u043E\u0434 \u0437\u0430\u043A\u0430\u0437 (7\u201314 \u0434\u043D\u0435\u0439)",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-77-1.jpg",
        "./assets/images/products/item-77-2.jpg",
        "./assets/images/products/item-77-w3.jpg"
      ]
    },
    {
      id: 78,
      sku: "AKA-MPK249-PRO",
      name: "Akai Professional MPK249",
      category: "midi-keyboards",
      categoryLabel: "MIDI-\u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B",
      brand: "Akai",
      price: 48900,
      rating: 4.8,
      inStock: true,
      image: "./assets/images/products/item-78-w1.jpg",
      description: "49 \u043F\u043E\u043B\u0443\u0432\u0437\u0432\u0435\u0448\u0435\u043D\u043D\u044B\u0445 \u043A\u043B\u0430\u0432\u0438\u0448 \u0441 aftertouch \u0438 16 \u043B\u0435\u0433\u0435\u043D\u0434\u0430\u0440\u043D\u044B\u043C\u0438 \u043F\u044D\u0434\u0430\u043C\u0438 MPC \u0441 RGB-\u043F\u043E\u0434\u0441\u0432\u0435\u0442\u043A\u043E\u0439.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Akai",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "AKA-MPK249-PRO",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "MIDI-\u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-78-w1.jpg",
        "./assets/images/products/item-78-w2.jpg",
        "./assets/images/products/item-78-w3.jpg"
      ]
    },
    {
      id: 79,
      sku: "YAM-THR10II-WL",
      name: "Yamaha THR10II Wireless",
      category: "amps",
      categoryLabel: "\u041A\u043E\u043C\u0431\u0438\u043A\u0438 \u0438 \u0443\u0441\u0438\u043B\u0438\u0442\u0435\u043B\u0438",
      brand: "Yamaha",
      price: 49900,
      rating: 4.9,
      inStock: true,
      image: "./assets/images/products/item-79-1.jpg",
      description: "\u041D\u0430\u0441\u0442\u043E\u043B\u044C\u043D\u044B\u0439 \u0431\u0435\u0441\u043F\u0440\u043E\u0432\u043E\u0434\u043D\u043E\u0439 \u0441\u0442\u0435\u0440\u0435\u043E-\u043A\u043E\u043C\u0431\u043E\u0443\u0441\u0438\u043B\u0438\u0442\u0435\u043B\u044C 20 \u0412\u0442 \u0441 \u0430\u043A\u043A\u0443\u043C\u0443\u043B\u044F\u0442\u043E\u0440\u043E\u043C \u0438 Bluetooth.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Yamaha",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "YAM-THR10II-WL",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u041A\u043E\u043C\u0431\u0438\u043A\u0438 \u0438 \u0443\u0441\u0438\u043B\u0438\u0442\u0435\u043B\u0438",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-79-1.jpg",
        "./assets/images/products/item-79-w2.jpg",
        "./assets/images/products/item-79-w3.jpg"
      ]
    },
    {
      id: 80,
      sku: "VOX-AC15-C1",
      name: "Vox AC15C1 Custom Tube Combo",
      category: "amps",
      categoryLabel: "\u041A\u043E\u043C\u0431\u0438\u043A\u0438 \u0438 \u0443\u0441\u0438\u043B\u0438\u0442\u0435\u043B\u0438",
      brand: "Vox",
      price: 89500,
      rating: 4.9,
      inStock: true,
      image: "./assets/images/products/item-80-w1.jpg",
      description: "\u041A\u0443\u043B\u044C\u0442\u043E\u0432\u044B\u0439 \u0431\u0440\u0438\u0442\u0430\u043D\u0441\u043A\u0438\u0439 \u043B\u0430\u043C\u043F\u043E\u0432\u044B\u0439 \u043A\u043E\u043C\u0431\u043E 15 \u0412\u0442 \u0441 \u0434\u0438\u043D\u0430\u043C\u0438\u043A\u043E\u043C Celestion Greenback \u0438 \u0442\u0440\u0435\u043C\u043E\u043B\u043E.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Vox",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "VOX-AC15-C1",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u041A\u043E\u043C\u0431\u0438\u043A\u0438 \u0438 \u0443\u0441\u0438\u043B\u0438\u0442\u0435\u043B\u0438",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-80-w1.jpg",
        "./assets/images/products/item-80-w2.jpg",
        "./assets/images/products/item-80-w3.jpg"
      ]
    },
    {
      id: 81,
      sku: "ORA-CRUSH-35RT",
      name: "Orange Crush 35RT",
      category: "amps",
      categoryLabel: "\u041A\u043E\u043C\u0431\u0438\u043A\u0438 \u0438 \u0443\u0441\u0438\u043B\u0438\u0442\u0435\u043B\u0438",
      brand: "Orange",
      price: 36900,
      rating: 4.8,
      inStock: true,
      image: "./assets/images/products/item-81-w1.jpg",
      description: "\u0422\u0440\u0430\u043D\u0437\u0438\u0441\u0442\u043E\u0440\u043D\u044B\u0439 \u043A\u043E\u043C\u0431\u043E\u0443\u0441\u0438\u043B\u0438\u0442\u0435\u043B\u044C 35 \u0412\u0442 \u0441\u043E \u0432\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u044B\u043C \u0442\u044E\u043D\u0435\u0440\u043E\u043C, \u0440\u0435\u0432\u0435\u0440\u0431\u0435\u0440\u0430\u0442\u043E\u0440\u043E\u043C \u0438 \u043F\u0435\u0442\u043B\u0451\u0439 FX.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Orange",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "ORA-CRUSH-35RT",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u041A\u043E\u043C\u0431\u0438\u043A\u0438 \u0438 \u0443\u0441\u0438\u043B\u0438\u0442\u0435\u043B\u0438",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-81-w1.jpg",
        "./assets/images/products/item-81-w2.jpg",
        "./assets/images/products/item-81-w3.jpg"
      ]
    },
    {
      id: 82,
      sku: "MES-MARK5-35",
      name: "Mesa/Boogie Mark Five: 35 Combo",
      category: "amps",
      categoryLabel: "\u041A\u043E\u043C\u0431\u0438\u043A\u0438 \u0438 \u0443\u0441\u0438\u043B\u0438\u0442\u0435\u043B\u0438",
      brand: "Mesa/Boogie",
      price: 289e3,
      rating: 5,
      inStock: false,
      image: "./assets/images/products/item-82-1.jpg",
      description: "\u041F\u0440\u0435\u043C\u0438\u0430\u043B\u044C\u043D\u044B\u0439 2-\u043A\u0430\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u043B\u0430\u043C\u043F\u043E\u0432\u044B\u0439 \u0443\u0441\u0438\u043B\u0438\u0442\u0435\u043B\u044C \u0441 5-\u043F\u043E\u043B\u043E\u0441\u043D\u044B\u043C \u0433\u0440\u0430\u0444\u0438\u0447\u0435\u0441\u043A\u0438\u043C \u044D\u043A\u0432\u0430\u043B\u0430\u0439\u0437\u0435\u0440\u043E\u043C.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Mesa/Boogie",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "MES-MARK5-35",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u041A\u043E\u043C\u0431\u0438\u043A\u0438 \u0438 \u0443\u0441\u0438\u043B\u0438\u0442\u0435\u043B\u0438",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u041F\u043E\u0434 \u0437\u0430\u043A\u0430\u0437 (7\u201314 \u0434\u043D\u0435\u0439)",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-82-1.jpg",
        "./assets/images/products/item-82-2.jpg",
        "./assets/images/products/item-82-w3.jpg"
      ]
    },
    {
      id: 83,
      sku: "FEN-RUMBLE-100",
      name: "Fender Rumble 100 Bass Combo",
      category: "amps",
      categoryLabel: "\u041A\u043E\u043C\u0431\u0438\u043A\u0438 \u0438 \u0443\u0441\u0438\u043B\u0438\u0442\u0435\u043B\u0438",
      brand: "Fender",
      price: 42900,
      rating: 4.8,
      inStock: true,
      image: "./assets/images/products/item-83-3.jpg",
      description: '\u0421\u0432\u0435\u0440\u0445\u043B\u0451\u0433\u043A\u0438\u0439 \u0431\u0430\u0441\u043E\u0432\u044B\u0439 \u043A\u043E\u043C\u0431\u043E\u0443\u0441\u0438\u043B\u0438\u0442\u0435\u043B\u044C 100 \u0412\u0442 (9.9 \u043A\u0433) \u0441 12" \u0434\u0438\u043D\u0430\u043C\u0438\u043A\u043E\u043C Eminence.',
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Fender",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "FEN-RUMBLE-100",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u041A\u043E\u043C\u0431\u0438\u043A\u0438 \u0438 \u0443\u0441\u0438\u043B\u0438\u0442\u0435\u043B\u0438",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-83-3.jpg",
        "./assets/images/products/item-83-w2.jpg",
        "./assets/images/products/item-83-w3.jpg"
      ]
    },
    {
      id: 84,
      sku: "LAN-CUB-SUPER12",
      name: "Laney Cub-Super12 Tube Combo",
      category: "amps",
      categoryLabel: "\u041A\u043E\u043C\u0431\u0438\u043A\u0438 \u0438 \u0443\u0441\u0438\u043B\u0438\u0442\u0435\u043B\u0438",
      brand: "Laney",
      price: 51900,
      rating: 4.7,
      inStock: true,
      image: "./assets/images/products/item-84-1.jpg",
      description: "\u041E\u0434\u043D\u043E\u043A\u0430\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u043B\u0430\u043C\u043F\u043E\u0432\u044B\u0439 \u043A\u043E\u043C\u0431\u0438\u043A 15 \u0412\u0442 / <1 \u0412\u0442 \u0441 \u0431\u0443\u0441\u0442\u043E\u043C \u0438 \u0444\u0443\u0442\u0441\u0432\u0438\u0447-\u0440\u0435\u0432\u0435\u0440\u0431\u0435\u0440\u0430\u0442\u043E\u0440\u043E\u043C.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Laney",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "LAN-CUB-SUPER12",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u041A\u043E\u043C\u0431\u0438\u043A\u0438 \u0438 \u0443\u0441\u0438\u043B\u0438\u0442\u0435\u043B\u0438",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-84-1.jpg",
        "./assets/images/products/item-84-2.jpg",
        "./assets/images/products/item-84-3.jpg"
      ]
    },
    {
      id: 85,
      sku: "SSL-2PLUS-MK2",
      name: "Solid State Logic SSL 2+ MkII",
      category: "mixers",
      categoryLabel: "\u041C\u0438\u043A\u0448\u0435\u0440\u044B \u0438 \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435",
      brand: "SSL",
      price: 38900,
      rating: 4.9,
      inStock: true,
      image: "./assets/images/products/item-85-1.jpg",
      description: "\u0421\u0442\u0443\u0434\u0438\u0439\u043D\u044B\u0439 \u0430\u0443\u0434\u0438\u043E\u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441 \u0441 \u0430\u043D\u0430\u043B\u043E\u0433\u043E\u0432\u043E\u0439 \u0441\u0445\u0435\u043C\u043E\u0439 Legacy 4K \u0438 \u0434\u0432\u0443\u043C\u044F \u0432\u044B\u0445\u043E\u0434\u0430\u043C\u0438 \u043D\u0430 \u043D\u0430\u0443\u0448\u043D\u0438\u043A\u0438.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "SSL",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "SSL-2PLUS-MK2",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u041C\u0438\u043A\u0448\u0435\u0440\u044B \u0438 \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-85-1.jpg",
        "./assets/images/products/item-85-2.jpg",
        "./assets/images/products/item-85-3.jpg"
      ]
    },
    {
      id: 86,
      sku: "UA-VOLT-276",
      name: "Universal Audio Volt 276",
      category: "mixers",
      categoryLabel: "\u041C\u0438\u043A\u0448\u0435\u0440\u044B \u0438 \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435",
      brand: "Universal Audio",
      price: 39900,
      rating: 4.9,
      inStock: true,
      image: "./assets/images/products/item-86-2.jpg",
      description: "USB-\u0430\u0443\u0434\u0438\u043E\u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441 \u0441\u043E \u0432\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u044B\u043C \u0430\u043D\u0430\u043B\u043E\u0433\u043E\u0432\u044B\u043C \u043A\u043E\u043C\u043F\u0440\u0435\u0441\u0441\u043E\u0440\u043E\u043C \u043D\u0430 \u0431\u0430\u0437\u0435 1176.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Universal Audio",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "UA-VOLT-276",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u041C\u0438\u043A\u0448\u0435\u0440\u044B \u0438 \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-86-2.jpg",
        "./assets/images/products/item-86-w2.jpg",
        "./assets/images/products/item-86-w3.jpg"
      ]
    },
    {
      id: 87,
      sku: "MID-M32R-LIVE",
      name: "Midas M32R Live Digital Console",
      category: "mixers",
      categoryLabel: "\u041C\u0438\u043A\u0448\u0435\u0440\u044B \u0438 \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435",
      brand: "Midas",
      price: 325e3,
      rating: 5,
      inStock: true,
      image: "./assets/images/products/item-87-w1.jpg",
      description: "\u0420\u044D\u043A\u043E\u0432\u044B\u0439 \u0446\u0438\u0444\u0440\u043E\u0432\u043E\u0439 \u043A\u043E\u043D\u0446\u0435\u0440\u0442\u043D\u044B\u0439 \u043C\u0438\u043A\u0448\u0435\u0440 \u0441 16 \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D\u043D\u044B\u043C\u0438 \u043F\u0440\u0435\u0434\u0443\u0441\u0438\u043B\u0438\u0442\u0435\u043B\u044F\u043C\u0438 Midas PRO.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Midas",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "MID-M32R-LIVE",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u041C\u0438\u043A\u0448\u0435\u0440\u044B \u0438 \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-87-w1.jpg",
        "./assets/images/products/item-87-w2.jpg",
        "./assets/images/products/item-87-w3.jpg"
      ]
    },
    {
      id: 88,
      sku: "SOU-UI24R-DIG",
      name: "Soundcraft Ui24R Digital Mixer",
      category: "mixers",
      categoryLabel: "\u041C\u0438\u043A\u0448\u0435\u0440\u044B \u0438 \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435",
      brand: "Soundcraft",
      price: 118e3,
      rating: 4.8,
      inStock: true,
      image: "./assets/images/products/item-88-1.jpg",
      description: "24-\u043A\u0430\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u0446\u0438\u0444\u0440\u043E\u0432\u043E\u0439 \u043C\u0438\u043A\u0448\u0435\u0440 \u0441 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435\u043C \u043F\u043E Wi-Fi \u0441 \u043B\u044E\u0431\u043E\u0433\u043E \u043F\u043B\u0430\u043D\u0448\u0435\u0442\u0430 \u0438\u043B\u0438 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Soundcraft",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "SOU-UI24R-DIG",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u041C\u0438\u043A\u0448\u0435\u0440\u044B \u0438 \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-88-1.jpg",
        "./assets/images/products/item-88-2.jpg",
        "./assets/images/products/item-88-w3.jpg"
      ]
    },
    {
      id: 89,
      sku: "MAC-PROFX12-V3",
      name: "Mackie ProFX12v3",
      category: "mixers",
      categoryLabel: "\u041C\u0438\u043A\u0448\u0435\u0440\u044B \u0438 \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435",
      brand: "Mackie",
      price: 37900,
      rating: 4.7,
      inStock: true,
      image: "./assets/images/products/item-89-2.jpg",
      description: "12-\u043A\u0430\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u0430\u043D\u0430\u043B\u043E\u0433\u043E\u0432\u044B\u0439 \u043C\u0438\u043A\u0448\u0435\u0440 \u0441 \u043F\u0440\u0435\u0430\u043C\u043F\u0430\u043C\u0438 Onyx \u0438 \u043F\u0440\u043E\u0446\u0435\u0441\u0441\u043E\u0440\u043E\u043C \u044D\u0444\u0444\u0435\u043A\u0442\u043E\u0432 GigFX.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Mackie",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "MAC-PROFX12-V3",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u041C\u0438\u043A\u0448\u0435\u0440\u044B \u0438 \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-89-2.jpg",
        "./assets/images/products/item-89-3.jpg",
        "./assets/images/products/item-89-w3.jpg"
      ]
    },
    {
      id: 90,
      sku: "ROD-CASTER-P2",
      name: "Rode Rodecaster Pro II",
      category: "mixers",
      categoryLabel: "\u041C\u0438\u043A\u0448\u0435\u0440\u044B \u0438 \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435",
      brand: "Rode",
      price: 79900,
      rating: 4.9,
      inStock: true,
      image: "./assets/images/products/item-90-1.jpg",
      description: "\u0418\u043D\u0442\u0435\u0433\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u0430\u044F \u0441\u0442\u0443\u0434\u0438\u044F \u0434\u043B\u044F \u043F\u043E\u0434\u043A\u0430\u0441\u0442\u043E\u0432, \u0441\u0442\u0440\u0438\u043C\u043E\u0432 \u0438 \u0437\u0430\u043F\u0438\u0441\u0438 \u0441 \u043F\u0440\u0435\u0430\u043C\u043F\u0430\u043C\u0438 Revolution.",
      specs: {
        \u0411\u0440\u0435\u043D\u0434: "Rode",
        \u0410\u0440\u0442\u0438\u043A\u0443\u043B: "ROD-CASTER-P2",
        \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: "\u041C\u0438\u043A\u0448\u0435\u0440\u044B \u0438 \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435",
        \u041D\u0430\u043B\u0438\u0447\u0438\u0435: "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "12\u201324 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-90-1.jpg",
        "./assets/images/products/item-90-2.jpg",
        "./assets/images/products/item-90-3.jpg"
      ]
    },
    {
      id: 91,
      sku: "BTR-BOCCHI-LPC",
      name: "Gibson Les Paul Custom '68 Ebony (Hitori Gotoh / Bocchi Edition)",
      category: "electric-guitars",
      categoryLabel: "\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u0433\u0438\u0442\u0430\u0440\u044B",
      brand: "Gibson",
      price: 425e3,
      rating: 5,
      inStock: true,
      image: "./assets/images/products/item-91-1.jpg",
      description: "\u0422\u0430 \u0441\u0430\u043C\u0430\u044F \u0447\u0451\u0440\u043D\u0430\u044F Gibson Les Paul Custom 1968 \u0441 \u0437\u043E\u043B\u043E\u0442\u043E\u0439 \u0444\u0443\u0440\u043D\u0438\u0442\u0443\u0440\u043E\u0439, \u043D\u0430 \u043A\u043E\u0442\u043E\u0440\u043E\u0439 \u0438\u0433\u0440\u0430\u043B\u0430 \u0425\u0438\u0442\u043E\u0440\u0438 \u0413\u043E\u0442\u043E (Bocchi) \u0432 Kessoku Band.",
      specs: {
        \u0421\u0435\u0440\u0438\u044F: "Bocchi the Rock! (Hitori Gotoh)",
        \u041A\u043E\u0440\u043F\u0443\u0441: "\u041C\u0430\u0445\u0430\u0433\u043E\u043D\u0438 \u0441 \u043A\u043B\u0435\u043D\u043E\u0432\u044B\u043C \u0442\u043E\u043F\u043E\u043C",
        \u0424\u0443\u0440\u043D\u0438\u0442\u0443\u0440\u0430: "\u041F\u043E\u0437\u043E\u043B\u043E\u0447\u0435\u043D\u043D\u0430\u044F (Gold Hardware)",
        \u0417\u0432\u0443\u043A\u043E\u0441\u043D\u0438\u043C\u0430\u0442\u0435\u043B\u0438: "2 \xD7 Gibson 490R / 498T",
        \u041A\u0435\u0439\u0441: "\u0416\u0451\u0441\u0442\u043A\u0438\u0439 \u043A\u0435\u0439\u0441 Gibson Custom",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "24 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-91-1.jpg",
        "./assets/images/products/item-91-2.jpg",
        "./assets/images/products/item-91-3.jpg"
      ]
    },
    {
      id: 92,
      sku: "BTR-BOCCHI-PAC611",
      name: "Yamaha Pacifica 611VFM TBL (Hitori Gotoh / Bocchi Edition)",
      category: "electric-guitars",
      categoryLabel: "\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u0433\u0438\u0442\u0430\u0440\u044B",
      brand: "Yamaha",
      price: 84900,
      rating: 4.9,
      inStock: true,
      image: "./assets/images/products/item-92-w1.jpg",
      description: "\u0412\u0442\u043E\u0440\u0430\u044F \u0433\u0438\u0442\u0430\u0440\u0430 \u0425\u0438\u0442\u043E\u0440\u0438 \u0413\u043E\u0442\u043E \u0438\u0437 \u0444\u0438\u043D\u0430\u043B\u0430 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u0441\u0435\u0437\u043E\u043D\u0430 Bocchi the Rock!: P-90 \u0443 \u0433\u0440\u0438\u0444\u0430 \u0438 \u0445\u0430\u043C\u0431\u0430\u043A\u0435\u0440 Seymour Duncan \u0432 \u0431\u0440\u0438\u0434\u0436\u0435.",
      specs: {
        \u0421\u0435\u0440\u0438\u044F: "Bocchi the Rock! (Hitori Gotoh)",
        \u041A\u043E\u0440\u043F\u0443\u0441: "\u041E\u043B\u044C\u0445\u0430 + \u043E\u0433\u043D\u0435\u043D\u043D\u044B\u0439 \u043A\u043B\u0451\u043D",
        \u0417\u0432\u0443\u043A\u043E\u0441\u043D\u0438\u043C\u0430\u0442\u0435\u043B\u0438: "Seymour Duncan SP90-1n + Custom 5",
        \u0411\u0440\u0438\u0434\u0436: "Wilkinson VS50-6",
        \u041A\u043E\u043B\u043A\u0438: "\u041B\u043E\u043A\u043E\u0432\u044B\u0435 Grover",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "24 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-92-w1.jpg",
        "./assets/images/products/item-92-w2.jpg",
        "./assets/images/products/item-92-w3.jpg"
      ]
    },
    {
      id: 93,
      sku: "BTR-KITA-LPJR",
      name: "Gibson Les Paul Junior Double Cut Pelham Blue (Ikuyo Kita Edition)",
      category: "electric-guitars",
      categoryLabel: "\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u0433\u0438\u0442\u0430\u0440\u044B",
      brand: "Gibson",
      price: 189e3,
      rating: 4.9,
      inStock: true,
      image: "./assets/images/products/item-93-w1.jpg",
      description: "\u0413\u0438\u0442\u0430\u0440\u0430 \u0432\u043E\u043A\u0430\u043B\u0438\u0441\u0442\u043A\u0438 \u0438 \u0440\u0438\u0442\u043C-\u0433\u0438\u0442\u0430\u0440\u0438\u0441\u0442\u043A\u0438 \u0418\u043A\u0443\u0451 \u041A\u0438\u0442\u044B \u0438\u0437 Bocchi the Rock! \u041B\u0451\u0433\u043A\u0438\u0439 \u043A\u043E\u0440\u043F\u0443\u0441 \u0438\u0437 \u043A\u0440\u0430\u0441\u043D\u043E\u0433\u043E \u0434\u0435\u0440\u0435\u0432\u0430 \u0441 \u043E\u0434\u043D\u0438\u043C \u0434\u0430\u0442\u0447\u0438\u043A\u043E\u043C Dogear P-90.",
      specs: {
        \u0421\u0435\u0440\u0438\u044F: "Bocchi the Rock! (Ikuyo Kita)",
        \u041A\u043E\u0440\u043F\u0443\u0441: "\u041C\u0430\u0445\u0430\u0433\u043E\u043D\u0438, Double Cutaway",
        \u0426\u0432\u0435\u0442: "Pelham Blue",
        \u0417\u0432\u0443\u043A\u043E\u0441\u043D\u0438\u043C\u0430\u0442\u0435\u043B\u044C: "1 \xD7 Gibson Dogear P-90",
        "\u0421\u0442\u0440\u0430\u043D\u0430 \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0430": "\u0421\u0428\u0410",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "24 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-93-w1.jpg",
        "./assets/images/products/item-93-w2.jpg",
        "./assets/images/products/item-93-w3.jpg"
      ]
    },
    {
      id: 94,
      sku: "BTR-RYO-PBASS",
      name: "Fender Precision Bass Olympic White (Ryo Yamada Edition)",
      category: "bass-guitars",
      categoryLabel: "\u0411\u0430\u0441-\u0433\u0438\u0442\u0430\u0440\u044B",
      brand: "Fender",
      price: 168e3,
      rating: 5,
      inStock: true,
      image: "./assets/images/products/item-94-w1.jpg",
      description: "\u041A\u043B\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043A\u0438\u0439 4-\u0441\u0442\u0440\u0443\u043D\u043D\u044B\u0439 Precision Bass \u0446\u0432\u0435\u0442\u0430 Olympic White \u0441 \u0447\u0435\u0440\u0435\u043F\u0430\u0445\u043E\u0432\u044B\u043C \u043F\u0438\u043A\u0433\u0430\u0440\u0434\u043E\u043C \u2014 \u043E\u0441\u043D\u043E\u0432\u043D\u043E\u0439 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442 \u0431\u0430\u0441\u0438\u0441\u0442\u043A\u0438 \u0420\u0451 \u042F\u043C\u0430\u0434\u044B.",
      specs: {
        \u0421\u0435\u0440\u0438\u044F: "Bocchi the Rock! (Ryo Yamada)",
        \u041A\u043E\u0440\u043F\u0443\u0441: "\u041E\u043B\u044C\u0445\u0430 (Olympic White)",
        \u041F\u0438\u043A\u0433\u0430\u0440\u0434: "Tortoiseshell",
        \u0417\u0432\u0443\u043A\u043E\u0441\u043D\u0438\u043C\u0430\u0442\u0435\u043B\u044C: "V-Mod II Split-Coil Precision",
        \u041A\u0435\u0439\u0441: "\u0424\u0438\u0440\u043C\u0435\u043D\u043D\u044B\u0439 \u043A\u0435\u0439\u0441 Fender",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "24 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-94-w1.jpg",
        "./assets/images/products/item-94-w2.jpg",
        "./assets/images/products/item-94-w3.jpg"
      ]
    },
    {
      id: 95,
      sku: "BTR-KIKURI-TRB",
      name: "Yamaha TRB1004J (Kikuri Hiroi / SICK HACK Edition)",
      category: "bass-guitars",
      categoryLabel: "\u0411\u0430\u0441-\u0433\u0438\u0442\u0430\u0440\u044B",
      brand: "Yamaha",
      price: 115e3,
      rating: 4.9,
      inStock: true,
      image: "./assets/images/products/item-95-w1.jpg",
      description: '4-\u0441\u0442\u0440\u0443\u043D\u043D\u044B\u0439 \u0431\u0430\u0441 \u0441 \u0430\u043A\u0442\u0438\u0432\u043D\u044B\u043C 3-\u043F\u043E\u043B\u043E\u0441\u043D\u044B\u043C \u044D\u043A\u0432\u0430\u043B\u0430\u0439\u0437\u0435\u0440\u043E\u043C \u0438 \u0443\u0434\u043B\u0438\u043D\u0451\u043D\u043D\u043E\u0439 \u043C\u0435\u043D\u0437\u0443\u0440\u043E\u0439 35" \u2014 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442 \u041A\u0438\u043A\u0443\u0440\u0438 \u0425\u0438\u0440\u043E\u0438 \u0438\u0437 \u0433\u0440\u0443\u043F\u043F\u044B SICK HACK.',
      specs: {
        \u0421\u0435\u0440\u0438\u044F: "Bocchi the Rock! (Kikuri Hiroi)",
        \u041A\u043E\u0440\u043F\u0443\u0441: "\u041E\u043B\u044C\u0445\u0430 + \u0444\u0438\u0433\u0443\u0440\u043D\u044B\u0439 \u043A\u043B\u0451\u043D",
        \u041C\u0435\u043D\u0437\u0443\u0440\u0430: '35" (889 \u043C\u043C)',
        \u0417\u0432\u0443\u043A\u043E\u0441\u043D\u0438\u043C\u0430\u0442\u0435\u043B\u0438: "2 \xD7 Alnico V Hum-Canceled",
        \u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u0438\u043A\u0430: "\u0410\u043A\u0442\u0438\u0432\u043D\u044B\u0439 3-\u043F\u043E\u043B\u043E\u0441\u043D\u044B\u0439 EQ",
        \u0413\u0430\u0440\u0430\u043D\u0442\u0438\u044F: "24 \u043C\u0435\u0441\u044F\u0446\u0430"
      },
      images: [
        "./assets/images/products/item-95-w1.jpg",
        "./assets/images/products/item-95-w2.jpg"
      ]
    }
  ];

  // src/js/dataService.js
  var DEFAULT_DATA_URL = "./data/items.json";
  async function fetchItems({
    url = DEFAULT_DATA_URL,
    simulateError = false,
    fetcher = globalThis.fetch
  } = {}) {
    if (simulateError) {
      throw new Error("\u0418\u043C\u0438\u0442\u0430\u0446\u0438\u044F \u043E\u0448\u0438\u0431\u043A\u0438 \u0441\u0435\u0442\u0438: \u0441\u0435\u0440\u0432\u0435\u0440 \u043A\u0430\u0442\u0430\u043B\u043E\u0433\u0430 \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u043E \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D");
    }
    if (typeof fetcher !== "function") {
      throw new Error("\u0424\u0443\u043D\u043A\u0446\u0438\u044F fetch \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0432 \u0442\u0435\u043A\u0443\u0449\u0435\u043C \u043E\u043A\u0440\u0443\u0436\u0435\u043D\u0438\u0438");
    }
    let response;
    try {
      response = await fetcher(url);
    } catch (networkError) {
      const isFileProtocol = typeof globalThis.location !== "undefined" && globalThis.location.protocol === "file:";
      if (isFileProtocol && Array.isArray(items_default)) {
        return Promise.resolve(items_default);
      }
      throw networkError;
    }
    if (!response || !response.ok) {
      const statusCode = response ? response.status : "unknown";
      throw new Error(`\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0434\u0430\u043D\u043D\u044B\u0445 (HTTP ${statusCode})`);
    }
    const data = await response.json();
    if (!Array.isArray(data)) {
      throw new Error("\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0439 \u0444\u043E\u0440\u043C\u0430\u0442 \u0434\u0430\u043D\u043D\u044B\u0445 \u043A\u0430\u0442\u0430\u043B\u043E\u0433\u0430");
    }
    return data;
  }

  // src/js/filterSort.js
  var CATEGORY_LABELS = {
    all: "\u0412\u0441\u0435 \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438",
    "acoustic-guitars": "\u0410\u043A\u0443\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0433\u0438\u0442\u0430\u0440\u044B",
    "electric-guitars": "\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u0433\u0438\u0442\u0430\u0440\u044B",
    "bass-guitars": "\u0411\u0430\u0441-\u0433\u0438\u0442\u0430\u0440\u044B",
    drums: "\u0411\u0430\u0440\u0430\u0431\u0430\u043D\u044B \u0438 \u0443\u0434\u0430\u0440\u043D\u044B\u0435",
    pianos: "\u0420\u043E\u044F\u043B\u0438 \u0438 \u043F\u0438\u0430\u043D\u0438\u043D\u043E",
    synthesizers: "\u0421\u0438\u043D\u0442\u0435\u0437\u0430\u0442\u043E\u0440\u044B",
    "midi-keyboards": "MIDI-\u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B",
    amps: "\u041A\u043E\u043C\u0431\u0438\u043A\u0438 \u0438 \u0443\u0441\u0438\u043B\u0438\u0442\u0435\u043B\u0438",
    mixers: "\u041C\u0438\u043A\u0448\u0435\u0440\u044B \u0438 \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435"
  };
  function filterByCategory(items, category = "all") {
    if (!Array.isArray(items)) {
      return [];
    }
    if (!category || category === "all") {
      return [...items];
    }
    return items.filter((item) => item.category === category);
  }
  function searchItems(items, query = "") {
    if (!Array.isArray(items)) {
      return [];
    }
    const normalized = String(query).trim().toLowerCase();
    if (!normalized) {
      return [...items];
    }
    return items.filter((item) => {
      const fields = [item.name, item.brand, item.sku, item.categoryLabel, item.description];
      return fields.some((field) => String(field || "").toLowerCase().includes(normalized));
    });
  }
  function sortItems(items, sortOrder = "default") {
    if (!Array.isArray(items)) {
      return [];
    }
    const copy = [...items];
    switch (sortOrder) {
      case "price-asc":
        return copy.sort((a, b) => a.price - b.price);
      case "price-desc":
        return copy.sort((a, b) => b.price - a.price);
      case "name-asc":
        return copy.sort((a, b) => a.name.localeCompare(b.name, "ru"));
      case "name-desc":
        return copy.sort((a, b) => b.name.localeCompare(a.name, "ru"));
      default:
        return copy;
    }
  }
  function applyFiltersAndSort(items, { category = "all", query = "", sortOrder = "default" } = {}) {
    const byCategory = filterByCategory(items, category);
    const bySearch = searchItems(byCategory, query);
    return sortItems(bySearch, sortOrder);
  }

  // src/js/pagination.js
  var ITEMS_PER_PAGE = 10;
  function getTotalPages(totalItems, perPage = ITEMS_PER_PAGE) {
    if (totalItems <= 0 || perPage <= 0) {
      return 1;
    }
    return Math.ceil(totalItems / perPage);
  }
  function clampPage(page, totalPages) {
    const numericPage = Number.isFinite(Number(page)) ? Math.trunc(Number(page)) : 1;
    if (numericPage < 1) {
      return 1;
    }
    if (numericPage > totalPages) {
      return totalPages;
    }
    return numericPage;
  }
  function paginateItems(items, page = 1, perPage = ITEMS_PER_PAGE) {
    const list = Array.isArray(items) ? items : [];
    const safePerPage = perPage > 0 ? Math.min(perPage, ITEMS_PER_PAGE) : ITEMS_PER_PAGE;
    const totalItems = list.length;
    const totalPages = getTotalPages(totalItems, safePerPage);
    const currentPage = clampPage(page, totalPages);
    const startIndex = (currentPage - 1) * safePerPage;
    const endIndex = Math.min(startIndex + safePerPage, totalItems);
    return {
      items: list.slice(startIndex, endIndex),
      currentPage,
      totalPages,
      totalItems,
      startIndex,
      endIndex
    };
  }

  // src/js/slider.js
  function normalizeSlideIndex(index, total) {
    if (total <= 0) {
      return 0;
    }
    return (index % total + total) % total;
  }
  function nextSlideIndex(current, total) {
    return normalizeSlideIndex(current + 1, total);
  }
  function prevSlideIndex(current, total) {
    return normalizeSlideIndex(current - 1, total);
  }
  function initSlider({
    root,
    track,
    prevBtn,
    nextBtn,
    dotsContainer,
    intervalMs = 4500
  } = {}) {
    if (!root || !track) {
      return null;
    }
    const slides = Array.from(track.children);
    const total = slides.length;
    if (total === 0) {
      return null;
    }
    let currentIndex = 0;
    let timerId = null;
    const dots = [];
    if (dotsContainer) {
      dotsContainer.innerHTML = "";
      for (let i = 0; i < total; i += 1) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "slider__dot";
        dot.setAttribute("aria-label", `\u0421\u043B\u0430\u0439\u0434 ${i + 1}`);
        dot.addEventListener("click", () => goTo(i));
        dotsContainer.appendChild(dot);
        dots.push(dot);
      }
    }
    function updateUI() {
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
      dots.forEach((dot, idx) => {
        dot.classList.toggle("slider__dot--active", idx === currentIndex);
        dot.setAttribute("aria-selected", String(idx === currentIndex));
      });
    }
    function goTo(index) {
      currentIndex = normalizeSlideIndex(index, total);
      updateUI();
    }
    function next() {
      goTo(nextSlideIndex(currentIndex, total));
    }
    function prev() {
      goTo(prevSlideIndex(currentIndex, total));
    }
    function stopAutoplay() {
      if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
      }
    }
    function startAutoplay() {
      stopAutoplay();
      if (intervalMs > 0 && total > 1) {
        timerId = setInterval(next, intervalMs);
      }
    }
    if (prevBtn) {
      prevBtn.addEventListener("click", prev);
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", next);
    }
    root.addEventListener("mouseenter", stopAutoplay);
    root.addEventListener("mouseleave", startAutoplay);
    root.addEventListener("focusin", stopAutoplay);
    root.addEventListener("focusout", startAutoplay);
    updateUI();
    startAutoplay();
    return {
      goTo,
      next,
      prev,
      startAutoplay,
      stopAutoplay,
      getCurrentIndex: () => currentIndex,
      destroy: stopAutoplay
    };
  }

  // src/js/gallery.js
  var VALID_FIT_MODES = ["cover", "contain", "fill"];
  function isValidFitMode(mode) {
    return VALID_FIT_MODES.includes(mode);
  }
  function applyGalleryFitMode(images, mode = "cover") {
    const safeMode = isValidFitMode(mode) ? mode : "cover";
    Array.from(images || []).forEach((img) => {
      VALID_FIT_MODES.forEach((fit) => {
        img.classList.remove(`gallery__image--${fit}`);
      });
      img.classList.add(`gallery__image--${safeMode}`);
    });
    return safeMode;
  }
  function initGallery({ gridEl, modesEl } = {}) {
    if (!gridEl || !modesEl) {
      return null;
    }
    const images = gridEl.querySelectorAll(".gallery__image");
    const buttons = Array.from(modesEl.querySelectorAll("[data-fit]"));
    function setMode(mode) {
      const applied = applyGalleryFitMode(images, mode);
      buttons.forEach((btn) => {
        const isActive = btn.dataset.fit === applied;
        btn.classList.toggle("button--primary", isActive);
        btn.classList.toggle("button--secondary", !isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });
      return applied;
    }
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        setMode(btn.dataset.fit);
      });
    });
    setMode("cover");
    return { setMode };
  }

  // src/js/breadcrumbs.js
  function getBreadcrumbs(page, category = "all") {
    const items = [{ label: "\u0413\u043B\u0430\u0432\u043D\u0430\u044F", href: "./index.html" }];
    if (page === "gallery") {
      items.push({ label: "\u0413\u0430\u043B\u0435\u0440\u0435\u044F", href: null });
      return items;
    }
    if (page === "contacts") {
      items.push({ label: "\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u044B", href: null });
      return items;
    }
    if (category && category !== "all" && CATEGORY_LABELS[category]) {
      items.push({ label: "\u041A\u0430\u0442\u0430\u043B\u043E\u0433", href: "./index.html" });
      items.push({ label: CATEGORY_LABELS[category], href: null });
    } else {
      items.push({ label: "\u041A\u0430\u0442\u0430\u043B\u043E\u0433", href: null });
    }
    return items;
  }
  function renderBreadcrumbs(container, items) {
    if (!container) {
      return;
    }
    container.innerHTML = "";
    const list = document.createElement("ol");
    list.className = "breadcrumbs__list";
    items.forEach((item) => {
      const li = document.createElement("li");
      li.className = "breadcrumbs__item";
      if (item.href) {
        const link = document.createElement("a");
        link.className = "breadcrumbs__link";
        link.href = item.href;
        link.textContent = item.label;
        li.appendChild(link);
      } else {
        const span = document.createElement("span");
        span.className = "breadcrumbs__current";
        span.setAttribute("aria-current", "page");
        span.textContent = item.label;
        li.appendChild(span);
      }
      list.appendChild(li);
    });
    container.appendChild(list);
  }

  // src/js/ui.js
  function formatPrice(price) {
    const value = Number(price) || 0;
    return `${value.toLocaleString("ru-RU")} \u20BD`;
  }
  function renderProductModalContent(container, item) {
    if (!container || !item) {
      return;
    }
    container.innerHTML = "";
    const layout = document.createElement("div");
    layout.className = "modal__layout";
    const gallery = document.createElement("div");
    gallery.className = "modal__gallery";
    const media = document.createElement("div");
    media.className = "modal__media";
    const galleryImages = Array.isArray(item.images) && item.images.length > 0 ? item.images : [item.image];
    const img = document.createElement("img");
    img.className = "modal__image";
    img.src = galleryImages[0];
    img.alt = item.name;
    media.appendChild(img);
    gallery.appendChild(media);
    if (galleryImages.length > 1) {
      const thumbs = document.createElement("div");
      thumbs.className = "modal__thumbs";
      galleryImages.forEach((src, index) => {
        const thumbBtn = document.createElement("button");
        thumbBtn.type = "button";
        thumbBtn.className = index === 0 ? "modal__thumb modal__thumb--active" : "modal__thumb";
        thumbBtn.setAttribute("aria-label", `${item.name} \u2014 \u0440\u0430\u043A\u0443\u0440\u0441 ${index + 1}`);
        const thumbImg = document.createElement("img");
        thumbImg.className = "modal__thumb-img";
        thumbImg.src = src;
        thumbImg.alt = `${item.name} \u0440\u0430\u043A\u0443\u0440\u0441 ${index + 1}`;
        thumbBtn.appendChild(thumbImg);
        thumbBtn.addEventListener("click", () => {
          img.src = src;
          thumbs.querySelectorAll(".modal__thumb").forEach((btn) => {
            btn.classList.remove("modal__thumb--active");
          });
          thumbBtn.classList.add("modal__thumb--active");
        });
        thumbs.appendChild(thumbBtn);
      });
      gallery.appendChild(thumbs);
    }
    const info = document.createElement("div");
    info.className = "modal__info";
    const meta = document.createElement("div");
    meta.className = "product-card__meta";
    const category = document.createElement("span");
    category.className = "product-card__category";
    category.textContent = item.categoryLabel;
    const status = document.createElement("span");
    status.className = item.inStock ? "product-card__status" : "product-card__status product-card__status--out";
    status.textContent = item.inStock ? "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438" : "\u041F\u043E\u0434 \u0437\u0430\u043A\u0430\u0437";
    meta.append(category, status);
    const title = document.createElement("h2");
    title.className = "modal__title";
    title.id = "modalTitle";
    title.textContent = item.name;
    const sku = document.createElement("div");
    sku.className = "product-card__sku";
    sku.textContent = `\u0411\u0440\u0435\u043D\u0434: ${item.brand || "\u2014"} \xB7 \u0410\u0440\u0442\u0438\u043A\u0443\u043B: ${item.sku || "\u2014"}`;
    const desc = document.createElement("p");
    desc.className = "modal__description";
    desc.textContent = item.description;
    info.append(meta, title, sku, desc);
    if (item.specs && typeof item.specs === "object") {
      const specsList = document.createElement("dl");
      specsList.className = "modal__specs";
      Object.entries(item.specs).forEach(([key, value]) => {
        const row = document.createElement("div");
        row.className = "modal__spec-row";
        const dt = document.createElement("dt");
        dt.className = "modal__spec-key";
        dt.textContent = key;
        const dd = document.createElement("dd");
        dd.className = "modal__spec-val";
        dd.style.margin = "0";
        dd.textContent = String(value);
        row.append(dt, dd);
        specsList.appendChild(row);
      });
      info.appendChild(specsList);
    }
    const footer = document.createElement("div");
    footer.className = "modal__footer";
    const price = document.createElement("span");
    price.className = "modal__price";
    price.textContent = formatPrice(item.price);
    const rating = document.createElement("span");
    rating.className = "product-card__rating";
    rating.textContent = `\u2605 ${item.rating}`;
    footer.append(price, rating);
    info.appendChild(footer);
    layout.append(gallery, info);
    container.appendChild(layout);
  }
  function openProductModal({ modalEl, contentEl } = {}, item) {
    if (!modalEl || !contentEl || !item) {
      return;
    }
    renderProductModalContent(contentEl, item);
    modalEl.hidden = false;
  }
  function closeProductModal(modalEl) {
    if (!modalEl) {
      return;
    }
    modalEl.hidden = true;
  }
  function initProductModal({ modalEl, closeBtn } = {}) {
    if (!modalEl) {
      return null;
    }
    const close = () => closeProductModal(modalEl);
    if (closeBtn) {
      closeBtn.addEventListener("click", close);
    }
    modalEl.addEventListener("click", (event) => {
      if (event.target && event.target.hasAttribute("data-modal-close")) {
        close();
      }
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modalEl.hidden) {
        close();
      }
    });
    return { close };
  }
  function renderCatalogCards(container, items, onSelect) {
    if (!container) {
      return;
    }
    container.innerHTML = "";
    items.forEach((item) => {
      const card = document.createElement("article");
      card.className = "product-card";
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435 \u043E ${item.name}`);
      if (typeof onSelect === "function") {
        card.addEventListener("click", () => onSelect(item));
        card.addEventListener("keydown", (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onSelect(item);
          }
        });
      }
      const media = document.createElement("div");
      media.className = "product-card__media";
      const img = document.createElement("img");
      img.className = "product-card__image";
      img.src = item.image;
      img.alt = item.name;
      img.loading = "lazy";
      media.appendChild(img);
      const body = document.createElement("div");
      body.className = "product-card__body";
      const meta = document.createElement("div");
      meta.className = "product-card__meta";
      const category = document.createElement("span");
      category.className = "product-card__category";
      category.textContent = item.categoryLabel;
      const status = document.createElement("span");
      status.className = item.inStock ? "product-card__status" : "product-card__status product-card__status--out";
      status.textContent = item.inStock ? "\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438" : "\u041F\u043E\u0434 \u0437\u0430\u043A\u0430\u0437";
      meta.append(category, status);
      const title = document.createElement("h2");
      title.className = "product-card__title";
      title.textContent = item.name;
      const sku = document.createElement("div");
      sku.className = "product-card__sku";
      sku.textContent = `\u0410\u0440\u0442\u0438\u043A\u0443\u043B: ${item.sku || "\u2014"}`;
      const desc = document.createElement("p");
      desc.className = "product-card__desc";
      desc.textContent = item.description;
      const footer = document.createElement("div");
      footer.className = "product-card__footer";
      const price = document.createElement("span");
      price.className = "product-card__price";
      price.textContent = formatPrice(item.price);
      const rating = document.createElement("span");
      rating.className = "product-card__rating";
      rating.textContent = `\u2605 ${item.rating}`;
      footer.append(price, rating);
      body.append(meta, title, sku, desc, footer);
      card.append(media, body);
      container.appendChild(card);
    });
  }
  function renderPagination(container, { currentPage, totalPages }, onPageChange) {
    if (!container) {
      return;
    }
    container.innerHTML = "";
    if (totalPages <= 1) {
      return;
    }
    const createBtn = (label, targetPage, { disabled = false, active = false } = {}) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = active ? "pagination__btn pagination__btn--active" : "pagination__btn";
      btn.textContent = label;
      btn.disabled = disabled;
      if (active) {
        btn.setAttribute("aria-current", "page");
      }
      btn.addEventListener("click", () => onPageChange(targetPage));
      return btn;
    };
    container.appendChild(createBtn("\u2190 \u041D\u0430\u0437\u0430\u0434", currentPage - 1, { disabled: currentPage <= 1 }));
    for (let page = 1; page <= totalPages; page += 1) {
      container.appendChild(
        createBtn(String(page), page, { active: page === currentPage })
      );
    }
    container.appendChild(createBtn("\u0412\u043F\u0435\u0440\u0451\u0434 \u2192", currentPage + 1, { disabled: currentPage >= totalPages }));
  }
  function setCatalogViewState({ loadingEl, errorEl, emptyEl, gridEl, paginationEl, errorMessageEl }, { status, message = "" }) {
    if (loadingEl) {
      loadingEl.hidden = status !== "loading";
    }
    if (errorEl) {
      errorEl.hidden = status !== "error";
    }
    if (emptyEl) {
      emptyEl.hidden = status !== "empty";
    }
    if (gridEl) {
      gridEl.hidden = status !== "ready";
    }
    if (paginationEl) {
      paginationEl.hidden = status !== "ready";
    }
    if (errorMessageEl && message) {
      errorMessageEl.textContent = message;
    }
  }
  function initMobileMenu({ burgerBtn, navEl } = {}) {
    if (!burgerBtn || !navEl) {
      return null;
    }
    function toggleMenu() {
      const isOpen = navEl.classList.toggle("nav--open");
      burgerBtn.setAttribute("aria-expanded", String(isOpen));
    }
    burgerBtn.addEventListener("click", toggleMenu);
    return { toggleMenu };
  }

  // src/js/main.js
  function getInitialCategoryFromSearch(search = "") {
    const params = new URLSearchParams(search);
    return params.get("category") || "all";
  }
  async function initCatalogPage() {
    const searchInput = document.getElementById("searchInput");
    const categorySelect = document.getElementById("categorySelect");
    const sortSelect = document.getElementById("sortSelect");
    const catalogCount = document.getElementById("catalogCount");
    const simulateErrorBtn = document.getElementById("simulateErrorBtn");
    const retryBtn = document.getElementById("retryBtn");
    const resetFiltersBtn = document.getElementById("resetFiltersBtn");
    const breadcrumbsEl = document.getElementById("breadcrumbs");
    const contentEl = document.getElementById("main");
    const modalEl = document.getElementById("productModal");
    const modalContentEl = document.getElementById("modalContent");
    const modalCloseBtn = document.getElementById("modalCloseBtn");
    initProductModal({ modalEl, closeBtn: modalCloseBtn });
    const viewEls = {
      loadingEl: document.getElementById("loadingState"),
      errorEl: document.getElementById("errorState"),
      emptyEl: document.getElementById("emptyState"),
      gridEl: document.getElementById("catalogGrid"),
      paginationEl: document.getElementById("pagination"),
      errorMessageEl: document.getElementById("errorMessage")
    };
    let allItems = [];
    const state = {
      category: getInitialCategoryFromSearch(window.location.search),
      query: "",
      sortOrder: "default",
      page: 1
    };
    if (categorySelect) {
      categorySelect.value = state.category;
    }
    function updateView() {
      renderBreadcrumbs(breadcrumbsEl, getBreadcrumbs("catalog", state.category));
      const filtered = applyFiltersAndSort(allItems, state);
      if (filtered.length === 0) {
        if (catalogCount) {
          catalogCount.textContent = "\u041D\u0430\u0439\u0434\u0435\u043D\u043E \u0442\u043E\u0432\u0430\u0440\u043E\u0432: 0";
        }
        setCatalogViewState(viewEls, { status: "empty" });
        return;
      }
      const pageData = paginateItems(filtered, state.page, ITEMS_PER_PAGE);
      state.page = pageData.currentPage;
      if (catalogCount) {
        catalogCount.textContent = `\u041D\u0430\u0439\u0434\u0435\u043D\u043E \u0442\u043E\u0432\u0430\u0440\u043E\u0432: ${pageData.totalItems} (\u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430 ${pageData.currentPage} \u0438\u0437 ${pageData.totalPages})`;
      }
      setCatalogViewState(viewEls, { status: "ready" });
      renderCatalogCards(viewEls.gridEl, pageData.items, (selectedItem) => {
        openProductModal({ modalEl, contentEl: modalContentEl }, selectedItem);
      });
      renderPagination(viewEls.paginationEl, pageData, (newPage) => {
        state.page = newPage;
        updateView();
        if (contentEl) {
          contentEl.scrollTop = 0;
        }
      });
    }
    async function loadCatalog(simulateError = false) {
      setCatalogViewState(viewEls, { status: "loading" });
      try {
        allItems = await fetchItems({ simulateError });
        updateView();
      } catch (error) {
        if (catalogCount) {
          catalogCount.textContent = "\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u043A\u0430\u0442\u0430\u043B\u043E\u0433\u0430";
        }
        setCatalogViewState(viewEls, {
          status: "error",
          message: error.message
        });
      }
    }
    if (searchInput) {
      searchInput.addEventListener("input", (event) => {
        state.query = event.target.value;
        state.page = 1;
        updateView();
      });
    }
    if (categorySelect) {
      categorySelect.addEventListener("change", (event) => {
        state.category = event.target.value;
        state.page = 1;
        updateView();
      });
    }
    if (sortSelect) {
      sortSelect.addEventListener("change", (event) => {
        state.sortOrder = event.target.value;
        state.page = 1;
        updateView();
      });
    }
    if (resetFiltersBtn) {
      resetFiltersBtn.addEventListener("click", () => {
        state.category = "all";
        state.query = "";
        state.sortOrder = "default";
        state.page = 1;
        if (searchInput) {
          searchInput.value = "";
        }
        if (categorySelect) {
          categorySelect.value = "all";
        }
        if (sortSelect) {
          sortSelect.value = "default";
        }
        updateView();
      });
    }
    if (simulateErrorBtn) {
      simulateErrorBtn.addEventListener("click", () => loadCatalog(true));
    }
    if (retryBtn) {
      retryBtn.addEventListener("click", () => loadCatalog(false));
    }
    await loadCatalog(false);
  }
  function initApp() {
    const page = document.body.dataset.page || "catalog";
    initMobileMenu({
      burgerBtn: document.getElementById("burgerBtn"),
      navEl: document.getElementById("mainNav")
    });
    initSlider({
      root: document.getElementById("heroSlider"),
      track: document.getElementById("sliderTrack"),
      prevBtn: document.getElementById("sliderPrev"),
      nextBtn: document.getElementById("sliderNext"),
      dotsContainer: document.getElementById("sliderDots")
    });
    renderBreadcrumbs(
      document.getElementById("breadcrumbs"),
      getBreadcrumbs(page, getInitialCategoryFromSearch(window.location.search))
    );
    if (page === "catalog") {
      initCatalogPage();
    } else if (page === "gallery") {
      initGallery({
        gridEl: document.getElementById("galleryGrid"),
        modesEl: document.getElementById("galleryModes")
      });
    }
  }
  if (typeof document !== "undefined" && document.readyState !== "loading") {
    initApp();
  } else if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", initApp);
  }
})();
