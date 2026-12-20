export type Locale = "pt" | "en" | "es";

export const RESTAURANT_LINKS = {
  tagmeReservation: "https://tagme.com.br/smartlink/616efc96ffe80e0011e599d8",
  instagram: "https://www.instagram.com/acasadoporcobar/",
  phoneDisplay: "(11) 3258-2578",
  phoneHref: "tel:+551132582578",
  eventsEmail: "eventos@acasadoporco.com.br",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=A+Casa+do+Porco+Bar+Rua+Araujo+124+Republica+Sao+Paulo",
  googleMapsEmbed:
    "https://www.google.com/maps?q=Rua+Araujo,+124+-+Republica,+Sao+Paulo+-+SP&output=embed",
};

export interface MenuItem {
  name: string;
  tag?: string;
  description: string;
  note?: string;
}

export interface MenuCategory {
  id: "tasting" | "classics" | "executive" | "bar";
  label: string;
  subtitle: string;
  highlightPrice?: string;
  highlightDetail?: string;
  items: MenuItem[];
}

export interface AwardItem {
  year: string;
  title: string;
  rank: string;
  organization: string;
}

export interface EcosystemPlace {
  name: string;
  role: string;
  description: string;
  location: string;
}

export interface GalleryPhoto {
  src: string;
  title: string;
  caption: string;
  aspect: "wide" | "tall" | "standard";
}

export interface SiteDictionary {
  nav: {
    story: string;
    menu: string;
    gallery: string;
    visit: string;
    ecosystem: string;
    reserve: string;
  };
  hero: {
    eyebrow: string;
    headlineLine1: string;
    headlineLine2: string;
    subtitle: string;
    ctaReserve: string;
    ctaMenu: string;
    locationLabel: string;
    hoursLabel: string;
    hoursShort: string;
    scrollHint: string;
  };
  accolades: {
    label: string;
    items: AwardItem[];
  };
  story: {
    eyebrow: string;
    title: string;
    lead: string;
    paragraphs: string[];
    quote: string;
    quoteAuthor: string;
    provenanceCaption: string;
    pillars: { number: string; title: string; text: string }[];
  };
  menuSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    seasonalNote: string;
    ctaReserveTable: string;
    categories: MenuCategory[];
  };
  atmosphere: {
    eyebrow: string;
    title: string;
    subtitle: string;
    photos: GalleryPhoto[];
  };
  visit: {
    eyebrow: string;
    title: string;
    subtitle: string;
    reservationCard: {
      badge: string;
      title: string;
      description: string;
      bullets: string[];
      cta: string;
    };
    walkInCard: {
      badge: string;
      title: string;
      description: string;
      tipTitle: string;
      tipBody: string;
      bullets: string[];
    };
    hoursTitle: string;
    schedule: { days: string; hours: string }[];
    addressTitle: string;
    addressLines: string[];
    metroNote: string;
    mapCta: string;
    eventsTitle: string;
    eventsBody: string;
    eventsCta: string;
  };
  ecosystem: {
    eyebrow: string;
    title: string;
    subtitle: string;
    places: EcosystemPlace[];
  };
  footer: {
    tagline: string;
    colVisit: string;
    colContact: string;
    colSocial: string;
    rights: string;
    craftNote: string;
  };
  mobileBar: {
    reserve: string;
    directions: string;
  };
}

