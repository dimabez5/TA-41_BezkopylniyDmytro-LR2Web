// Шлях спирається на base Vite, тому працює і в підкаталозі GitHub Pages.
const image = (file) => `${import.meta.env.BASE_URL}images/${file}`

export const products = [
  { id: 'ps1', name: 'PlayStation 1', price: 3500, image: image('ps1.png'), category: 'Домашні консолі', platform: 'PlayStation', year: 1994, description: 'Консоль, що відкрила ціле покоління тривимірних пригод.' },
  { id: 'ps-one', name: 'PS one', price: 3800, image: image('ps one.png'), category: 'Домашні консолі', platform: 'PlayStation', year: 2000, description: 'Компактна версія першої PlayStation з упізнаваним дизайном.' },
  { id: 'ps2-fat', name: 'PlayStation 2 Fat', price: 4500, image: image('ps2 fat.png'), category: 'Домашні консолі', platform: 'PlayStation', year: 2000, description: 'Оригінальна PS2 з величезною бібліотекою класичних ігор.' },
  { id: 'ps2-slim', name: 'PlayStation 2 Slim', price: 4800, image: image('ps2 slim.png'), category: 'Домашні консолі', platform: 'PlayStation', year: 2004, description: 'Тонка та компактна версія легендарної PlayStation 2.' },
  { id: 'ps3-fat', name: 'PlayStation 3 Fat', price: 6500, image: image('ps3 fat.png'), category: 'Домашні консолі', platform: 'PlayStation', year: 2006, description: 'Перша версія PS3 для ігор нового покоління та Blu-ray.' },
  { id: 'ps3-slim', name: 'PlayStation 3 Slim', price: 6000, image: image('ps3 slim.png'), category: 'Домашні консолі', platform: 'PlayStation', year: 2009, description: 'Оновлена PlayStation 3 у компактнішому корпусі.' },
  { id: 'ps3-super-slim', name: 'PlayStation 3 Super Slim', price: 6800, image: image('ps3 super slim.png'), category: 'Домашні консолі', platform: 'PlayStation', year: 2012, description: 'Найкомпактніша PS3 з розсувною кришкою дисковода.' },
  { id: 'psp', name: 'PlayStation Portable (PSP)', price: 4000, image: image('psp.png'), category: 'Портативні консолі', platform: 'PlayStation', year: 2004, description: 'Портативний світ PlayStation у твоїх руках.' },
  { id: 'ps-vita', name: 'PlayStation Vita', price: 8500, image: image('ps vita.png'), category: 'Портативні консолі', platform: 'PlayStation', year: 2011, description: 'Портативна консоль із яскравим екраном та двома стіками.' },
  { id: 'xbox-original', name: 'Original Xbox', price: 4500, image: image('xbox original.png'), category: 'Домашні консолі', platform: 'Xbox', year: 2001, description: 'Перша Xbox, з якої почалася історія зеленої команди.' },
  { id: 'xbox-360-fat', name: 'Xbox 360 Fat', price: 4800, image: image('xbox 360 fat.png'), category: 'Домашні консолі', platform: 'Xbox', year: 2005, description: 'Класична Xbox 360 для легендарних ігор свого покоління.' },
  { id: 'xbox-360', name: 'Xbox 360 Slim', price: 5500, image: image('xbox 360.png'), category: 'Домашні консолі', platform: 'Xbox', year: 2010, description: 'Оновлена Xbox 360 у витонченому корпусі.' },
  { id: 'metal-gear', name: 'Metal Gear Solid (1998)', price: 1500, image: image('MetalGearSolid(1998)4.jpg'), category: 'Відеоігри', platform: 'PlayStation', year: 1998, description: 'Шпигунська пригода Снейка, що змінила жанр стелсу.' },
  { id: 'gran-turismo', name: 'Gran Turismo (1997)', price: 850, image: image('GranTurismo(1997).jpg'), category: 'Відеоігри', platform: 'PlayStation', year: 1997, description: 'Культовий автосимулятор із великою колекцією машин.' },
  { id: 'god-of-war', name: 'God of War (2005)', price: 1100, image: image('GodOfWar(2005).jpg'), category: 'Відеоігри', platform: 'PlayStation', year: 2005, description: 'Міфологічна історія помсти спартанського воїна Кратоса.' },
  { id: 'shadow', name: 'Shadow of the Colossus (2005)', price: 1300, image: image('ShadowOfTheColossus(2005).jpg'), category: 'Відеоігри', platform: 'PlayStation', year: 2005, description: 'Атмосферна подорож та зустрічі з величними колосами.' },
  { id: 'uncharted', name: "Uncharted 3: Drake's Deception (2011)", price: 650, image: image('Uncharted3DrakesDeception(2011).jpg'), category: 'Відеоігри', platform: 'PlayStation', year: 2011, description: 'Кінематографічна пригода Натана Дрейка у пошуках таємниць.' },
  { id: 'halo', name: 'Halo: Combat Evolved (2001)', price: 950, image: image('HALOCompaignEvolved(2001).jpg'), category: 'Відеоігри', platform: 'Xbox', year: 2001, description: 'Початок космічної саги про Майстра Чіфа.' },
  { id: 'halo-3', name: 'Halo 3 (2007)', price: 750, image: image('HALO3(2007).jpg'), category: 'Відеоігри', platform: 'Xbox', year: 2007, description: 'Продовження легендарної науково-фантастичної саги.' },
  { id: 'gears', name: 'Gears of War (2006)', price: 700, image: image('GearsOfWar(2006).jpg'), category: 'Відеоігри', platform: 'Xbox', year: 2006, description: 'Напружений командний екшен у світі Сери.' },
  { id: 'forza', name: 'Forza Motorsport (2005)', price: 600, image: image('ForzaMotorsport(2005).jpg'), category: 'Відеоігри', platform: 'Xbox', year: 2005, description: 'Перша частина серії перегонів для шанувальників авто.' },
  { id: 'fable', name: 'Fable II (2008)', price: 850, image: image('FableII(2008).jpg'), category: 'Відеоігри', platform: 'Xbox', year: 2008, description: 'Казкова рольова пригода у світі Альбіону.' },
]

export const formatPrice = (value) => `${new Intl.NumberFormat('uk-UA').format(value)} грн`
