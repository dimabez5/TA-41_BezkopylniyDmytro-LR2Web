CREATE TABLE products (
    id TEXT PRIMARY KEY NOT NULL,
    name TEXT NOT NULL,
    price INTEGER NOT NULL CHECK (price >= 0),
    image TEXT NOT NULL,
    category TEXT NOT NULL,
    platform TEXT NOT NULL,
    year INTEGER NOT NULL CHECK (year BETWEEN 1900 AND 2100),
    description TEXT NOT NULL,
    sort_order INTEGER NOT NULL UNIQUE
);

INSERT INTO products (id, name, price, image, category, platform, year, description, sort_order)
VALUES
    ('ps1', 'PlayStation 1', 3500, '/images/ps1.png', 'Домашні консолі', 'PlayStation', 1994, 'Консоль, що відкрила ціле покоління тривимірних пригод.', 1),
    ('ps-one', 'PS one', 3800, '/images/ps one.png', 'Домашні консолі', 'PlayStation', 2000, 'Компактна версія першої PlayStation з упізнаваним дизайном.', 2),
    ('ps2-fat', 'PlayStation 2 Fat', 4500, '/images/ps2 fat.png', 'Домашні консолі', 'PlayStation', 2000, 'Оригінальна PS2 з величезною бібліотекою класичних ігор.', 3),
    ('ps2-slim', 'PlayStation 2 Slim', 4800, '/images/ps2 slim.png', 'Домашні консолі', 'PlayStation', 2004, 'Тонка та компактна версія легендарної PlayStation 2.', 4),
    ('ps3-fat', 'PlayStation 3 Fat', 6500, '/images/ps3 fat.png', 'Домашні консолі', 'PlayStation', 2006, 'Перша версія PS3 для ігор нового покоління та Blu-ray.', 5),
    ('ps3-slim', 'PlayStation 3 Slim', 6000, '/images/ps3 slim.png', 'Домашні консолі', 'PlayStation', 2009, 'Оновлена PlayStation 3 у компактнішому корпусі.', 6),
    ('ps3-super-slim', 'PlayStation 3 Super Slim', 6800, '/images/ps3 super slim.png', 'Домашні консолі', 'PlayStation', 2012, 'Найкомпактніша PS3 з розсувною кришкою дисковода.', 7),
    ('psp', 'PlayStation Portable (PSP)', 4000, '/images/psp.png', 'Портативні консолі', 'PlayStation', 2004, 'Портативний світ PlayStation у твоїх руках.', 8),
    ('ps-vita', 'PlayStation Vita', 8500, '/images/ps vita.png', 'Портативні консолі', 'PlayStation', 2011, 'Портативна консоль із яскравим екраном та двома стіками.', 9),
    ('xbox-original', 'Original Xbox', 4500, '/images/xbox original.png', 'Домашні консолі', 'Xbox', 2001, 'Перша Xbox, з якої почалася історія зеленої команди.', 10),
    ('xbox-360-fat', 'Xbox 360 Fat', 4800, '/images/xbox 360 fat.png', 'Домашні консолі', 'Xbox', 2005, 'Класична Xbox 360 для легендарних ігор свого покоління.', 11),
    ('xbox-360', 'Xbox 360 Slim', 5500, '/images/xbox 360.png', 'Домашні консолі', 'Xbox', 2010, 'Оновлена Xbox 360 у витонченому корпусі.', 12),
    ('metal-gear', 'Metal Gear Solid (1998)', 1500, '/images/MetalGearSolid(1998)4.jpg', 'Відеоігри', 'PlayStation', 1998, 'Шпигунська пригода Снейка, що змінила жанр стелсу.', 13),
    ('gran-turismo', 'Gran Turismo (1997)', 850, '/images/GranTurismo(1997).jpg', 'Відеоігри', 'PlayStation', 1997, 'Культовий автосимулятор із великою колекцією машин.', 14),
    ('god-of-war', 'God of War (2005)', 1100, '/images/GodOfWar(2005).jpg', 'Відеоігри', 'PlayStation', 2005, 'Міфологічна історія помсти спартанського воїна Кратоса.', 15),
    ('shadow', 'Shadow of the Colossus (2005)', 1300, '/images/ShadowOfTheColossus(2005).jpg', 'Відеоігри', 'PlayStation', 2005, 'Атмосферна подорож та зустрічі з величними колосами.', 16),
    ('uncharted', 'Uncharted 3: Drake''s Deception (2011)', 650, '/images/Uncharted3DrakesDeception(2011).jpg', 'Відеоігри', 'PlayStation', 2011, 'Кінематографічна пригода Натана Дрейка у пошуках таємниць.', 17),
    ('halo', 'Halo: Combat Evolved (2001)', 950, '/images/HALOCompaignEvolved(2001).jpg', 'Відеоігри', 'Xbox', 2001, 'Початок космічної саги про Майстра Чіфа.', 18),
    ('halo-3', 'Halo 3 (2007)', 750, '/images/HALO3(2007).jpg', 'Відеоігри', 'Xbox', 2007, 'Продовження легендарної науково-фантастичної саги.', 19),
    ('gears', 'Gears of War (2006)', 700, '/images/GearsOfWar(2006).jpg', 'Відеоігри', 'Xbox', 2006, 'Напружений командний екшен у світі Сери.', 20),
    ('forza', 'Forza Motorsport (2005)', 600, '/images/ForzaMotorsport(2005).jpg', 'Відеоігри', 'Xbox', 2005, 'Перша частина серії перегонів для шанувальників авто.', 21),
    ('fable', 'Fable II (2008)', 850, '/images/FableII(2008).jpg', 'Відеоігри', 'Xbox', 2008, 'Казкова рольова пригода у світі Альбіону.', 22);