export const SITE_CONTENT: Record<Locale, SiteDictionary> = {
  pt: {
    nav: {
      story: "A Casa",
      menu: "Cardápio",
      gallery: "Galeria",
      visit: "Visite-nos",
      ecosystem: "Ecossistema",
      reserve: "Reservar Mesa",
    },
    hero: {
      eyebrow: "The World's 50 Best Restaurants · São Paulo, Brasil",
      headlineLine1: "Da Roça",
      headlineLine2: "para o Centro.",
      subtitle:
        "Alta gastronomia brasileira democrática, fogo lento e aproveitamento integral do porco caipira. Um manifesto de sabor e afeto na Rua Araújo, 124 — República.",
      ctaReserve: "Reservar Mesa",
      ctaMenu: "Explorar o Menu",
      locationLabel: "Rua Araújo, 124 · República · São Paulo",
      hoursLabel: "Seg a Sáb 12h–00h · Dom 12h–17h",
      hoursShort: "Aberto todos os dias · Reserva ou ordem de chegada",
      scrollHint: "Descobrir a experiência",
    },
    accolades: {
      label: "Reconhecimento Internacional",
      items: [
        {
          year: "2022",
          rank: "Nº 7 do Mundo",
          title: "Pico Histórico Global",
          organization: "The World's 50 Best Restaurants",
        },
        {
          year: "2019–2025",
          rank: "Top Global",
          title: "Presença Consagrada",
          organization: "The World's 50 Best Restaurants",
        },
        {
          year: "América Latina",
          rank: "Top 4 LatAm",
          title: "Referência Continental",
          organization: "Latin America's 50 Best",
        },
        {
          year: "Guia Michelin",
          rank: "Recomendado",
          title: "Excelência Gastronômica",
          organization: "Guia Michelin São Paulo",
        },
      ],
    },
    story: {
      eyebrow: "Nossa Filosofia · Desde 2015",
      title: "O rigor da alta gastronomia com a alma viva do centro de São Paulo.",
      lead: "Nascida do sonho de democratizar a alta cozinha brasileira, A Casa do Porco celebra o porco caipira do focinho ao rabo — conectando a terra fértil do interior paulista à energia pulsante da República.",
      paragraphs: [
        "No Sítio Rueda, em São José do Rio Pardo, nossos animais são criados livres e alimentados com cuidado artesanal, ao lado de hortas orgânicas que abastecem diariamente a cozinha. Cada corte, embutido, caldo e defumação nasce de técnicas ancestrais da roça refinadas pela precisão contemporânea.",
        "Sob o olhar autoral dos chefs Jefferson Rueda e Janaína Torres — reconhecida como a Melhor Chef Mulher do Mundo pelo 50 Best —, a casa rompe as barreiras do luxo distante: aqui, a excelência mundial encontra o calor de um bar paulistano vibrante, acolhedor e inesquecível.",
      ],
      quote:
        "“Acreditamos em uma alta gastronomia sem muros — onde a técnica mais rigorosa serve à memória afetiva e ao prazer genuíno de comer bem.”",
      quoteAuthor: "A Casa do Porco · Rua Araújo, 124",
      provenanceCaption:
        "Criação própria de porcos caipiras soltos e hortas orgânicas colhidas para a cozinha.",
      pillars: [
        {
          number: "01",
          title: "Criação Própria & Origem",
          text: "Porcos caipiras de raças brasileiras criados soltos no Sítio Rueda, em São José do Rio Pardo (SP), com rastreabilidade integral do campo à mesa.",
        },
        {
          number: "02",
          title: "Aproveitamento Integral",
          text: "Do torresmo pururuca à papada caramelizada e ao tutano na brasa: respeito absoluto ao animal, à charcutaria artesanal e ao fogo lento de até 8 horas.",
        },
        {
          number: "03",
          title: "Democracia no Centro",
          text: "Salão aberto todos os dias com reservas antecipadas e atendimento por ordem de chegada — do menu degustação completo ao PF executivo no almoço.",
        },
      ],
    },
    menuSection: {
      eyebrow: "A Cozinha & O Bar",
      title: "Fogo lento, técnica apurada e memória brasileira.",
      subtitle:
        "Nosso cardápio acompanha o ritmo das estações e das colheitas do Sítio Rueda. Escolha entre a jornada completa do Menu Degustação, os clássicos à la carte ou o nosso bar autoral.",
      seasonalNote:
        "Menu sujeito a variações sazonais conforme disponibilidade dos ingredientes frescos do dia. Informe nossa equipe sobre restrições alimentares.",
      ctaReserveTable: "Garantir sua mesa na Tagme",
      categories: [
        {
          id: "tasting",
          label: "Menu Degustação",
          subtitle:
            "Uma jornada em múltiplas etapas que traduz a cultura caipira e o ciclo completo do porco — também disponível em versão integralmente Vegetariana.",
          highlightPrice: "A partir de R$ 249 – R$ 290*",
          highlightDetail:
            "Opção de harmonização com vinhos brasileiros, naturais e coquetéis autorais.",
          items: [
            {
              name: "Abertura de Charcutaria da Casa",
              tag: "Etapa Inicial",
              description:
                "Seleção autoral de embutidos artesanais curados na própria casa, picles da horta do Sítio Rueda e pão de fermentação natural na brasa.",
            },
            {
              name: "Sushi de Papada de Porco & Tucupi Negro",
              tag: "Icônico",
              description:
                "Lâmina delicada de papada caipira levemente maçaricada sobre arroz temperado e glaze profundo de tucupi negro reduzido.",
            },
            {
              name: "Panceta Pururuca com Goiabada Picante",
              tag: "Assinatura",
              description:
                "Barriga suína de pele aerada e extremamente crocante equilibrada pelo agridoce vibrante da goiabada artesanal com pimenta brasileira.",
            },
            {
              name: "Porco San Zé — Assado 8 Horas na Brasa",
              tag: "Carro-Chefe",
              description:
                "O coração da casa: porco caipira assado inteiro lentamente sobre brasas por 6 a 8 horas, servido com tutu de feijão cremoso, couve fresca e farofa artesanal.",
            },
            {
              name: "Menu Degustação Vegetariano",
              tag: "100% Plantas & Horta",
              description:
                "Experiência completa em múltiplas etapas protagonizada por raízes, milhos crioulos, cogumelos brasileiros e vegetais orgânicos colhidos no Sítio Rueda.",
            },
            {
              name: "Romeu e Julieta d'A Casa do Porco",
              tag: "Encerramento",
              description:
                "Releitura afetiva da sobremesa brasileira com sorvete artesanal de goiaba, espuma aerada de queijo artesanal e toffee delicado.",
            },
          ],
        },
        {
          id: "classics",
          label: "Clássicos À La Carte",
          subtitle:
            "Os pratos que consagraram a Rua Araújo no mapa mundial, preparados para compartilhar no salão ou no balcão.",
          highlightPrice: "Pratos para compartilhar",
          highlightDetail: "Servidos no almoço e jantar, todos os dias da semana.",
          items: [
            {
              name: "Porco San Zé",
              tag: "Mais Pedido",
              description:
                "Porco caipira assado lentamente de 6 a 8 horas na brasa, pele perfeitamente pururuca, acompanhado de tutu de feijão, couve e tartar de banana ou acompanhamentos da estação.",
            },
            {
              name: "Torresmo de Panceta com Goiabada",
              tag: "Clássico de Bar",
              description:
                "Cubos suculentos de barriga de porco pururucada com cobertura brilhante de goiabada artesanal levemente picante.",
            },
            {
              name: "Sushi de Papada de Porco",
              tag: "Criação Autoral",
              description:
                "Papada suína de textura aveludada tostada no maçarico, arroz avinagrado e toque de tucupi negro amazônico.",
            },
            {
              name: "Tartare de Porco Maturado",
              tag: "Cru & Fresco",
              description:
                "Corte nobre maturado na casa, picado na ponta da faca, temperos frescos da horta e crocantes de raiz.",
            },
            {
              name: "Arroz de Suã com Ovo Frito & Queijo Coalho",
              tag: "Cozinha Caipira",
              description:
                "Arroz caldoso cozido no fundo rico de suã caipira, finalizado com queijo coalho grelhado na brasa e ovo caipira de gema cremosa.",
            },
            {
              name: "Sobremesas & Sorveteria do Centro",
              tag: "Final Doce",
              description:
                "Pudim de leite cremoso, Romeu e Julieta autoral e criações sazonais desenvolvidas com a nossa Sorveteria do Centro.",
            },
          ],
        },
        {
          id: "executive",
          label: "PF Executivo",
          subtitle:
            "A excelência d'A Casa do Porco no formato mais brasileiro que existe — servido de segunda a sexta-feira no almoço.",
          highlightPrice: "R$ 98* · Seg a Sex, 12h às 16h",
          highlightDetail: "Entrada + Prato Principal com Porco San Zé + Sobremesa.",
          items: [
            {
              name: "Entrada — Brasa & Charcutaria",
              tag: "1º Tempo",
              description:
                "Pão de alho grelhado na brasa com vinagrete fresco de pimenta-de-cheiro e fatias da mortadela artesanal Porco Real.",
            },
            {
              name: "Principal — PF do Porco San Zé",
              tag: "2º Tempo",
              description:
                "Porção individual do icônico Porco San Zé acompanhado de arroz soltinho, feijão-tropeiro, farofa de cebola dourada, salada da horta, banana à milanesa e chips de batata.",
            },
            {
              name: "Sobremesa — Sorveteria do Centro",
              tag: "3º Tempo",
              description:
                "Clássica torta de limão autoral elaborada em parceria com a Sorveteria do Centro.",
            },
          ],
        },
        {
          id: "bar",
          label: "Bar & Cachaças",
          subtitle:
            "Coquetelaria autoral brasileira, carta de cachaças de alambique envelhecidas em madeiras nativas e vinhos de pequenos produtores.",
          highlightPrice: "Balcão & Salão",
          highlightDetail: "Harmonizações pensadas para cortar a riqueza da carne suína.",
          items: [
            {
              name: "Coquetelaria Autoral Brasileira",
              tag: "Assinatura",
              description:
                "Drinques que exploram frutas do cerrado e da Mata Atlântica, cachaças em amburana, bálsamo e jequitibá, vermutes artesanais e defumações sutis.",
            },
            {
              name: "Carta de Cachaças de Alambique",
              tag: "Curadoria Nacional",
              description:
                "Seleção rigorosa de produtores artesanais de Minas Gerais, São Paulo e Nordeste, servidas puras ou em releituras precisas de caipirinhas sazonais.",
            },
            {
              name: "Vinhos Naturais, Orgânicos & Brasileiros",
              tag: "Adega Curada",
              description:
                "Rótulos de baixa intervenção, espumantes brasileiros de altitude e tintos gastronômicos selecionados para a harmonização do Menu Degustação.",
            },
            {
              name: "Bebidas Sem Álcool & Fermentados da Casa",
              tag: "Autoral Zero Álcool",
              description:
                "Kombuchas, sodas artesanais de frutas brasileiras e infusões botânicas elaboradas diariamente pela equipe do bar.",
            },
          ],
        },
      ],
    },
    atmosphere: {
      eyebrow: "Atmosfera & Fotografia",
      title: "O calor da brasa encontra a arquitetura do centro.",
      subtitle:
        "Cada detalhe — das cerâmicas moldadas à mão ao brilho quente do balcão à noite — traduz uma São Paulo autêntica, sofisticada e sem formalidades engessadas.",
      photos: [
        {
          src: "/images/dining-room-sp.jpg",
          title: "O Salão & Balcão na Rua Araújo",
          caption:
            "Madeira brasileira, concreto aparente e iluminação âmbar no coração da República.",
          aspect: "wide",
        },
        {
          src: "/images/dish-sushi-papada.jpg",
          title: "Sushi de Papada de Porco",
          caption:
            "Técnica oriental e ingrediente caipira selados com tucupi negro.",
          aspect: "standard",
        },
        {
          src: "/images/dish-panceta-goiabada.jpg",
          title: "Panceta & Goiabada Picante",
          caption:
            "Contraste perfeito entre a pururuca crocante e o agridoce brasileiro.",
          aspect: "standard",
        },
        {
          src: "/images/bar-coquetelaria.jpg",
          title: "Coquetelaria & Madeiras Brasileiras",
          caption:
            "Cachaças de alambique envelhecidas e drinques autorais servidos no balcão.",
          aspect: "tall",
        },
        {
          src: "/images/sitio-rueda-terroir.jpg",
          title: "Sítio Rueda · Terroir Caipira",
          caption:
            "Da terra de São José do Rio Pardo direto para a cozinha no centro de SP.",
          aspect: "tall",
        },
      ],
    },
    visit: {
      eyebrow: "Planeje sua Visita",
      title: "Duas formas de viver A Casa do Porco.",
      subtitle:
        "Mantemos parte das mesas reservadas online e parte disponível diariamente por ordem de chegada — para que todos tenham a chance de sentar à nossa mesa.",
      reservationCard: {
        badge: "Recomendado · Online",
        title: "Reserva Antecipada",
        description:
          "Garanta sua mesa com conforto pelo nosso sistema oficial de reservas na plataforma Tagme, com janelas abertas periodicamente.",
        bullets: [
          "Confirmação instantânea via plataforma oficial Tagme",
          "Ideal para grupos, celebrações e Menu Degustação",
          "Tolerância de atraso informada na confirmação",
        ],
        cta: "Reservar Online na Tagme",
      },
      walkInCard: {
        badge: "Todos os Dias · Sem Reserva",
        title: "Ordem de Chegada",
        description:
          "Não encontrou horário online? Recebemos clientes sem reserva todos os dias. Basta deixar o nome presencialmente com nossa hostess a partir das 11h.",
        tipTitle: "Dica de Ouro da Casa",
        tipBody:
          "Os horários mais tranquilos e com menor tempo de espera costumam ser de segunda a sexta-feira, entre 15h e 18h30.",
        bullets: [
          "Lista presencial aberta a partir das 11h na Rua Araújo, 124",
          "Aos fins de semana, recomendamos chegar antes das 11h",
          "Enquanto aguarda, aproveite um drinque ou o bairro da República",
        ],
      },
      hoursTitle: "Horários de Funcionamento",
      schedule: [
        { days: "Segunda a Sábado", hours: "12h00 às 00h00" },
        { days: "Domingo", hours: "12h00 às 17h00" },
        { days: "PF Executivo (Seg–Sex)", hours: "12h00 às 16h00" },
      ],
      addressTitle: "Localização",
      addressLines: [
        "Rua Araújo, 124 — República",
        "Centro Histórico · São Paulo, SP",
        "CEP 01220-020",
      ],
      metroNote: "A 3 minutos a pé da Estação República (Linhas Vermelha e Amarela do Metrô).",
      mapCta: "Abrir rota no Google Maps",
      eventsTitle: "Eventos Privativos, Grupos & Imprensa",
      eventsBody:
        "Para solicitações de imprensa, jantares especiais ou eventos sob medida, nossa equipe de atendimento responde diretamente por e-mail.",
      eventsCta: "Falar com Eventos",
    },
    ecosystem: {
      eyebrow: "O Universo no Centro de São Paulo",
      title: "Mais do que um restaurante — um movimento pelo Centro.",
      subtitle:
        "A poucos passos da Rua Araújo, nossas casas irmãs e o Sítio Rueda formam um ecossistema vivo que valoriza a gastronomia brasileira acessível, artesanal e autoral.",
      places: [
        {
          name: "Sítio Rueda",
          role: "A Origem · São José do Rio Pardo",
          description:
            "Propriedade no interior paulista onde criamos nossos porcos caipiras livres e cultivamos hortaliças orgânicas usadas diariamente no restaurante.",
          location: "Interior de SP",
        },
        {
          name: "Hot Pork",
          role: "Cachorro-Quente Artesanal",
          description:
            "Salsicha 100% artesanal de porco caipira, pão brioche e molhos feitos na casa — alta técnica no formato de comida de rua.",
          location: "Rua Bento Freitas, 454",
        },
        {
          name: "Sorveteria do Centro",
          role: "Sorvetes Artesanais Brasileiros",
          description:
            "Ingredientes naturais, frutas brasileiras e caldas autorais que também assinam sobremesas icônicas d'A Casa do Porco.",
          location: "Rua Epitácio Pessoa, 94",
        },
        {
          name: "Merenda da Cidade",
          role: "Cozinha do Dia a Dia",
          description:
            "Pratos clássicos paulistanos e memória afetiva em um salão descontraído pensado para celebrar o almoço no Centro.",
          location: "Rua Epitácio Pessoa, 98",
        },
      ],
    },
    footer: {
      tagline:
        "Alta gastronomia brasileira nascida da terra, servida sem muros no coração de São Paulo.",
      colVisit: "Endereço & Horários",
      colContact: "Contato & Eventos",
      colSocial: "Canais Oficiais",
      rights: "A Casa do Porco Bar · São Paulo, Brasil.",
      craftNote: "Proposta conceitual de redesign editorial · Dados oficiais públicos.",
    },
    mobileBar: {
      reserve: "Reservar Mesa",
      directions: "Como Chegar",
    },
  },

  en: {
    nav: {
      story: "Philosophy",
      menu: "Menu",
      gallery: "Gallery",
      visit: "Visit",
      ecosystem: "Ecosystem",
      reserve: "Book a Table",
    },
    hero: {
      eyebrow: "The World's 50 Best Restaurants · São Paulo, Brazil",
      headlineLine1: "From Farm",
      headlineLine2: "to Downtown.",
      subtitle:
        "Democratic Brazilian fine dining, slow wood-fire embers, and nose-to-tail heritage pork craftsmanship. A culinary manifesto at Rua Araújo, 124 — República.",
      ctaReserve: "Reserve a Table",
      ctaMenu: "Explore Menu",
      locationLabel: "Rua Araújo, 124 · República · São Paulo",
      hoursLabel: "Mon–Sat 12pm–12am · Sun 12pm–5pm",
      hoursShort: "Open daily · Online reservations & walk-ins",
      scrollHint: "Discover the experience",
    },
    accolades: {
      label: "International Acclaim",
      items: [
        {
          year: "2022",
          rank: "No. 7 in the World",
          title: "Historic Global Peak",
          organization: "The World's 50 Best Restaurants",
        },
        {
          year: "2019–2025",
          rank: "Global Top",
          title: "Acclaimed Presence",
          organization: "The World's 50 Best Restaurants",
        },
        {
          year: "Latin America",
          rank: "Top 4 LatAm",
          title: "Continental Icon",
          organization: "Latin America's 50 Best",
        },
        {
          year: "Michelin Guide",
          rank: "Selected",
          title: "Culinary Excellence",
          organization: "Michelin Guide São Paulo",
        },
      ],
    },
    story: {
      eyebrow: "Our Philosophy · Since 2015",
      title: "The precision of fine dining with the vibrant soul of downtown São Paulo.",
      lead: "Born to democratize Brazilian haute cuisine, A Casa do Porco celebrates heritage pork from snout to tail — bridging the fertile countryside of São Paulo state with the electric pulse of República.",
      paragraphs: [
        "At Sítio Rueda in São José do Rio Pardo, our heritage pigs are raised free-range alongside organic gardens that supply our kitchen daily. Every cut, cured charcuterie, broth, and slow roast honors Brazilian countryside heritage elevated through modern technique.",
        "Led by chefs Jefferson Rueda and Janaína Torres — named The World's Best Female Chef by 50 Best — the restaurant dismantles the stiffness of traditional luxury: here, world-class gastronomy meets the warmth of an iconic São Paulo bar.",
      ],
      quote:
        "“We believe in fine dining without walls — where the highest culinary rigor serves memory, joy, and the pure pleasure of gathering at the table.”",
      quoteAuthor: "A Casa do Porco · Rua Araújo, 124",
      provenanceCaption:
        "Free-range heritage pork raised on our own farm alongside daily organic harvests.",
      pillars: [
        {
          number: "01",
          title: "Own Farm & Provenance",
          text: "Free-range Brazilian heritage pork raised at Sítio Rueda in São José do Rio Pardo, ensuring full traceability from pasture to plate.",
        },
        {
          number: "02",
          title: "Nose-to-Tail Mastery",
          text: "From crackling pork belly to caramelized jowl sushi and 8-hour wood-fired whole roasts: deep respect for the animal and artisan charcuterie.",
        },
        {
          number: "03",
          title: "Open to Everyone",
          text: "Open seven days a week with both online bookings and daily walk-in seating — from our multi-course tasting menu to weekday lunch specials.",
        },
      ],
    },
    menuSection: {
      eyebrow: "Kitchen & Bar",
      title: "Slow fire, precision craft, and Brazilian memory.",
      subtitle:
        "Our menu evolves with the seasons and daily harvests from Sítio Rueda. Choose between the full Tasting Menu journey, iconic à la carte signatures, or our craft bar.",
      seasonalNote:
        "Menus are subject to seasonal changes based on fresh daily farm availability. Please inform our team of any dietary requirements.",
      ctaReserveTable: "Book your table via Tagme",
      categories: [
        {
          id: "tasting",
          label: "Tasting Menu",
          subtitle:
            "A multi-course culinary journey celebrating countryside traditions and nose-to-tail mastery — also available in a full Vegetarian edition.",
          highlightPrice: "From R$ 249 – R$ 290*",
          highlightDetail:
            "Optional beverage pairing featuring Brazilian natural wines and craft cocktails.",
          items: [
            {
              name: "House Artisan Charcuterie Opening",
              tag: "First Course",
              description:
                "Curated selection of in-house cured pork charcuterie, Sítio Rueda garden pickles, and ember-grilled sourdough bread.",
            },
            {
              name: "Pork Jowl Sushi & Black Tucupi",
              tag: "Iconic",
              description:
                "Delicately torched, melt-in-the-mouth heritage pork jowl draped over seasoned rice with deeply reduced Amazonian tucupi negro glaze.",
            },
            {
              name: "Crispy Pancetta & Spiced Guava",
              tag: "Signature",
              description:
                "Ultra-crisp blistered pork belly balanced by a glossy sweet-and-spicy artisanal Brazilian guava glaze.",
            },
            {
              name: "Porco San Zé — 8-Hour Wood-Fired Pork",
              tag: "Flagship",
              description:
                "The heart of the house: heritage pig slow-roasted whole over embers for 6 to 8 hours, served with silky black bean tutu, crisp greens, and toasted farofa.",
            },
            {
              name: "Vegetarian Tasting Menu",
              tag: "100% Farm & Flora",
              description:
                "A full multi-course experience celebrating native roots, heirloom corn, Brazilian mushrooms, and organic produce from Sítio Rueda.",
            },
            {
              name: "A Casa do Porco Romeo & Juliet",
              tag: "Finale",
              description:
                "Our signature homage to Brazil's beloved dessert with artisanal guava sorbet, airy cheese foam, and delicate caramel toffee.",
            },
          ],
        },
        {
          id: "classics",
          label: "À La Carte Classics",
          subtitle:
            "The iconic dishes that put Rua Araújo on the global culinary map, crafted for sharing at the table or bar.",
          highlightPrice: "Designed for sharing",
          highlightDetail: "Served daily for both lunch and dinner.",
          items: [
            {
              name: "Porco San Zé",
              tag: "Most Ordered",
              description:
                "Our iconic heritage pork roasted slowly over embers for 6–8 hours with crackling skin, served with black bean tutu, braised greens, and seasonal sides.",
            },
            {
              name: "Crispy Pancetta with Spiced Guava",
              tag: "Bar Classic",
              description:
                "Succulent cubes of crackling pork belly finished with a bright, gently spiced house-made guava glaze.",
            },
            {
              name: "Pork Jowl Sushi",
              tag: "Chef's Creation",
              description:
                "Velvety torched heritage pork jowl over vinegared rice brushed with rich Amazonian black tucupi.",
            },
            {
              name: "Dry-Aged Pork Tartare",
              tag: "Raw & Bright",
              description:
                "In-house aged prime pork cut hand-chopped to order, dressed with fresh garden herbs and crisp root chips.",
            },
            {
              name: "Suã Pork Rib Rice, Fried Egg & Coalho Cheese",
              tag: "Countryside Soul",
              description:
                "Brothy heirloom rice cooked in rich pork spine jus, crowned with ember-grilled coalho cheese and a farm-fresh egg.",
            },
            {
              name: "Desserts & Sorveteria do Centro",
              tag: "Sweet Finale",
              description:
                "Silky Brazilian milk flan, signature Romeo & Juliet, and seasonal creations crafted with our sister shop Sorveteria do Centro.",
            },
          ],
        },
        {
          id: "executive",
          label: "Weekday Lunch (PF)",
          subtitle:
            "A Casa do Porco's craft distilled into Brazil's beloved everyday lunch ritual — Monday through Friday.",
          highlightPrice: "R$ 98* · Mon–Fri, 12pm to 4pm",
          highlightDetail: "Starter + Porco San Zé Main Plate + Dessert.",
          items: [
            {
              name: "Starter — Embers & Charcuterie",
              tag: "1st Course",
              description:
                "Ember-grilled garlic bread with sweet Brazilian chili vinaigrette and slices of house-crafted Porco Real mortadella.",
            },
            {
              name: "Main — Porco San Zé Plate",
              tag: "2nd Course",
              description:
                "An individual portion of Porco San Zé served with steamed rice, tropeiro beans, toasted onion farofa, garden salad, breaded banana, and crisp potato chips.",
            },
            {
              name: "Dessert — Sorveteria do Centro",
              tag: "3rd Course",
              description:
                "Our signature lime tart crafted in collaboration with Sorveteria do Centro.",
            },
          ],
        },
        {
          id: "bar",
          label: "Bar & Cachaças",
          subtitle:
            "Authorial Brazilian cocktails, rare copper-still cachaças aged in native woods, and low-intervention wines.",
          highlightPrice: "Counter & Dining Room",
          highlightDetail: "Crafted to elevate and balance the richness of heritage pork.",
          items: [
            {
              name: "Signature Brazilian Cocktails",
              tag: "House Craft",
              description:
                "Originals spotlighting native fruits, amburana and bálsamo wood-aged cachaças, house vermouths, and subtle wood-smoke infusions.",
            },
            {
              name: "Artisan Cachaça Library",
              tag: "Curated Selection",
              description:
                "Small-batch distillates from Minas Gerais, São Paulo, and the Northeast, served neat or in refined seasonal caipirinhas.",
            },
            {
              name: "Natural, Organic & Brazilian Wines",
              tag: "Curated Cellar",
              description:
                "Low-intervention labels, high-altitude Brazilian sparkling wines, and vibrant reds selected to pair with our tasting journey.",
            },
            {
              name: "Zero-Proof House Ferments",
              tag: "Alcohol-Free",
              description:
                "House-brewed kombuchas, native fruit craft sodas, and botanical infusions prepared fresh daily.",
            },
          ],
        },
      ],
    },
    atmosphere: {
      eyebrow: "Atmosphere & Photography",
      title: "Wood-fire warmth meets downtown architecture.",
      subtitle:
        "Every detail — from hand-thrown stoneware ceramics to the amber glow of the counter at night — reflects an authentic, sophisticated São Paulo without stiff formality.",
      photos: [
        {
          src: "/images/dining-room-sp.jpg",
          title: "The Dining Room & Bar on Rua Araújo",
          caption:
            "Solid Brazilian timber, raw concrete, and warm amber lighting in the heart of República.",
          aspect: "wide",
        },
        {
          src: "/images/dish-sushi-papada.jpg",
          title: "Pork Jowl Sushi",
          caption:
            "Japanese precision meets Brazilian terroir finished with black tucupi.",
          aspect: "standard",
        },
        {
          src: "/images/dish-panceta-goiabada.jpg",
          title: "Crispy Pancetta & Spiced Guava",
          caption:
            "Blistered crackling skin paired with vibrant house-made guava glaze.",
          aspect: "standard",
        },
        {
          src: "/images/bar-coquetelaria.jpg",
          title: "Craft Bar & Native Woods",
          caption:
            "Aged artisanal cachaças and authorial cocktails poured at our bar.",
          aspect: "tall",
        },
        {
          src: "/images/sitio-rueda-terroir.jpg",
          title: "Sítio Rueda · Countryside Terroir",
          caption:
            "Harvested in São José do Rio Pardo and brought straight to downtown SP.",
          aspect: "tall",
        },
      ],
    },
    visit: {
      eyebrow: "Plan Your Visit",
      title: "Two ways to experience A Casa do Porco.",
      subtitle:
        "We reserve part of our dining room for online bookings and keep tables open every day for walk-in guests — so everyone has a seat at our table.",
      reservationCard: {
        badge: "Recommended · Online",
        title: "Advance Reservation",
        description:
          "Secure your table ahead of time through our official Tagme booking platform, with new dates released regularly.",
        bullets: [
          "Instant booking confirmation via official Tagme system",
          "Ideal for groups, celebrations, and the Tasting Menu",
          "Arrival grace period detailed upon confirmation",
        ],
        cta: "Book Online via Tagme",
      },
      walkInCard: {
        badge: "Daily · No Booking Needed",
        title: "Walk-In Seating",
        description:
          "No online slots available? We welcome walk-ins every single day. Simply leave your name in person with our hostess starting at 11:00 AM.",
        tipTitle: "Insider Timing Tip",
        tipBody:
          "The calmest hours with the shortest wait times are typically Monday through Friday, between 3:00 PM and 6:30 PM.",
        bullets: [
          "In-person waitlist opens daily at 11:00 AM at Rua Araújo, 124",
          "On weekends, we recommend arriving before 11:00 AM",
          "Enjoy a drink nearby while waiting for your table alert",
        ],
      },
      hoursTitle: "Opening Hours",
      schedule: [
        { days: "Monday to Saturday", hours: "12:00 PM – 12:00 AM" },
        { days: "Sunday", hours: "12:00 PM – 5:00 PM" },
        { days: "Weekday Lunch (Mon–Fri)", hours: "12:00 PM – 4:00 PM" },
      ],
      addressTitle: "Location",
      addressLines: [
        "Rua Araújo, 124 — República",
        "Downtown · São Paulo, SP, Brazil",
        "ZIP 01220-020",
      ],
      metroNote: "3-minute walk from República Metro Station (Red & Yellow Lines).",
      mapCta: "Open Directions in Google Maps",
      eventsTitle: "Private Events, Groups & Press",
      eventsBody:
        "For press inquiries, private dining, or bespoke group experiences, reach our hospitality team directly via email.",
      eventsCta: "Contact Events Team",
    },
    ecosystem: {
      eyebrow: "Our Downtown São Paulo Universe",
      title: "More than a restaurant — a movement for Downtown.",
      subtitle:
        "Steps away from Rua Araújo, our sister venues and Sítio Rueda form a living ecosystem celebrating accessible, artisanal Brazilian gastronomy.",
      places: [
        {
          name: "Sítio Rueda",
          role: "The Origin · São José do Rio Pardo",
          description:
            "Our countryside farm where heritage pigs roam free and organic produce is harvested daily for the restaurant.",
          location: "São Paulo Countryside",
        },
        {
          name: "Hot Pork",
          role: "Artisan Pork Hot Dogs",
          description:
            "100% house-made heritage pork sausage, brioche bun, and signature sauces — fine-dining craft in street-food form.",
          location: "Rua Bento Freitas, 454",
        },
        {
          name: "Sorveteria do Centro",
          role: "Artisanal Brazilian Gelato & Soft Serve",
          description:
            "Natural ingredients, native fruits, and playful toppings that also inspire desserts at A Casa do Porco.",
          location: "Rua Epitácio Pessoa, 94",
        },
        {
          name: "Merenda da Cidade",
          role: "Everyday Paulistano Kitchen",
          description:
            "Beloved São Paulo comfort classics served in a lively dining room celebrating downtown lunch culture.",
          location: "Rua Epitácio Pessoa, 98",
        },
      ],
    },
    footer: {
      tagline:
        "Brazilian fine dining rooted in the countryside, served without walls in the heart of São Paulo.",
      colVisit: "Address & Hours",
      colContact: "Contact & Events",
      colSocial: "Official Channels",
      rights: "A Casa do Porco Bar · São Paulo, Brazil.",
      craftNote: "Editorial redesign concept · Public official information.",
    },
    mobileBar: {
      reserve: "Book Table",
      directions: "Directions",
    },
  },

  es: {
    nav: {
      story: "La Casa",
      menu: "Menú",
      gallery: "Galería",
      visit: "Visítanos",
      ecosystem: "Ecosistema",
      reserve: "Reservar Mesa",
    },
    hero: {
      eyebrow: "The World's 50 Best Restaurants · São Paulo, Brasil",
      headlineLine1: "Del Campo",
      headlineLine2: "al Centro.",
      subtitle:
        "Alta gastronomía brasileña democrática, brasas lentas y aprovechamiento integral del cerdo caipira. Un manifiesto de sabor en Rua Araújo, 124 — República.",
      ctaReserve: "Reservar Mesa",
      ctaMenu: "Explorar el Menú",
      locationLabel: "Rua Araújo, 124 · República · São Paulo",
      hoursLabel: "Lun a Sáb 12h–00h · Dom 12h–17h",
      hoursShort: "Abierto todos los días · Reserva o por orden de llegada",
      scrollHint: "Descubrir la experiencia",
    },
    accolades: {
      label: "Reconocimiento Internacional",
      items: [
        {
          year: "2022",
          rank: "N.º 7 del Mundo",
          title: "Hito Histórico Global",
          organization: "The World's 50 Best Restaurants",
        },
        {
          year: "2019–2025",
          rank: "Top Global",
          title: "Presencia Consagrada",
          organization: "The World's 50 Best Restaurants",
        },
        {
          year: "América Latina",
          rank: "Top 4 LatAm",
          title: "Referente Continental",
          organization: "Latin America's 50 Best",
        },
        {
          year: "Guía Michelin",
          rank: "Recomendado",
          title: "Excelencia Gastronómica",
          organization: "Guía Michelin São Paulo",
        },
      ],
    },
    story: {
      eyebrow: "Nuestra Filosofía · Desde 2015",
      title: "El rigor de la alta gastronomía con el alma viva del centro de São Paulo.",
      lead: "Nacida para democratizar la alta cocina brasileña, A Casa do Porco celebra el cerdo caipira de principio a fin — uniendo el campo paulista con la energía de República.",
      paragraphs: [
        "En el Sítio Rueda, en São José do Rio Pardo, nuestros cerdos se crían en libertad junto a huertas orgánicas que abastecen diariamente nuestra cocina. Cada corte, embutido y asado lento honra la memoria rural elevada con técnica contemporánea.",
        "Bajo la visión de los chefs Jefferson Rueda y Janaína Torres — elegida Mejor Chef Mujer del Mundo por 50 Best —, la casa rompe las barreras del lujo distante: aquí la excelencia global se vive con la calidez de un bar paulistano inolvidable.",
      ],
      quote:
        "“Creemos en una alta gastronomía sin muros — donde la máxima técnica sirve a la memoria afectiva y al placer genuino de compartir la mesa.”",
      quoteAuthor: "A Casa do Porco · Rua Araújo, 124",
      provenanceCaption:
        "Crianza propia de cerdos caipiras en libertad y huertas orgánicas para nuestra cocina.",
      pillars: [
        {
          number: "01",
          title: "Crianza Propia y Origen",
          text: "Cerdos caipiras brasileños criados en libertad en Sítio Rueda (São José do Rio Pardo), con trazabilidad total del campo a la mesa.",
        },
        {
          number: "02",
          title: "Aprovechamiento Integral",
          text: "De la panceta crujiente al sushi de papada y el asado de 8 horas en brasas: respeto absoluto al animal y a la charcutería artesanal.",
        },
        {
          number: "03",
          title: "Puertas Abiertas",
          text: "Abierto los siete días con reservas online y mesas por orden de llegada — desde el menú degustación hasta nuestro almuerzo ejecutivo.",
        },
      ],
    },
    menuSection: {
      eyebrow: "Cocina y Bar",
      title: "Fuego lento, técnica precisa y memoria brasileña.",
      subtitle:
        "Nuestra carta sigue el ritmo de las estaciones y las cosechas del Sítio Rueda. Elige entre el Menú Degustación, los clásicos a la carta o nuestra coctelería de autor.",
      seasonalNote:
        "Menú sujeto a cambios estacionales según disponibilidad diaria de ingredientes frescos. Infórmanos sobre alergias o restricciones.",
      ctaReserveTable: "Reservar tu mesa en Tagme",
      categories: [
        {
          id: "tasting",
          label: "Menú Degustación",
          subtitle:
            "Un recorrido en múltiples pasos por la cultura caipira y el aprovechamiento integral — disponible también en versión 100% Vegetariana.",
          highlightPrice: "Desde R$ 249 – R$ 290*",
          highlightDetail:
            "Opción de maridaje con vinos brasileños, naturales y cócteles de autor.",
          items: [
            {
              name: "Apertura de Charcutería de la Casa",
              tag: "Primer Paso",
              description:
                "Selección de embutidos artesanales curados en casa, encurtidos de la huerta del Sítio Rueda y pan de masa madre a las brasas.",
            },
            {
              name: "Sushi de Papada de Cerdo y Tucupi Negro",
              tag: "Icónico",
              description:
                "Delicada lámina de papada caramelizada sobre arroz avinagrado y reducción profunda de tucupi negro amazónico.",
            },
            {
              name: "Panceta Crujiente con Guayaba Picante",
              tag: "Insignia",
              description:
                "Panceta de piel crujiente equilibrada con glaseado artesanal agridulce de guayaba brasileña y toque picante.",
            },
            {
              name: "Porco San Zé — Asado 8 Horas en Brasas",
              tag: "Plato Estrella",
              description:
                "Nuestro ícono: cerdo caipira asado lentamente de 6 a 8 horas sobre brasas, servido con tutu de frijol cremoso, col fresca y farofa artesanal.",
            },
            {
              name: "Menú Degustación Vegetariano",
              tag: "100% Huerta",
              description:
                "Experiencia completa en varios pasos protagonizada por raíces nativas, maíces criollos, hongos brasileños y vegetales orgánicos del Sítio Rueda.",
            },
            {
              name: "Romeo y Julieta de A Casa do Porco",
              tag: "Cierre Dulce",
              description:
                "Relectura del clásico brasileño con helado artesanal de guayaba, espuma de queso y toffee delicado.",
            },
          ],
        },
        {
          id: "classics",
          label: "Clásicos a la Carta",
          subtitle:
            "Los platos que pusieron a la Rua Araújo en el mapa mundial, ideales para compartir.",
          highlightPrice: "Platos para compartir",
          highlightDetail: "Disponibles para almuerzo y cena todos los días.",
          items: [
            {
              name: "Porco San Zé",
              tag: "El Más Pedido",
              description:
                "Cerdo caipira asado lentamente de 6 a 8 horas con piel crujiente, acompañado de tutu de frijol, col y guarniciones de estación.",
            },
            {
              name: "Torrezno de Panceta con Guayaba",
              tag: "Clásico de Bar",
              description:
                "Cubos jugosos de panceta crujiente terminados con glaseado brillante de guayaba artesanal ligeramente picante.",
            },
            {
              name: "Sushi de Papada de Cerdo",
              tag: "Creación de Autor",
              description:
                "Papada suína aterciopelada sellada con soplete, arroz avinagrado y tucupi negro.",
            },
            {
              name: "Tartar de Cerdo Madurado",
              tag: "Crudo y Fresco",
              description:
                "Corte noble madurado en casa, cortado a cuchillo, hierbas frescas de la huerta y crocantes de raíces.",
            },
            {
              name: "Arroz de Suã con Huevo Frito y Queso Coalho",
              tag: "Cocina Caipira",
              description:
                "Arroz meloso cocido en fondo intenso de cerdo, coronado con queso coalho a la brasa y huevo de campo.",
            },
            {
              name: "Postres y Sorveteria do Centro",
              tag: "Final Dulce",
              description:
                "Flan de leche cremoso, Romeo y Julieta de autor y creaciones junto a nuestra Sorveteria do Centro.",
            },
          ],
        },
        {
          id: "executive",
          label: "Almuerzo Ejecutivo (PF)",
          subtitle:
            "La excelencia de A Casa do Porco en el formato clásico del almuerzo brasileño — de lunes a viernes.",
          highlightPrice: "R$ 98* · Lun a Vie, 12h a 16h",
          highlightDetail: "Entrada + Plato Principal Porco San Zé + Postre.",
          items: [
            {
              name: "Entrada — Brasas y Charcutería",
              tag: "1.er Paso",
              description:
                "Pan de ajo a las brasas con vinagreta de ají dulce brasileño y mortadela artesanal Porco Real.",
            },
            {
              name: "Principal — PF de Porco San Zé",
              tag: "2.º Paso",
              description:
                "Porción individual de Porco San Zé con arroz, frijol tropeiro, farofa de cebolla, ensalada de la huerta, plátano empanizado y chips de papa.",
            },
            {
              name: "Postre — Sorveteria do Centro",
              tag: "3.er Paso",
              description:
                "Tarta de limón artesanal creada junto a Sorveteria do Centro.",
            },
          ],
        },
        {
          id: "bar",
          label: "Bar y Cachaças",
          subtitle:
            "Coctelería brasileña de autor, cachaças de alambique en maderas nativas y vinos de pequeños productores.",
          highlightPrice: "Barra y Salón",
          highlightDetail: "Pensados para armonizar con la intensidad de nuestra cocina.",
          items: [
            {
              name: "Coctelería Brasileña de Autor",
              tag: "Insignia",
              description:
                "Cócteles con frutas nativas, cachaças añejadas en amburana y bálsamo, vermuts artesanales y notas ahumadas.",
            },
            {
              name: "Carta de Cachaças Artesanales",
              tag: "Selección Nacional",
              description:
                "Destilados de pequeños productores de Minas Gerais, São Paulo y el Nordeste, servidos solos o en caipirinhas de estación.",
            },
            {
              name: "Vinos Naturales y Brasileños",
              tag: "Cava Curada",
              description:
                "Etiquetas de baja intervención, espumosos de altura y tintos gastronómicos seleccionados para maridar el menú.",
            },
            {
              name: "Fermentados Sin Alcohol",
              tag: "Cero Alcohol",
              description:
                "Kombuchas de la casa, sodas artesanales de frutas brasileñas e infusiones botánicas diarias.",
            },
          ],
        },
      ],
    },
    atmosphere: {
      eyebrow: "Atmósfera y Fotografía",
      title: "La calidez de las brasas en la arquitectura del centro.",
      subtitle:
        "Cada detalle — de la cerámica artesanal al brillo cálido de la barra nocturna — refleja un São Paulo auténtico, sofisticado y cercano.",
      photos: [
        {
          src: "/images/dining-room-sp.jpg",
          title: "Salón y Barra en Rua Araújo",
          caption:
            "Madera brasileña, concreto visto e iluminación ámbar en el corazón de República.",
          aspect: "wide",
        },
        {
          src: "/images/dish-sushi-papada.jpg",
          title: "Sushi de Papada de Cerdo",
          caption:
            "Técnica oriental e ingrediente caipira sellados con tucupi negro.",
          aspect: "standard",
        },
        {
          src: "/images/dish-panceta-goiabada.jpg",
          title: "Panceta y Guayaba Picante",
          caption:
            "Contraste perfecto entre piel crujiente y glaseado agridulce artesanal.",
          aspect: "standard",
        },
        {
          src: "/images/bar-coquetelaria.jpg",
          title: "Coctelería y Maderas Nativas",
          caption:
            "Cachaças añejadas y cócteles de autor servidos en nuestra barra.",
          aspect: "tall",
        },
        {
          src: "/images/sitio-rueda-terroir.jpg",
          title: "Sítio Rueda · Terroir Caipira",
          caption:
            "Desde São José do Rio Pardo directo a nuestra cocina en el centro.",
          aspect: "tall",
        },
      ],
    },
    visit: {
      eyebrow: "Planifica tu Visita",
      title: "Dos maneras de vivir A Casa do Porco.",
      subtitle:
        "Reservamos parte de las mesas online y mantenemos mesas disponibles cada día por orden de llegada para recibir a todos.",
      reservationCard: {
        badge: "Recomendado · Online",
        title: "Reserva Anticipada",
        description:
          "Asegura tu mesa con anticipación a través de nuestra plataforma oficial Tagme.",
        bullets: [
          "Confirmación inmediata en la plataforma oficial Tagme",
          "Ideal para grupos, celebraciones y Menú Degustación",
          "Política de tolerancia indicada en la confirmación",
        ],
        cta: "Reservar Online en Tagme",
      },
      walkInCard: {
        badge: "Todos los Días · Sin Reserva",
        title: "Orden de Llegada",
        description:
          "¿No encontraste cupo online? Recibimos comensales sin reserva todos los días dejando tu nombre con nuestra hostess desde las 11h.",
        tipTitle: "Consejo de la Casa",
        tipBody:
          "Los horarios más tranquilos y con menor espera suelen ser de lunes a viernes entre las 15h y las 18h30.",
        bullets: [
          "Lista presencial abierta desde las 11h en Rua Araújo, 124",
          "Los fines de semana recomendamos llegar antes de las 11h",
          "Disfruta el barrio mientras aguardas el aviso de tu mesa",
        ],
      },
      hoursTitle: "Horarios de Atención",
      schedule: [
        { days: "Lunes a Sábado", hours: "12:00 a 00:00" },
        { days: "Domingo", hours: "12:00 a 17:00" },
        { days: "Almuerzo Ejecutivo (Lun–Vie)", hours: "12:00 a 16:00" },
      ],
      addressTitle: "Ubicación",
      addressLines: [
        "Rua Araújo, 124 — República",
        "Centro Histórico · São Paulo, SP",
        "CEP 01220-020",
      ],
      metroNote: "A 3 minutos a pie de la Estación República (Líneas Roja y Amarilla del Metro).",
      mapCta: "Abrir ruta en Google Maps",
      eventsTitle: "Eventos Privados, Grupos y Prensa",
      eventsBody:
        "Para consultas de prensa, cenas privadas o grupos especiales, escribe directamente a nuestro equipo.",
      eventsCta: "Contactar a Eventos",
    },
    ecosystem: {
      eyebrow: "Nuestro Universo en el Centro",
      title: "Más que un restaurante — un movimiento por el Centro.",
      subtitle:
        "A pasos de la Rua Araújo, nuestras casas hermanas y Sítio Rueda conforman un ecosistema vivo de gastronomía brasileña.",
      places: [
        {
          name: "Sítio Rueda",
          role: "El Origen · São José do Rio Pardo",
          description:
            "Propiedad rural donde criamos cerdos caipiras en libertad y cultivamos vegetales orgánicos para nuestra cocina.",
          location: "Interior de SP",
        },
        {
          name: "Hot Pork",
          role: "Hot Dog Artesanal",
          description:
            "Salchicha 100% artesanal de cerdo caipira, pan brioche y salsas de la casa con técnica de alta cocina.",
          location: "Rua Bento Freitas, 454",
        },
        {
          name: "Sorveteria do Centro",
          role: "Heladería Artesanal Brasileña",
          description:
            "Ingredientes naturales y frutas brasileñas que también firman postres icónicos de A Casa do Porco.",
          location: "Rua Epitácio Pessoa, 94",
        },
        {
          name: "Merenda da Cidade",
          role: "Cocina Cotidiana Paulistana",
          description:
            "Clásicos paulistanos llenos de afecto en un salón relajado dedicado al almuerzo en el Centro.",
          location: "Rua Epitácio Pessoa, 98",
        },
      ],
    },
    footer: {
      tagline:
        "Alta gastronomía brasileña nacida de la tierra, servida sin muros en el corazón de São Paulo.",
      colVisit: "Dirección y Horarios",
      colContact: "Contacto y Eventos",
      colSocial: "Canales Oficiales",
      rights: "A Casa do Porco Bar · São Paulo, Brasil.",
      craftNote: "Propuesta conceptual de rediseño editorial · Información pública oficial.",
    },
    mobileBar: {
      reserve: "Reservar Mesa",
      directions: "Cómo Llegar",
    },
  },
};
