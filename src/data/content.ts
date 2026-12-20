export type Locale = "pt" | "en" | "es";

export const RESTAURANT_LINKS = {
  tagmeReservation:
    "https://reservation-widget.tagme.com.br/smartlink/616efc96ffe80e0011e599d8",
  qrMenuHub: "https://www.qrmenu.net.br/casadoporco/",
  qrMenuPf: "https://qr.sdf360.com/PF_Porco",
  qrMenuTasting: "https://qr.sdf360.com/porco-degustacao",
  qrMenuALaCarte: "https://qr.sdf360.com/menu-casa-do-porco",
  qrMenuDrinks: "https://qr.sdf360.com/casa-do-porco-bebidas",
  qrMenuWines: "https://qr.sdf360.com/cartaporco",
  ifoodDelivery:
    "https://www.ifood.com.br/delivery/sao-paulo-sp/a-casa-do-porco-republica/f34186af-ac6b-44a7-8319-d53aab067372",
  instagram: "https://www.instagram.com/acasadoporcobar/",
  chefInstagram: "https://www.instagram.com/jeffim_rueda/",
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
  price?: string;
  tag?: string;
  description: string;
}

export interface MenuGroup {
  groupTitle: string;
  groupNote?: string;
  items: MenuItem[];
}

export interface MenuCategory {
  id: "tasting" | "classics" | "executive" | "bar";
  label: string;
  subtitle: string;
  highlightPrice?: string;
  highlightDetail?: string;
  officialQrLink: string;
  officialQrLabel: string;
  groups: MenuGroup[];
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
    delivery: string;
    reserve: string;
  };
  hero: {
    eyebrow: string;
    headlineLine1: string;
    headlineLine2: string;
    subtitle: string;
    ctaReserve: string;
    ctaMenu: string;
    ctaDelivery: string;
    locationLabel: string;
    hoursLabel: string;
  };
  accolades: {
    label: string;
    items: AwardItem[];
  };
  story: {
    eyebrow: string;
    title: string;
    manifesto: string;
    paragraphs: string[];
    quote: string;
    quoteAuthor: string;
    chefCardTag: string;
    chefCardTitle: string;
    chefCardCaption: string;
    pillars: { number: string; title: string; text: string }[];
  };
  menuSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    seasonalNote: string;
    windowSandwichesNote: string;
    ctaReserveTable: string;
    ctaWineList: string;
    ctaFullQrMenu: string;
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
    deliveryCard: {
      badge: string;
      title: string;
      description: string;
      cta: string;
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
    menu: string;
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
      delivery: "Delivery",
      reserve: "Reservar Mesa",
    },
    hero: {
      eyebrow: "The World's 50 Best Restaurants · Cozinha Caipira · São Paulo",
      headlineLine1: "Um Santuário",
      headlineLine2: "Suíno no Centro.",
      subtitle:
        "A beleza e o sabor do porco em toda a sua extensão. Cozinha caipira, Menu Degustação Porco D.O.C., Porco Sanzé e charcutaria artesanal Porco Real na Rua Araújo, 124 — República.",
      ctaReserve: "Reservar Mesa",
      ctaMenu: "Ver Cardápio Oficial",
      ctaDelivery: "Pedir no iFood",
      locationLabel: "R. Araújo, 124 · República · São Paulo - SP",
      hoursLabel: "Seg a Sáb 12h–00h · Dom 12h–17h",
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
          rank: "Estrela Verde & Bib",
          title: "Gastronomia & Sustentabilidade",
          organization: "Guia Michelin São Paulo",
        },
      ],
    },
    story: {
      eyebrow: "Manifesto Oficial · Desde 2015",
      title: "Glória e generosidade em toda a extensão do porco caipira.",
      manifesto:
        "“Um santuário suíno. Quase um templo. Um culto. Uma corrente filosófica. A beleza e o sabor do porco em toda a sua extensão. Glória e generosidade. Bem-vindos à A Casa do Porco. Irmãos e irmãs.”",
      paragraphs: [
        "No Sítio Rueda e no frigorífico familiar Porco Real, em São José do Rio Pardo (SP), o chef Jefferson Rueda conduz a produção artesanal de embutidos e a criação de porcos caipiras criados soltos — ao lado da horta própria que abastece o salão na República.",
        "Ao lado da chef e sócia Janaína Torres (eleita Melhor Chef Mulher do Mundo pelo 50 Best), A Casa do Porco transformou a Rua Araújo, 124 em endereço obrigatório da gastronomia mundial, mantendo portas abertas todos os dias com reservas online e atendimento por ordem de chegada.",
      ],
      quote:
        "“Essa jornada de sabores não foi feita por I.A, aqui a gente matuta até o trem ficar bão. Aqui, nós faz é na unha.”",
      quoteAuthor: "Chef Jefferson Rueda · @jeffim_rueda",
      chefCardTag: "Chef Fundador",
      chefCardTitle: "Jefferson Rueda",
      chefCardCaption:
        "Idealizador do Porco San Zé, do frigorífico familiar Porco Real e da cozinha caipira contemporânea d'A Casa do Porco.",
      pillars: [
        {
          number: "01",
          title: "Porco Real & Sítio Rueda",
          text: "Frigorífico familiar do chef Jefferson Rueda: produção artesanal de embutidos que utiliza porco caipira criado solto e o que veio da horta do Sítio Rueda.",
        },
        {
          number: "02",
          title: "Porco San Zé",
          text: "Nasceu no Paraguai, mas só foi batizado, educado, consagrado e transformado em celebridade em São José do Rio Pardo, pelo chef Jefferson Rueda.",
        },
        {
          number: "03",
          title: "Sem Muros na República",
          text: "Do Menu Degustação Porco D.O.C. em 6 etapas ao PF Executivo de segunda a sexta e à janela de sanduíches na calçada: alta cozinha acessível todos os dias.",
        },
      ],
    },
    menuSection: {
      eyebrow: "Cardápio Oficial Atualizado · 2026",
      title: "Cozinha Caipira: sabores para compartilhar.",
      subtitle:
        "Valores e pratos extraídos diretamente do cardápio digital oficial d'A Casa do Porco. Explore o Menu Degustação Porco D.O.C., o À La Carte, o PF Executivo e a Carta de Bebidas.",
      seasonalNote:
        "Itens com ingredientes crus ou mal cozidos seguem aviso sanitário do cardápio oficial (DTHA). Preços e itens sujeitos à disponibilidade diária da cozinha.",
      windowSandwichesNote:
        "Sanduíches de porco assado, vegetariano e misto quente estão disponíveis apenas na janela de comida rápida, ao lado de fora.",
      ctaReserveTable: "Reservar Mesa na Tagme",
      ctaWineList: "Abrir Carta de Vinhos Oficial",
      ctaFullQrMenu: "Ver Cardápio Digital Completo",
      categories: [
        {
          id: "tasting",
          label: "Menu Degustação",
          subtitle: "PORCO D.O.C — Denominação de Origem Caipira: Tempo dos Sabores",
          highlightPrice: "Menu de 6 etapas: R$ 265,00",
          highlightDetail: "Harmonização de vinhos opcional: R$ 210,00.",
          officialQrLink: RESTAURANT_LINKS.qrMenuTasting,
          officialQrLabel: "Abrir Menu Porco D.O.C. Oficial",
          groups: [
            {
              groupTitle: "Petiscos Frios",
              items: [
                {
                  name: "Tartare",
                  description:
                    "Porco maturado* + Ovas de peixe* + Pimenta de cheiro + Leite de coco.",
                },
                {
                  name: "Goiaba",
                  description:
                    "Sorbet de goiaba + Pimenta biquinho + Guanciale + Wasabi.",
                },
                {
                  name: "Temaki (Porcotuna)",
                  description:
                    "Porco cru* + Shissô + Shari + Nori + Enoki.",
                },
              ],
            },
            {
              groupTitle: "Petiscos Quentes",
              items: [
                {
                  name: "Porco a passarinho",
                  description:
                    "Asinha de frango + Codeguim + Mostarda + Alho frito.",
                },
                {
                  name: "Pão no vapor",
                  description:
                    "Papada + Tucupi negro + Repolho roxo + Agrião.",
                },
                {
                  name: "Espeto",
                  description:
                    "Língua + Costela + Wasabi + Fermentados.",
                },
              ],
            },
            {
              groupTitle: "Entrada & Principal",
              items: [
                {
                  name: "Tacacá de Porco",
                  tag: "Entrada",
                  description:
                    "Pele de porco + Tucupi + Camarão + Jambu + Pururuca.",
                },
                {
                  name: "Porco Sanzé",
                  tag: "Principal · Clássico da Casa",
                  description:
                    "Linguiça de porco caipira (feita na casa) + acompanha: o que veio da horta do Sítio Rueda.",
                },
              ],
            },
            {
              groupTitle: "Sobremesas",
              items: [
                {
                  name: "Chocólatra",
                  description:
                    "Bolo de brigadeiro + geleia de cupuaçu + calda de chocolate quente + sorvete de cupuaçu + telha de chocolate.",
                },
                {
                  name: "Docinhos + Café",
                  description:
                    "Pé de moça · Bala de leite da vó Carminha · Biscoito de canela · Sorvete de milho.",
                },
              ],
            },
          ],
        },
        {
          id: "classics",
          label: "À La Carte",
          subtitle:
            "Curados Porco Real, petiscos para biliscar, linguiças na brasa, Porco Sanzé, massas e sobremesas.",
          highlightPrice: "Porco Sanzé: R$ 131 · Churrasco do Jeffim (2p): R$ 262",
          highlightDetail:
            "Cabeça de porco assada sob reserva (4 pessoas): R$ 498. Também temos Menu Leitãozinho para criançada.",
          officialQrLink: RESTAURANT_LINKS.qrMenuALaCarte,
          officialQrLabel: "Abrir Cardápio À La Carte Oficial",
          groups: [
            {
              groupTitle: "Pra Começar: Curados e Cozidos (Porco Real)",
              groupNote:
                "Acompanha: pão de torresmo + picles da casa + mostarda de tucupi.",
              items: [
                { name: "Mortadela", price: "R$ 65", description: "Produção artesanal Porco Real." },
                { name: "Embutido de cabeça de porco", price: "R$ 67", description: "Charcutaria tradicional da casa." },
                { name: "Lardo de porco curado “raça Canastra”", price: "R$ 67", description: "Curado artesanalmente no frigorífico Porco Real." },
                { name: "Guanciale “papada do porco curada”", price: "R$ 67", description: "Papada curada na casa." },
                { name: "Copa lombo curada", price: "R$ 67", description: "Corte curado de porco caipira solto." },
                { name: "Degustação de embutidos", price: "R$ 69", tag: "Seleção", description: "Tábua com a curadoria de curados e cozidos Porco Real." },
              ],
            },
            {
              groupTitle: "Para Biliscar",
              items: [
                { name: "Panceta + goiabada picante + picles de cebola", price: "R$ 67", tag: "Clássico", description: "Barriga suína pururucada com goiabada picante e picles." },
                { name: "Torresmo de queijo + goiabada picante + picles de cebola roxa", price: "R$ 56", tag: "Vegetariano", description: "Opção vegetariana crocante com goiabada picante." },
                { name: "Sushi de papada + tucupi negro + pimenta japonesa", price: "R$ 65", tag: "Icônico", description: "Papada suína caramelizada sobre arroz com tucupi negro." },
                { name: "Tartare de porco maturado", price: "R$ 67", description: "Tempura de caruru + rabanete + salicórnia." },
                { name: "Tartare de cogumelo", price: "R$ 55", tag: "Vegetariano", description: "Cogumelo + rabanete + coalhada + caruru." },
                { name: "Pão no vapor + papada", price: "R$ 63", description: "Papada + tucupi negro + repolho roxo + agrião." },
                { name: "Porco a passarinho", price: "R$ 63", description: "Asinha de frango + codeguim + mostarda + alho frito." },
              ],
            },
            {
              groupTitle: "Para Repartir & Linguiças na Brasa (Feitas na Casa)",
              groupNote:
                "Linguiças acompanham: pão de torresmo + farinha de mandioca + vegetais da horta.",
              items: [
                { name: "Salada “croc corc”", price: "R$ 93", description: "Chips de mandioquinha + folhas + camarão + ovo frito + torresmo." },
                { name: "Carpaccio", price: "R$ 92", description: "Porco maturado + anchova + rúcula + parmesão." },
                { name: "Linguiça de porco caipira tradicional (tripa fina)", price: "R$ 83", description: "Assada na brasa com acompanhamentos da horta." },
                { name: "Linguiça de porco cuiabana (tripa grossa)", price: "R$ 93", description: "Assada na brasa com pão de torresmo e farinha de mandioca." },
              ],
            },
            {
              groupTitle: "Pra Cumê — Principais, Massas & Arroz",
              items: [
                { name: "Porco Sanzé + o que veio da horta", price: "R$ 131", tag: "Carro-Chefe", description: "O grande clássico d'A Casa do Porco assado lentamente na brasa." },
                { name: "Porco à milanesa", price: "R$ 145", description: "Lombo de porco à milanesa + burrata + molho de tomate caseiro + tajarin na manteiga." },
                { name: "Churrasco do Jeffim (2 pessoas)", price: "R$ 262", tag: "Para 2", description: "Copa lombo maturada + assado de tira + linguiça caipira + toucinho defumado com goiabada. Acompanha farofa de ovo, batatinhas coradas, vinagrete de pimenta de cheiro e pão de alho." },
                { name: "À matriciana", price: "R$ 105", description: "Cavatelli + tomate italiano + guanciale “Porco Real” + parmesão." },
                { name: "Agnolotti à carbonara", price: "R$ 114", description: "Massa recheada + parmesão + guanciale + pimenta do reino." },
                { name: "Arroz de suã do chef", price: "R$ 128", description: "Arroz de suã + verdura refogada + queijo coalho." },
                { name: "Menu Leitãozinho (Para Criançada)", price: "R$ 83 / R$ 92", description: "Massa + molho de tomate italiano + manjericão (R$ 83) ou Milanesa de porco + tajarin na manteiga + saladinha da horta (R$ 92)." },
              ],
            },
            {
              groupTitle: "Sobremesas",
              items: [
                { name: "Pudim de leite", price: "R$ 57", description: "Baunilha + chantilly + algodão doce." },
                { name: "Chocólatra", price: "R$ 63", description: "Bolo de brigadeiro + geleia de cupuaçu + chocolate quente + sorvete de cupuaçu + telha crocante." },
                { name: "Tapioca cremosa", price: "R$ 56", description: "Coco + manga + baba de moça + sorvete de abacaxi." },
                { name: "Romeu e Julieta", price: "R$ 65", description: "Sorvete de goiaba + espuma de requeijão + goiabada cremosa + toffee." },
              ],
            },
          ],
        },
        {
          id: "executive",
          label: "PF da Casa",
          subtitle: "PF da Casa do Porco — “Aqui o trem é no capricho”",
          highlightPrice: "R$ 98 · Seg à sex, das 12h às 16h",
          highlightDetail:
            "Pra Começá + Pra Cumê (Porco assado 8h) + Pra Fechá (Sorveteria do Centro). Ovo caipira frito opcional + R$ 5.",
          officialQrLink: RESTAURANT_LINKS.qrMenuPf,
          officialQrLabel: "Abrir Cardápio PF Oficial",
          groups: [
            {
              groupTitle: "Pra Começá",
              items: [
                {
                  name: "Pão de alho grelhado na brasa + Vinagrete + Mortadela Porco Real",
                  description:
                    "Pão de alho grelhado na brasa, vinagrete de pimenta de cheiro e fatias de Mortadela Porco Real.",
                },
              ],
            },
            {
              groupTitle: "Pra Cumê",
              items: [
                {
                  name: "Porco assado lentamente por 8 horas",
                  tag: "Principal",
                  description:
                    "Arroz soltinho + Salada da horta do Jeffin + Farofa de cebola + Feijão tropeiro + Banana à milanesa + Chips de batata.",
                },
                {
                  name: "Ovo caipira frito (opcional)",
                  price: "+ R$ 5",
                  description: "Adicional opcional para completar o PF.",
                },
              ],
            },
            {
              groupTitle: "Pra Fechá",
              items: [
                {
                  name: "Torta de limão da Sorveteria do Centro",
                  description:
                    "Sorvete de limão + Merengue + Biscoito + Mousse de limão.",
                },
              ],
            },
          ],
        },
        {
          id: "bar",
          label: "Bebidas & Drinks",
          subtitle:
            "Carta de Bebidas Oficial — Drinks Autorais da Casa com Cachaça da Lage & Harmonizações com Tira-Gosto.",
          highlightPrice: "Drinks autorais: R$ 45 a R$ 62",
          highlightDetail:
            "Contamos também com Carta de Vinhos oficial completa e opções sem álcool.",
          officialQrLink: RESTAURANT_LINKS.qrMenuDrinks,
          officialQrLabel: "Abrir Carta de Bebidas Oficial",
          groups: [
            {
              groupTitle: "Autorais da Casa — Drinks com Cachaça da Lage",
              items: [
                { name: "Caju Amigo", price: "R$ 45", description: "Vai um Caju amigo? Cachaça + suco de caju + compota + limão." },
                { name: "Caju de Cabo a Rabo", price: "R$ 50", description: "Refrescante, diversas texturas do Caju: Cachaça + Jerez Fino + limão + calda de caju + suco de caju + xarope de açúcar + Tônica Fever-Tree Mediterranean." },
                { name: "Batidinha do Chefinho", price: "R$ 45", description: "Leve, saborosa e espumosa: Cachaça + Tequila el Jimador Reposado + leite de coco + graviola + abacaxi + melaço de cana." },
                { name: "Da Horta", price: "R$ 50", description: "Leve, refrescante: Cachaça + limão cravo + poejo + hortelã + sorbet de pimenta de cheiro + xarope de açúcar + Tônica Fever-Tree." },
                { name: "Espresso 2222", price: "R$ 60", description: "Nota defumada: Cachaça + Rum Mount Gay Black Barrel + Vinho do Porto branco + Jerez amontilado + licor Tia Maria." },
                { name: "Araujo 124", price: "R$ 50", description: "Levemente amargo: Cachaça + Bourbon Woodford Reserve + Campari + Disaronno + laranja + xarope de açúcar + soda Fever-Tree Pink Grapefruit." },
                { name: "Limonada de Cana", price: "R$ 49", description: "Cachaça + limoncello Villa Massa + Espumante." },
                { name: "Da Casa", price: "R$ 49", description: "Cachaça + Rum Mount Gay Black Barrel + melaço + fernet + angostura + azeitona." },
              ],
            },
            {
              groupTitle: "Se Juntar a Fome com a Vontade de Beber (Drinks + Tira-Gosto)",
              items: [
                { name: "Porco Veio + torrada com manteiga e aliche", price: "R$ 55", tag: "Com Tira-Gosto", description: "Intenso e saboroso, um coquetel de raízes: Cachaça da Lage + Jack Daniel's Single Barrel Select + Jack Daniel's Old No.7 com infusão de bacon + mel + Orange bitters + água com gás." },
                { name: "Central + sushi de papada", price: "R$ 62", tag: "Com Tira-Gosto", description: "Versão mais complexa e elegante do Manhattan: Whiskey Rye Highwest + Cachaça da Lage + Vermute Tinto + Jerez Oloroso + Cointreau Noir." },
              ],
            },
          ],
        },
      ],
    },
    atmosphere: {
      eyebrow: "Acervo Fotográfico Real · A Casa do Porco",
      title: "O salão, os pratos e quem faz a casa acontecer.",
      subtitle:
        "Fotografias oficiais reais do salão na Rua Araújo, 124, dos clássicos que saem da cozinha e do chef Jefferson Rueda.",
      photos: [
        {
          src: "/images/official/real-w50-01.jpg",
          title: "Balcão e Salão — Rua Araújo, 124",
          caption:
            "O icônico balcão em madeira e concreto, prateleiras de ferro com bebidas artesanais e o clima único do salão na República.",
          aspect: "wide",
        },
        {
          src: "/images/official/real-50best-1.jpg",
          title: "Porco Sanzé & O que Veio da Horta",
          caption:
            "Porco caipira assado lentamente, linguiça artesanal feita na casa e acompanhamentos frescos da horta do Sítio Rueda.",
          aspect: "standard",
        },
        {
          src: "/images/official/real-w50-03.jpg",
          title: "Sushi de Papada com Tucupi Negro",
          caption:
            "Um dos petiscos mais celebrados do Brasil: papada de porco laqueada, arroz temperado, tucupi negro e pimenta japonesa.",
          aspect: "standard",
        },
        {
          src: "/images/official/real-50best-2.jpg",
          title: "Energia do Salão em Serviço",
          caption:
            "Alta gastronomia sem formalidades engessadas no coração do centro histórico de São Paulo.",
          aspect: "tall",
        },
        {
          src: "/images/official/real-50best-3.jpg",
          title: "Docinhos + Café do Menu Degustação",
          caption:
            "Pé de moça, bala de leite da vó Carminha, biscoito de canela em formato de porquinho e café servido sobre madeira rústica.",
          aspect: "tall",
        },
      ],
    },
    visit: {
      eyebrow: "Planeje sua Visita",
      title: "Não fez reserva? Temos mesas todos os dias.",
      subtitle:
        "Informações oficiais de funcionamento, reserva antecipada via Tagme, lista presencial por ordem de chegada e delivery oficial no iFood.",
      reservationCard: {
        badge: "Online · Tagme Oficial",
        title: "Reservas Antecipadas",
        description:
          "Garanta sua mesa diretamente pelo sistema oficial de reservas da casa na plataforma Tagme.",
        bullets: [
          "Link oficial: reservation-widget.tagme.com.br",
          "Ideal para grupos, celebrações e Menu Degustação Porco D.O.C.",
          "Cabeça de porco assada (4 pessoas · R$ 498) disponível apenas sob reserva",
        ],
        cta: "Reservar Online na Tagme",
      },
      walkInCard: {
        badge: "Todos os Dias · Sem Reserva",
        title: "Ordem de Chegada",
        description:
          "Temos mesas todos os dias por ordem de chegada. Deixe o nome com a hostess, a partir das 11h, e ela dará uma previsão de espera.",
        tipTitle: "Horários Mais Tranquilos (Info Oficial)",
        tipBody:
          "De 2ªf à 5ªf, das 15h às 18h30. Sábados, domingos e feriados são mais cheios — chegue antes das 11h ou de 2h a 3h antes.",
        bullets: [
          "Lista presencial aberta a partir das 11h na R. Araújo, 124",
          "Previsão de espera informada na hora pela hostess",
          "Janela de comida rápida ao lado de fora com sanduíches de porco assado, vegetariano e misto quente",
        ],
      },
      deliveryCard: {
        badge: "Em Casa · Oficial",
        title: "Delivery Oficial no iFood",
        description:
          "Prefere aproveitar os sabores d'A Casa do Porco em casa ou no escritório? Peça diretamente pela nossa loja oficial no iFood.",
        cta: "Pedir no iFood Oficial",
      },
      hoursTitle: "Horários de Funcionamento",
      schedule: [
        { days: "Segunda a Sábado", hours: "12h00 às 00h00" },
        { days: "Domingo", hours: "12h00 às 17h00" },
        { days: "PF da Casa (Seg à Sex)", hours: "12h00 às 16h00" },
        { days: "Lista de Espera Presencial", hours: "A partir das 11h00" },
      ],
      addressTitle: "Localização",
      addressLines: [
        "R. Araújo, 124 — República",
        "Centro Histórico · São Paulo, SP",
        "CEP 01220-020",
      ],
      metroNote:
        "A 3 minutos a pé da Estação República (Linhas Vermelha e Amarela do Metrô).",
      mapCta: "Abrir rota no Google Maps",
      eventsTitle: "Eventos, Grupos & Imprensa",
      eventsBody:
        "Para eventos, solicitações de grupos especiais ou imprensa, fale diretamente com nossa equipe pelo e-mail oficial ou telefone.",
      eventsCta: "eventos@acasadoporco.com.br",
    },
    ecosystem: {
      eyebrow: "O Grupo no Centro de São Paulo & Interior",
      title: "Do Sítio Rueda e Porco Real ao coração da República.",
      subtitle:
        "A poucos passos da Rua Araújo, nossas casas e nossa produção própria formam um ecossistema dedicado à gastronomia brasileira artesanal.",
      places: [
        {
          name: "Porco Real & Sítio Rueda",
          role: "Origem & Frigorífico Familiar",
          description:
            "Frigorífico familiar do chef Jefferson Rueda com produção artesanal de embutidos de porco caipira criado solto e horta orgânica em São José do Rio Pardo.",
          location: "São José do Rio Pardo · SP",
        },
        {
          name: "Hot Pork",
          role: "Cachorro-Quente Artesanal",
          description:
            "Salsicha 100% artesanal de porco caipira, pão feito na casa e molhos autorais a poucos metros d'A Casa do Porco.",
          location: "Rua Bento Freitas, 454",
        },
        {
          name: "Sorveteria do Centro",
          role: "Sorvetes Artesanais Brasileiros",
          description:
            "Parceira oficial das sobremesas da casa — incluindo a Torta de Limão que fecha o PF Executivo d'A Casa do Porco.",
          location: "Rua Epitácio Pessoa, 94",
        },
        {
          name: "Merenda da Cidade",
          role: "Cozinha do Dia a Dia",
          description:
            "Pratos clássicos paulistanos e memória afetiva em um salão descontraído pensado para celebrar o Centro de São Paulo.",
          location: "Rua Epitácio Pessoa, 98",
        },
      ],
    },
    footer: {
      tagline:
        "Um santuário suíno. Cozinha caipira, charcutaria artesanal Porco Real e portas abertas na Rua Araújo, 124 — República, São Paulo.",
      colVisit: "Endereço & Horários",
      colContact: "Contato & Eventos",
      colSocial: "Links Oficiais",
      rights: "A Casa do Porco Bar · São Paulo, Brasil.",
      craftNote:
        "Dados, cardápio, preços e links extraídos diretamente dos canais oficiais d'A Casa do Porco.",
    },
    mobileBar: {
      reserve: "Reservar",
      menu: "Cardápio",
      directions: "Mapa",
    },
  },

  en: {
    nav: {
      story: "The House",
      menu: "Menu",
      gallery: "Gallery",
      visit: "Visit Us",
      ecosystem: "Ecosystem",
      delivery: "Delivery",
      reserve: "Book Table",
    },
    hero: {
      eyebrow: "The World's 50 Best Restaurants · Caipira Cuisine · São Paulo",
      headlineLine1: "A Swine Sanctuary",
      headlineLine2: "in Downtown SP.",
      subtitle:
        "The beauty and flavor of heritage pork in its entirety. Porco D.O.C. Tasting Menu, Porco Sanzé, artisan Porco Real charcuterie, and craft cachaça cocktails at Rua Araújo, 124 — República.",
      ctaReserve: "Reserve a Table",
      ctaMenu: "Official Menu & Prices",
      ctaDelivery: "Order on iFood",
      locationLabel: "R. Araújo, 124 · República · São Paulo - SP",
      hoursLabel: "Mon–Sat 12pm–12am · Sun 12pm–5pm",
    },
    accolades: {
      label: "International Recognition",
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
          rank: "Green Star & Bib",
          title: "Gastronomy & Sustainability",
          organization: "Michelin Guide São Paulo",
        },
      ],
    },
    story: {
      eyebrow: "Official Manifesto · Since 2015",
      title: "Glory and generosity across every cut of Brazilian heritage pork.",
      manifesto:
        "“A swine sanctuary. Almost a temple. A cult. A philosophical movement. The beauty and flavor of pork in its full extension. Glory and generosity. Welcome to A Casa do Porco. Brothers and sisters.”",
      paragraphs: [
        "At Sítio Rueda and the family-owned Porco Real charcuterie house in São José do Rio Pardo (SP), chef Jefferson Rueda leads the artisanal curing of free-range caipira pork alongside organic gardens that supply our kitchen daily.",
        "Together with partner chef Janaína Torres (named The World's Best Female Chef by 50 Best), A Casa do Porco turned Rua Araújo, 124 into a global culinary destination while keeping its doors open daily for both bookings and walk-ins.",
      ],
      quote:
        "“This journey of flavors wasn't made by AI — here we tinker until it's truly great. Here, we craft everything by hand.”",
      quoteAuthor: "Chef Jefferson Rueda · @jeffim_rueda",
      chefCardTag: "Founding Chef",
      chefCardTitle: "Jefferson Rueda",
      chefCardCaption:
        "Creator of Porco San Zé, the Porco Real artisan charcuterie house, and A Casa do Porco's contemporary caipira cuisine.",
      pillars: [
        {
          number: "01",
          title: "Porco Real & Sítio Rueda",
          text: "Chef Jefferson Rueda's family charcuterie producing artisanal cured meats from free-range caipira pork and organic Sítio Rueda harvests.",
        },
        {
          number: "02",
          title: "Porco San Zé",
          text: "Born in Paraguay, but baptized, refined, consecrated, and turned into a culinary legend in São José do Rio Pardo by chef Jefferson Rueda.",
        },
        {
          number: "03",
          title: "Open Doors in República",
          text: "From the 6-course Porco D.O.C. tasting menu (R$ 265) to the weekday PF lunch (R$ 98) and the street sandwich window: accessible excellence daily.",
        },
      ],
    },
    menuSection: {
      eyebrow: "Official Current Menu · 2026",
      title: "Caipira Cuisine: flavors made for sharing.",
      subtitle:
        "Dishes and official BRL prices sourced directly from A Casa do Porco's live digital menu. Explore Porco D.O.C. Tasting, À La Carte, Weekday PF, and Craft Drinks.",
      seasonalNote:
        "Items containing raw or undercooked ingredients carry official health advisory (*). Prices and availability are subject to daily kitchen updates.",
      windowSandwichesNote:
        "Roast pork, vegetarian, and grilled cheese sandwiches are available exclusively at the street-side quick-service window outside.",
      ctaReserveTable: "Book Table via Tagme",
      ctaWineList: "Open Official Wine List",
      ctaFullQrMenu: "Open Full Digital Menu",
      categories: [
        {
          id: "tasting",
          label: "Tasting Menu",
          subtitle: "PORCO D.O.C — Caipira Denomination of Origin: Time of Flavors",
          highlightPrice: "6-Course Menu: R$ 265.00",
          highlightDetail: "Optional Wine Pairing: R$ 210.00.",
          officialQrLink: RESTAURANT_LINKS.qrMenuTasting,
          officialQrLabel: "Open Official Porco D.O.C. Menu",
          groups: [
            {
              groupTitle: "Cold Bites",
              items: [
                { name: "Tartare", description: "Dry-aged pork* + Fish roe* + Sweet Brazilian pepper + Coconut milk." },
                { name: "Guava", description: "Guava sorbet + Biquinho pepper + Guanciale + Wasabi." },
                { name: "Temaki (Porcotuna)", description: "Raw pork* + Shiso + Shari rice + Nori + Enoki." },
              ],
            },
            {
              groupTitle: "Warm Bites",
              items: [
                { name: "Porco a Passarinho", description: "Chicken wing + Codeguim sausage + Mustard + Crispy fried garlic." },
                { name: "Steamed Bun", description: "Pork jowl + Black tucupi + Red cabbage + Watercress." },
                { name: "Skewer", description: "Pork tongue + Rib + Wasabi + House ferments." },
              ],
            },
            {
              groupTitle: "Starter & Main",
              items: [
                { name: "Pork Tacacá", tag: "Starter", description: "Pork skin + Tucupi broth + Shrimp + Jambu + Crackling." },
                { name: "Porco Sanzé", tag: "Main · House Classic", description: "House-made caipira pork sausage + accompanied by today's harvest from Sítio Rueda garden." },
              ],
            },
            {
              groupTitle: "Desserts",
              items: [
                { name: "Chocólatra", description: "Brigadeiro cake + cupuaçu jam + warm chocolate sauce + cupuaçu sorbet + chocolate tuile." },
                { name: "Sweets + Coffee", description: "Pé de moça peanut fudge · Grandma Carminha's milk candy · Cinnamon pig cookie · Sweet corn ice cream." },
              ],
            },
          ],
        },
        {
          id: "classics",
          label: "À La Carte",
          subtitle:
            "Porco Real charcuterie, small plates, wood-grilled sausages, Porco Sanzé, pastas, and Brazilian desserts.",
          highlightPrice: "Porco Sanzé: R$ 131 · Jeffim BBQ (for 2): R$ 262",
          highlightDetail:
            "Whole roasted pork head by reservation only (4 guests): R$ 498. Kids' Menu Leitãozinho available.",
          officialQrLink: RESTAURANT_LINKS.qrMenuALaCarte,
          officialQrLabel: "Open Official À La Carte Menu",
          groups: [
            {
              groupTitle: "To Begin: Cured & Cooked (Porco Real)",
              groupNote: "Served with crackling bread + house pickles + tucupi mustard.",
              items: [
                { name: "Mortadella", price: "R$ 65", description: "Porco Real artisan charcuterie." },
                { name: "Headcheese", price: "R$ 67", description: "Traditional cured pork head terrine." },
                { name: "Cured Pork Lardo “Canastra Breed”", price: "R$ 67", description: "Artisan cured heritage lardo." },
                { name: "Guanciale (Cured Pork Jowl)", price: "R$ 67", description: "House-cured jowl." },
                { name: "Cured Coppa Loin", price: "R$ 67", description: "Free-range caipira pork coppa." },
                { name: "Charcuterie Tasting Board", price: "R$ 69", tag: "Selection", description: "Curated tasting of Porco Real cured cuts." },
              ],
            },
            {
              groupTitle: "Small Plates",
              items: [
                { name: "Crispy Pancetta + Spiced Guava + Pickled Onion", price: "R$ 67", tag: "Classic", description: "Blistered pork belly with spicy artisanal guava glaze." },
                { name: "Cheese Crackling + Spiced Guava + Red Onion Pickles", price: "R$ 56", tag: "Vegetarian", description: "Crispy vegetarian cheese crackling with spicy guava." },
                { name: "Pork Jowl Sushi + Black Tucupi + Sansho Pepper", price: "R$ 65", tag: "Iconic", description: "Torched pork jowl over seasoned rice and black tucupi." },
                { name: "Dry-Aged Pork Tartare", price: "R$ 67", description: "Caruru tempura + radish + sea beans." },
                { name: "Mushroom Tartare", price: "R$ 55", tag: "Vegetarian", description: "Mushroom + radish + curd + caruru." },
                { name: "Steamed Bun + Pork Jowl", price: "R$ 63", description: "Jowl + black tucupi + red cabbage + watercress." },
                { name: "Porco a Passarinho", price: "R$ 63", description: "Chicken wing + codeguim + mustard + fried garlic." },
              ],
            },
            {
              groupTitle: "To Share & Wood-Grilled House Sausages",
              groupNote: "Sausages include crackling bread + toasted cassava flour + garden vegetables.",
              items: [
                { name: "“Croc Corc” Salad", price: "R$ 93", description: "Arracacha chips + greens + shrimp + fried egg + crackling." },
                { name: "Pork Carpaccio", price: "R$ 92", description: "Aged pork + anchovy + arugula + parmesan." },
                { name: "Traditional Caipira Pork Sausage", price: "R$ 83", description: "Thin casing, grilled over embers." },
                { name: "Cuiabana Pork Sausage", price: "R$ 93", description: "Thick casing, grilled over embers." },
              ],
            },
            {
              groupTitle: "Mains, Pastas & Rice",
              items: [
                { name: "Porco Sanzé + Today's Garden Harvest", price: "R$ 131", tag: "Flagship", description: "Our legendary slow-roasted heritage pork." },
                { name: "Pork Milanese", price: "R$ 145", description: "Breaded pork loin + burrata + homemade tomato sauce + butter tajarin." },
                { name: "Churrasco do Jeffim (For 2)", price: "R$ 262", tag: "For 2", description: "Aged coppa + short rib + caipira sausage + smoked bacon with guava. Served with egg farofa, roasted potatoes, vinaigrette, and garlic bread." },
                { name: "Amatriciana", price: "R$ 105", description: "Cavatelli + Italian tomato + Porco Real guanciale + parmesan." },
                { name: "Carbonara Agnolotti", price: "R$ 114", description: "Stuffed pasta + parmesan + guanciale + black pepper." },
                { name: "Chef's Suã Pork Rice", price: "R$ 128", description: "Brothy suã rice + sautéed greens + grilled coalho cheese." },
                { name: "Kids' Menu Leitãozinho", price: "R$ 83 / R$ 92", description: "Pasta with tomato sauce & basil (R$ 83) or Pork Milanese + butter tajarin + salad (R$ 92)." },
              ],
            },
            {
              groupTitle: "Desserts",
              items: [
                { name: "Milk Flan (Pudim)", price: "R$ 57", description: "Vanilla + chantilly + cotton candy." },
                { name: "Chocólatra", price: "R$ 63", description: "Brigadeiro cake + cupuaçu jam + hot chocolate + cupuaçu sorbet + crispy tuile." },
                { name: "Creamy Tapioca", price: "R$ 56", description: "Coconut + mango + baba de moça + pineapple sorbet." },
                { name: "Romeo & Juliet", price: "R$ 65", description: "Guava sorbet + creamy cheese foam + guava paste + toffee." },
              ],
            },
          ],
        },
        {
          id: "executive",
          label: "Weekday PF",
          subtitle: "A Casa do Porco Everyday Plate — Mon to Fri, 12pm to 4pm",
          highlightPrice: "R$ 98 · Mon–Fri, 12pm to 4pm",
          highlightDetail:
            "3-course lunch featuring 8-hour roasted pork & Sorveteria do Centro lime tart. Optional fried farm egg + R$ 5.",
          officialQrLink: RESTAURANT_LINKS.qrMenuPf,
          officialQrLabel: "Open Official PF Menu",
          groups: [
            {
              groupTitle: "To Start",
              items: [
                {
                  name: "Ember-Grilled Garlic Bread + Chili Vinaigrette + Porco Real Mortadella",
                  description: "House-baked garlic bread on embers, sweet chili vinaigrette, and artisan Porco Real mortadella.",
                },
              ],
            },
            {
              groupTitle: "Main Plate",
              items: [
                {
                  name: "8-Hour Slow-Roasted Pork",
                  tag: "Main",
                  description: "Steamed rice + Jeffin's garden salad + onion farofa + tropeiro beans + breaded banana + potato chips.",
                },
                {
                  name: "Fried Free-Range Egg (Optional)",
                  price: "+ R$ 5",
                  description: "Optional add-on to top your PF plate.",
                },
              ],
            },
            {
              groupTitle: "Dessert",
              items: [
                {
                  name: "Sorveteria do Centro Lime Tart",
                  description: "Lime sorbet + meringue + biscuit crumble + lime mousse.",
                },
              ],
            },
          ],
        },
        {
          id: "bar",
          label: "Drinks & Bar",
          subtitle:
            "Official Drink List — House Signature Cocktails with Cachaça da Lage & Paired Bites.",
          highlightPrice: "Signature Cocktails: R$ 45 – R$ 62",
          highlightDetail:
            "Full official Wine List also available via our digital cellar link.",
          officialQrLink: RESTAURANT_LINKS.qrMenuDrinks,
          officialQrLabel: "Open Official Drink List",
          groups: [
            {
              groupTitle: "House Signatures with Cachaça da Lage",
              items: [
                { name: "Caju Amigo", price: "R$ 45", description: "Cachaça + cashew fruit juice + compote + lime." },
                { name: "Caju de Cabo a Rabo", price: "R$ 50", description: "Cachaça + Fino Sherry + lime + cashew syrup & juice + Fever-Tree Mediterranean Tonic." },
                { name: "Batidinha do Chefinho", price: "R$ 45", description: "Cachaça + El Jimador Reposado Tequila + coconut milk + soursop + pineapple + cane molasses." },
                { name: "Da Horta", price: "R$ 50", description: "Cachaça + Rangpur lime + pennyroyal + mint + sweet pepper sorbet + Fever-Tree Tonic." },
                { name: "Espresso 2222", price: "R$ 60", description: "Smoky notes: Cachaça + Mount Gay Black Barrel Rum + White Port + Amontillado Sherry + Tia Maria." },
                { name: "Araujo 124", price: "R$ 50", description: "Lightly bitter: Cachaça + Woodford Reserve Bourbon + Campari + Disaronno + orange + Fever-Tree Pink Grapefruit." },
                { name: "Limonada de Cana", price: "R$ 49", description: "Cachaça + Villa Massa Limoncello + Sparkling Wine." },
                { name: "Da Casa", price: "R$ 49", description: "Cachaça + Mount Gay Black Barrel Rum + molasses + fernet + angostura + olive." },
              ],
            },
            {
              groupTitle: "Cocktails Paired with House Bites",
              items: [
                { name: "Porco Veio + Anchovy Butter Toast", price: "R$ 55", tag: "With Bite", description: "Cachaça da Lage + Jack Daniel's Single Barrel + bacon-infused Jack Daniel's + honey + orange bitters + soda." },
                { name: "Central + Pork Jowl Sushi", price: "R$ 62", tag: "With Bite", description: "High West Rye Whiskey + Cachaça da Lage + Sweet Vermouth + Oloroso Sherry + Cointreau Noir." },
              ],
            },
          ],
        },
      ],
    },
    atmosphere: {
      eyebrow: "Official Photography · A Casa do Porco",
      title: "The dining room, the dishes, and the craft behind them.",
      subtitle:
        "Authentic official photographs of our dining room on Rua Araújo, 124, our signature dishes, and chef Jefferson Rueda.",
      photos: [
        {
          src: "/images/official/real-w50-01.jpg",
          title: "Counter & Dining Room — Rua Araújo, 124",
          caption: "Our signature wood-and-concrete bar counter and unmistakable downtown São Paulo energy.",
          aspect: "wide",
        },
        {
          src: "/images/official/real-50best-1.jpg",
          title: "Porco Sanzé & Sítio Rueda Harvest",
          caption: "Slow-roasted caipira pork, house sausage, and fresh daily garden sides.",
          aspect: "standard",
        },
        {
          src: "/images/official/real-w50-03.jpg",
          title: "Pork Jowl Sushi & Black Tucupi",
          caption: "Glazed heritage pork jowl draped over seasoned rice with Amazonian black tucupi.",
          aspect: "standard",
        },
        {
          src: "/images/official/real-50best-2.jpg",
          title: "Evening Service Atmosphere",
          caption: "World-class gastronomy served with warmth and zero pretension in República.",
          aspect: "tall",
        },
        {
          src: "/images/official/real-50best-3.jpg",
          title: "Petit Fours & Coffee Finale",
          caption: "Grandma Carminha's milk candy, cinnamon pig biscuit, peanut fudge, and freshly brewed coffee.",
          aspect: "tall",
        },
      ],
    },
    visit: {
      eyebrow: "Plan Your Visit",
      title: "No reservation? We welcome walk-ins every day.",
      subtitle:
        "Official operating hours, Tagme reservations, in-person waitlist rules, and official iFood delivery.",
      reservationCard: {
        badge: "Online · Official Tagme",
        title: "Advance Reservations",
        description:
          "Book your table directly through our official Tagme reservation system.",
        bullets: [
          "Official booking portal via Tagme",
          "Ideal for groups, celebrations, and Porco D.O.C. Tasting Menu",
          "Whole roasted pork head (4 guests · R$ 498) requires advance reservation",
        ],
        cta: "Book Online via Tagme",
      },
      walkInCard: {
        badge: "Daily · No Booking Needed",
        title: "Walk-In Waitlist",
        description:
          "We hold tables every day for walk-ins. Leave your name with our hostess starting at 11:00 AM to receive a wait estimate.",
        tipTitle: "Quietest Hours (Official Info)",
        tipBody:
          "Monday to Thursday, from 3:00 PM to 6:30 PM. Saturdays, Sundays, and holidays are busiest — arrive before 11:00 AM or 2–3 hours ahead.",
        bullets: [
          "In-person list opens at 11:00 AM at R. Araújo, 124",
          "Live wait estimate provided by our hostess",
          "Quick-service street window outside for roast pork, vegetarian, and grilled cheese sandwiches",
        ],
      },
      deliveryCard: {
        badge: "At Home · Official",
        title: "Official iFood Delivery",
        description:
          "Enjoy A Casa do Porco at home or the office by ordering directly from our official iFood store.",
        cta: "Order on Official iFood",
      },
      hoursTitle: "Opening Hours",
      schedule: [
        { days: "Monday to Saturday", hours: "12:00 PM – 12:00 AM" },
        { days: "Sunday", hours: "12:00 PM – 5:00 PM" },
        { days: "Weekday PF (Mon–Fri)", hours: "12:00 PM – 4:00 PM" },
        { days: "Walk-In Waitlist Opens", hours: "From 11:00 AM" },
      ],
      addressTitle: "Location",
      addressLines: [
        "R. Araújo, 124 — República",
        "Downtown · São Paulo, SP, Brazil",
        "ZIP 01220-020",
      ],
      metroNote: "3-minute walk from República Metro Station (Red & Yellow Lines).",
      mapCta: "Directions on Google Maps",
      eventsTitle: "Events, Groups & Press",
      eventsBody:
        "For private events, large groups, or press requests, contact our team directly via our official email or phone.",
      eventsCta: "eventos@acasadoporco.com.br",
    },
    ecosystem: {
      eyebrow: "Our Group in Downtown SP & Countryside",
      title: "From Sítio Rueda & Porco Real to República.",
      subtitle:
        "Steps from Rua Araújo, our sister venues and countryside farm form an ecosystem devoted to artisanal Brazilian gastronomy.",
      places: [
        {
          name: "Porco Real & Sítio Rueda",
          role: "Origin & Family Charcuterie",
          description:
            "Chef Jefferson Rueda's family charcuterie crafting artisanal cured meats from free-range caipira pork and organic farm produce.",
          location: "São José do Rio Pardo · SP",
        },
        {
          name: "Hot Pork",
          role: "Artisan Pork Hot Dogs",
          description:
            "100% artisanal caipira pork sausages, house-baked buns, and signature sauces steps from A Casa do Porco.",
          location: "Rua Bento Freitas, 454",
        },
        {
          name: "Sorveteria do Centro",
          role: "Artisan Brazilian Ice Cream",
          description:
            "Official partner behind iconic house desserts, including the Lime Tart served with our weekday PF.",
          location: "Rua Epitácio Pessoa, 94",
        },
        {
          name: "Merenda da Cidade",
          role: "Everyday Paulistano Kitchen",
          description:
            "Beloved São Paulo comfort classics celebrating everyday lunch culture in downtown SP.",
          location: "Rua Epitácio Pessoa, 98",
        },
      ],
    },
    footer: {
      tagline:
        "A swine sanctuary. Caipira cuisine, Porco Real artisan charcuterie, and open doors at Rua Araújo, 124 — República, São Paulo.",
      colVisit: "Address & Hours",
      colContact: "Contact & Events",
      colSocial: "Official Links",
      rights: "A Casa do Porco Bar · São Paulo, Brazil.",
      craftNote:
        "Information, menus, prices, and links sourced directly from A Casa do Porco's official channels.",
    },
    mobileBar: {
      reserve: "Reserve",
      menu: "Menu",
      directions: "Map",
    },
  },

  es: {
    nav: {
      story: "La Casa",
      menu: "Menú",
      gallery: "Galería",
      visit: "Visítanos",
      ecosystem: "Ecosistema",
      delivery: "Delivery",
      reserve: "Reservar",
    },
    hero: {
      eyebrow: "The World's 50 Best Restaurants · Cocina Caipira · São Paulo",
      headlineLine1: "Un Santuario",
      headlineLine2: "Porcino en el Centro.",
      subtitle:
        "La belleza y el sabor del cerdo en toda su extensión. Menú Degustación Porco D.O.C., Porco Sanzé y charcutería artesanal Porco Real en Rua Araújo, 124 — República.",
      ctaReserve: "Reservar Mesa",
      ctaMenu: "Ver Menú Oficial",
      ctaDelivery: "Pedir en iFood",
      locationLabel: "R. Araújo, 124 · República · São Paulo - SP",
      hoursLabel: "Lun a Sáb 12h–00h · Dom 12h–17h",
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
          rank: "Estrella Verde y Bib",
          title: "Gastronomía y Sostenibilidad",
          organization: "Guía Michelin São Paulo",
        },
      ],
    },
    story: {
      eyebrow: "Manifiesto Oficial · Desde 2015",
      title: "Gloria y generosidad en toda la extensión del cerdo caipira.",
      manifesto:
        "“Un santuario porcino. Casi un templo. Un culto. Una corriente filosófica. La belleza y el sabor del cerdo en toda su extensión. Gloria y generosidad. Bienvenidos a A Casa do Porco. Hermanos y hermanas.”",
      paragraphs: [
        "En Sítio Rueda y el frigorífico familiar Porco Real, en São José do Rio Pardo (SP), el chef Jefferson Rueda dirige la producción artesanal de embutidos de cerdo caipira criado en libertad y la huerta orgánica que abastece nuestra cocina.",
        "Junto a la chef y socia Janaína Torres (elegida Mejor Chef Mujer del Mundo por 50 Best), A Casa do Porco convirtió la Rua Araújo, 124 en destino gastronómico global con reservas online y mesas diarias por orden de llegada.",
      ],
      quote:
        "“Esta jornada de sabores no fue hecha por I.A.; aquí trabajamos a pulso hasta que queda increíble. Aquí todo se hace a mano.”",
      quoteAuthor: "Chef Jefferson Rueda · @jeffim_rueda",
      chefCardTag: "Chef Fundador",
      chefCardTitle: "Jefferson Rueda",
      chefCardCaption:
        "Creador del Porco San Zé, del frigorífico familiar Porco Real y de la cocina caipira contemporánea de A Casa do Porco.",
      pillars: [
        {
          number: "01",
          title: "Porco Real y Sítio Rueda",
          text: "Frigorífico familiar del chef Jefferson Rueda: embutidos artesanales de cerdo caipira en libertad y cosecha diaria del Sítio Rueda.",
        },
        {
          number: "02",
          title: "Porco San Zé",
          text: "Nació en Paraguay, pero fue bautizado, consagrado y convertido en leyenda en São José do Rio Pardo por el chef Jefferson Rueda.",
        },
        {
          number: "03",
          title: "Sin Muros en República",
          text: "Del Menú Degustación Porco D.O.C. de 6 pasos (R$ 265) al PF de lunes a viernes (R$ 98) y la ventanilla callejera de sándwiches.",
        },
      ],
    },
    menuSection: {
      eyebrow: "Menú Oficial Actualizado · 2026",
      title: "Cocina Caipira: sabores para compartir.",
      subtitle:
        "Platos y precios reales en BRL extraídos directamente del menú digital oficial de A Casa do Porco.",
      seasonalNote:
        "Los platos con ingredientes crudos o poco cocidos llevan aviso sanitario oficial (*). Precios y disponibilidad sujetos al día.",
      windowSandwichesNote:
        "Los sándwiches de cerdo asado, vegetariano y mixto caliente están disponibles únicamente en la ventanilla rápida del exterior.",
      ctaReserveTable: "Reservar Mesa en Tagme",
      ctaWineList: "Abrir Carta de Vinos Oficial",
      ctaFullQrMenu: "Ver Menú Digital Completo",
      categories: [
        {
          id: "tasting",
          label: "Menú Degustación",
          subtitle: "PORCO D.O.C — Denominación de Origen Caipira: Tiempo de los Sabores",
          highlightPrice: "Menú de 6 pasos: R$ 265,00",
          highlightDetail: "Maridaje de vinos opcional: R$ 210,00.",
          officialQrLink: RESTAURANT_LINKS.qrMenuTasting,
          officialQrLabel: "Abrir Menú Porco D.O.C. Oficial",
          groups: [
            {
              groupTitle: "Bocados Fríos",
              items: [
                { name: "Tartar", description: "Cerdo madurado* + Huevas de pescado* + Ají dulce + Leche de coco." },
                { name: "Guayaba", description: "Sorbete de guayaba + Ají biquinho + Guanciale + Wasabi." },
                { name: "Temaki (Porcotuna)", description: "Cerdo crudo* + Shiso + Arroz shari + Nori + Enoki." },
              ],
            },
            {
              groupTitle: "Bocados Calientes",
              items: [
                { name: "Porco a Passarinho", description: "Alita de pollo + Codeguim + Mostaza + Ajo frito." },
                { name: "Pan al Vapor", description: "Papada + Tucupi negro + Col morada + Berro." },
                { name: "Brocheta", description: "Lengua + Costilla + Wasabi + Fermentados." },
              ],
            },
            {
              groupTitle: "Entrada y Principal",
              items: [
                { name: "Tacacá de Cerdo", tag: "Entrada", description: "Piel de cerdo + Tucupi + Camarón + Jambu + Chicharrón." },
                { name: "Porco Sanzé", tag: "Principal · Clásico", description: "Chorizo caipira artesanal de la casa + guarniciones de la huerta de Sítio Rueda." },
              ],
            },
            {
              groupTitle: "Postres",
              items: [
                { name: "Chocólatra", description: "Pastel de brigadeiro + mermelada de cupuaçu + salsa de chocolate caliente + helado de cupuaçu + teja de chocolate." },
                { name: "Dulces + Café", description: "Pé de moça · Caramelo de leche de la abuela Carminha · Galleta de canela · Helado de maíz." },
              ],
            },
          ],
        },
        {
          id: "classics",
          label: "A la Carta",
          subtitle:
            "Curados Porco Real, tapas, chorizos a la brasa, Porco Sanzé, pastas y postres brasileños.",
          highlightPrice: "Porco Sanzé: R$ 131 · Churrasco do Jeffim (2p): R$ 262",
          highlightDetail:
            "Cabeza de cerdo asada solo con reserva (4 personas): R$ 498. Menú Infantil Leitãozinho disponible.",
          officialQrLink: RESTAURANT_LINKS.qrMenuALaCarte,
          officialQrLabel: "Abrir Menú A la Carta Oficial",
          groups: [
            {
              groupTitle: "Para Empezar: Curados y Cocidos (Porco Real)",
              groupNote: "Acompaña: pan de chicharrón + encurtidos de la casa + mostaza de tucupi.",
              items: [
                { name: "Mortadela", price: "R$ 65", description: "Charcutería artesanal Porco Real." },
                { name: "Embutido de cabeza de cerdo", price: "R$ 67", description: "Embutido tradicional de la casa." },
                { name: "Lardo curado “raza Canastra”", price: "R$ 67", description: "Curado artesanalmente en Porco Real." },
                { name: "Guanciale (papada curada)", price: "R$ 67", description: "Papada curada en casa." },
                { name: "Copa lomo curada", price: "R$ 67", description: "Cerdo caipira criado en libertad." },
                { name: "Degustación de embutidos", price: "R$ 69", tag: "Selección", description: "Tabla de curados y cocidos Porco Real." },
              ],
            },
            {
              groupTitle: "Para Picar",
              items: [
                { name: "Panceta + guayaba picante + encurtido de cebolla", price: "R$ 67", tag: "Clásico", description: "Panceta crujiente con glaseado de guayaba picante." },
                { name: "Torrezno de queso + guayaba picante", price: "R$ 56", tag: "Vegetariano", description: "Opción vegetariana con cebolla morada encurtida." },
                { name: "Sushi de papada + tucupi negro + pimienta japonesa", price: "R$ 65", tag: "Icónico", description: "Papada caramelizada sobre arroz y tucupi negro." },
                { name: "Tartar de cerdo madurado", price: "R$ 67", description: "Tempura de caruru + rábano + salicornia." },
                { name: "Tartar de hongos", price: "R$ 55", tag: "Vegetariano", description: "Hongos + rábano + cuajada + caruru." },
                { name: "Pan al vapor + papada", price: "R$ 63", description: "Papada + tucupi negro + col morada + berro." },
                { name: "Porco a passarinho", price: "R$ 63", description: "Alita de pollo + codeguim + mostaza + ajo frito." },
              ],
            },
            {
              groupTitle: "Para Compartir y Chorizos a la Brasa",
              groupNote: "Chorizos acompañan pan de chicharrón + harina de mandioca + vegetales de la huerta.",
              items: [
                { name: "Ensalada “croc corc”", price: "R$ 93", description: "Chips de mandioquinha + hojas + camarón + huevo frito + chicharrón." },
                { name: "Carpaccio", price: "R$ 92", description: "Cerdo madurado + anchoa + rúcula + parmesano." },
                { name: "Chorizo caipira tradicional", price: "R$ 83", description: "Tripa fina, asado a las brasas." },
                { name: "Chorizo cuiabano", price: "R$ 93", description: "Tripa gruesa, asado a las brasas." },
              ],
            },
            {
              groupTitle: "Principales, Pastas y Arroz",
              items: [
                { name: "Porco Sanzé + lo que vino de la huerta", price: "R$ 131", tag: "Estrella", description: "Nuestro clásico cerdo asado lentamente." },
                { name: "Cerdo a la milanesa", price: "R$ 145", description: "Lomo a la milanesa + burrata + salsa de tomate casera + tajarin." },
                { name: "Churrasco do Jeffim (2 personas)", price: "R$ 262", tag: "Para 2", description: "Copa lomo madurada + asado de tira + chorizo caipira + panceta ahumada con guayaba + guarniciones." },
                { name: "Amatriciana", price: "R$ 105", description: "Cavatelli + tomate italiano + guanciale Porco Real + parmesano." },
                { name: "Agnolotti a la carbonara", price: "R$ 114", description: "Pasta rellena + parmesano + guanciale + pimienta negra." },
                { name: "Arroz de suã del chef", price: "R$ 128", description: "Arroz meloso de cerdo + verdura salteada + queso coalho." },
                { name: "Menú Infantil Leitãozinho", price: "R$ 83 / R$ 92", description: "Pasta con tomate y albahaca (R$ 83) o Milanesa de cerdo + tajarin (R$ 92)." },
              ],
            },
            {
              groupTitle: "Postres",
              items: [
                { name: "Flan de leche", price: "R$ 57", description: "Vainilla + chantilly + algodón de azúcar." },
                { name: "Chocólatra", price: "R$ 63", description: "Pastel de brigadeiro + cupuaçu + chocolate caliente + teja crujiente." },
                { name: "Tapioca cremosa", price: "R$ 56", description: "Coco + mango + baba de moça + helado de piña." },
                { name: "Romeo y Julieta", price: "R$ 65", description: "Helado de guayaba + espuma de queso + guayaba cremosa + toffee." },
              ],
            },
          ],
        },
        {
          id: "executive",
          label: "PF Ejecutivo",
          subtitle: "PF de A Casa do Porco — Lunes a viernes, 12h a 16h",
          highlightPrice: "R$ 98 · Lun a Vie, 12h a 16h",
          highlightDetail:
            "Entrada + Cerdo asado 8 horas + Tarta de limón de Sorveteria do Centro. Huevo frito opcional + R$ 5.",
          officialQrLink: RESTAURANT_LINKS.qrMenuPf,
          officialQrLabel: "Abrir Menú PF Oficial",
          groups: [
            {
              groupTitle: "Entrada",
              items: [
                { name: "Pan de ajo a la brasa + Vinagreta + Mortadela Porco Real", description: "Pan de ajo a las brasas con vinagreta de ají dulce y Mortadela Porco Real." },
              ],
            },
            {
              groupTitle: "Principal",
              items: [
                { name: "Cerdo asado lentamente por 8 horas", tag: "Principal", description: "Arroz + ensalada de la huerta de Jeffin + farofa de cebolla + frijol tropeiro + plátano empanizado + chips de papa." },
                { name: "Huevo de campo frito (opcional)", price: "+ R$ 5", description: "Adicional opcional para tu PF." },
              ],
            },
            {
              groupTitle: "Postre",
              items: [
                { name: "Tarta de limón de Sorveteria do Centro", description: "Helado de limón + merengue + galleta + mousse de limón." },
              ],
            },
          ],
        },
        {
          id: "bar",
          label: "Bebidas y Cócteles",
          subtitle:
            "Carta Oficial de Bebidas — Cócteles de Autor con Cachaça da Lage y Maridajes.",
          highlightPrice: "Cócteles de autor: R$ 45 a R$ 62",
          highlightDetail:
            "Carta de Vinos oficial completa disponible en nuestro menú digital.",
          officialQrLink: RESTAURANT_LINKS.qrMenuDrinks,
          officialQrLabel: "Abrir Carta de Bebidas Oficial",
          groups: [
            {
              groupTitle: "Autorales de la Casa con Cachaça da Lage",
              items: [
                { name: "Caju Amigo", price: "R$ 45", description: "Cachaça + jugo de caju + compota + limón." },
                { name: "Caju de Cabo a Rabo", price: "R$ 50", description: "Cachaça + Jerez Fino + limón + almíbar y jugo de caju + Tónica Fever-Tree." },
                { name: "Batidinha do Chefinho", price: "R$ 45", description: "Cachaça + Tequila Reposado + leche de coco + guanábana + piña + melaza." },
                { name: "Da Horta", price: "R$ 50", description: "Cachaça + limón cravo + poleo + menta + sorbete de ají dulce + Tónica Fever-Tree." },
                { name: "Espresso 2222", price: "R$ 60", description: "Cachaça + Ron Mount Gay Black Barrel + Oporto blanco + Jerez + Tia Maria." },
                { name: "Araujo 124", price: "R$ 50", description: "Cachaça + Bourbon Woodford Reserve + Campari + Disaronno + naranja + soda Fever-Tree." },
                { name: "Limonada de Cana", price: "R$ 49", description: "Cachaça + limoncello Villa Massa + espumoso." },
                { name: "Da Casa", price: "R$ 49", description: "Cachaça + Ron Mount Gay + melaza + fernet + angostura + aceituna." },
              ],
            },
            {
              groupTitle: "Cócteles con Bocado de la Casa",
              items: [
                { name: "Porco Veio + tostada con mantequilla y anchoa", price: "R$ 55", tag: "Con Bocado", description: "Cachaça da Lage + Jack Daniel's Single Barrel + Jack Daniel's infundido en bacon + miel + bitters." },
                { name: "Central + sushi de papada", price: "R$ 62", tag: "Con Bocado", description: "Whiskey Rye Highwest + Cachaça da Lage + Vermut Tinto + Jerez Oloroso + Cointreau Noir." },
              ],
            },
          ],
        },
      ],
    },
    atmosphere: {
      eyebrow: "Fotografía Oficial Real · A Casa do Porco",
      title: "El salón, los platos y quienes hacen la casa.",
      subtitle:
        "Fotografías reales oficiales del salón en Rua Araújo, 124, los clásicos de nuestra cocina y el chef Jefferson Rueda.",
      photos: [
        {
          src: "/images/official/real-w50-01.jpg",
          title: "Barra y Salón — Rua Araújo, 124",
          caption: "La icónica barra de madera y concreto en el corazón de República.",
          aspect: "wide",
        },
        {
          src: "/images/official/real-50best-1.jpg",
          title: "Porco Sanzé y Huerta de Sítio Rueda",
          caption: "Cerdo caipira asado lentamente, chorizo de la casa y guarniciones frescas.",
          aspect: "standard",
        },
        {
          src: "/images/official/real-w50-03.jpg",
          title: "Sushi de Papada con Tucupi Negro",
          caption: "Papada caramelizada sobre arroz avinagrado y tucupi negro amazónico.",
          aspect: "standard",
        },
        {
          src: "/images/official/real-50best-2.jpg",
          title: "Ambiente del Salón",
          caption: "Alta gastronomía sin rigidez en el centro histórico de São Paulo.",
          aspect: "tall",
        },
        {
          src: "/images/official/real-50best-3.jpg",
          title: "Dulces y Café del Menú Degustación",
          caption: "Caramelo de leche de la abuela Carminha, galleta de cerdito y café servido sobre madera.",
          aspect: "tall",
        },
      ],
    },
    visit: {
      eyebrow: "Planifica tu Visita",
      title: "¿No reservaste? Tenemos mesas todos los días.",
      subtitle:
        "Horarios oficiales, reservas en Tagme, orden de llegada y delivery oficial en iFood.",
      reservationCard: {
        badge: "Online · Tagme Oficial",
        title: "Reservas Anticipadas",
        description:
          "Reserva tu mesa directamente en nuestra plataforma oficial Tagme.",
        bullets: [
          "Sistema oficial de reservas Tagme",
          "Ideal para grupos y Menú Degustación Porco D.O.C.",
          "Cabeza de cerdo asada (4 personas · R$ 498) solo bajo reserva",
        ],
        cta: "Reservar Online en Tagme",
      },
      walkInCard: {
        badge: "Todos los Días · Sin Reserva",
        title: "Orden de Llegada",
        description:
          "Tenemos mesas todos los días por orden de llegada. Deja tu nombre con la hostess desde las 11h para recibir el tiempo estimado.",
        tipTitle: "Horarios Más Tranquilos (Info Oficial)",
        tipBody:
          "De lunes a jueves, de 15h a 18h30. Sábados, domingos y feriados son más concurridos — llega antes de las 11h o 2 a 3 horas antes.",
        bullets: [
          "Lista presencial abierta desde las 11h en R. Araújo, 124",
          "Tiempo estimado informado en el momento por la hostess",
          "Ventanilla rápida exterior con sándwiches de cerdo asado, vegetariano y mixto",
        ],
      },
      deliveryCard: {
        badge: "En Casa · Oficial",
        title: "Delivery Oficial en iFood",
        description:
          "Disfruta los sabores de A Casa do Porco en casa pidiendo directamente en nuestra tienda oficial en iFood.",
        cta: "Pedir en iFood Oficial",
      },
      hoursTitle: "Horarios",
      schedule: [
        { days: "Lunes a Sábado", hours: "12:00 a 00:00" },
        { days: "Domingo", hours: "12:00 a 17:00" },
        { days: "PF Ejecutivo (Lun–Vie)", hours: "12:00 a 16:00" },
        { days: "Lista Presencial", hours: "Desde las 11:00" },
      ],
      addressTitle: "Ubicación",
      addressLines: [
        "R. Araújo, 124 — República",
        "Centro Histórico · São Paulo, SP",
        "CEP 01220-020",
      ],
      metroNote: "A 3 minutos a pie de la Estación República (Líneas Roja y Amarilla).",
      mapCta: "Abrir ruta en Google Maps",
      eventsTitle: "Eventos, Grupos y Prensa",
      eventsBody:
        "Para eventos, grupos especiales o prensa, escribe directamente a nuestro correo oficial.",
      eventsCta: "eventos@acasadoporco.com.br",
    },
    ecosystem: {
      eyebrow: "Nuestro Grupo en el Centro e Interior",
      title: "De Sítio Rueda y Porco Real al corazón de República.",
      subtitle:
        "A pasos de la Rua Araújo, nuestras casas y producción propia conforman un ecosistema de gastronomía brasileña artesanal.",
      places: [
        {
          name: "Porco Real y Sítio Rueda",
          role: "Origen y Frigorífico Familiar",
          description:
            "Frigorífico familiar del chef Jefferson Rueda con embutidos artesanales de cerdo caipira en libertad y huerta orgánica.",
          location: "São José do Rio Pardo · SP",
        },
        {
          name: "Hot Pork",
          role: "Hot Dog Artesanal",
          description:
            "Salchicha 100% artesanal de cerdo caipira, pan de la casa y salsas de autor a metros de A Casa do Porco.",
          location: "Rua Bento Freitas, 454",
        },
        {
          name: "Sorveteria do Centro",
          role: "Heladería Artesanal",
          description:
            "Socia oficial de nuestros postres, incluida la Tarta de Limón del PF Ejecutivo.",
          location: "Rua Epitácio Pessoa, 94",
        },
        {
          name: "Merenda da Cidade",
          role: "Cocina Cotidiana",
          description:
            "Clásicos paulistanos pensados para celebrar el almuerzo en el Centro de São Paulo.",
          location: "Rua Epitácio Pessoa, 98",
        },
      ],
    },
    footer: {
      tagline:
        "Un santuario porcino. Cocina caipira, charcutería Porco Real y puertas abiertas en Rua Araújo, 124 — República, São Paulo.",
      colVisit: "Dirección y Horarios",
      colContact: "Contacto y Eventos",
      colSocial: "Enlaces Oficiales",
      rights: "A Casa do Porco Bar · São Paulo, Brasil.",
      craftNote:
        "Datos, menús, precios y enlaces extraídos directamente de los canales oficiales de A Casa do Porco.",
    },
    mobileBar: {
      reserve: "Reservar",
      menu: "Menú",
      directions: "Mapa",
    },
  },
};
