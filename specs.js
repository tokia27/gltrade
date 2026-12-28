// GLTrade — ტექნიკის ზუსტი ტექნიკური მონაცემები (ყავის აპარატები, Laurastar, ტექნიკა)
// ------------------------------------------------------------------
// მონაცემები შეგროვებულია მწარმოებლის ოფიციალური მონაცემთა ფურცლებიდან (data sheet) და
// მსხვილი ევროპული მაღაზიების სპეციფიკაციებიდან. წყაროებს შორის სხვაობისას აღებულია მწარმოებლის მონაცემი.
// ფორმატი:  ID: [[გასაღები, მნიშვნელობა], ...]
//   გასაღები — SPEC_LABELS-იდან; მნიშვნელობა — ტექსტი (ქართული ერთეულებით, en/ru-ზე ავტომატურად ითარგმნება)
//   ან [ka, en, ru]. პირველი 5 მწკრივი ჩანს ფასის ქვემოთ „მთავარი მახასიათებლები“-ში.

const SPEC_LABELS = {
    width: ['სიგანე', 'Width', 'Ширина'],
    thickness: ['სისქე', 'Thickness', 'Толщина'],
    type: ['ტიპი', 'Type', 'Тип'],
    power: ['სიმძლავრე', 'Power', 'Мощность'],
    voltage: ['ძაბვა', 'Voltage', 'Напряжение'],
    pressure: ['ტუმბოს წნევა', 'Pump pressure', 'Давление помпы'],
    steam: ['ორთქლის წნევა', 'Steam pressure', 'Давление пара'],
    steam_speed: ['ორთქლის სიჩქარე', 'Steam speed', 'Скорость пара'],
    tank: ['წყლის ავზი', 'Water tank', 'Резервуар для воды'],
    beans: ['მარცვლის კონტეინერი', 'Bean container', 'Контейнер для зёрен'],
    grinder: ['საფქვავი', 'Grinder', 'Кофемолка'],
    milk: ['რძის სისტემა', 'Milk system', 'Молочная система'],
    milk_cap: ['რძის მოცულობა', 'Milk capacity', 'Объём молока'],
    drinks: ['სასმელები', 'Drinks', 'Напитки'],
    display: ['ეკრანი / მართვა', 'Display / controls', 'Дисплей / управление'],
    app: ['აპლიკაცია', 'App', 'Приложение'],
    cups: ['ფინჯნები', 'Cups', 'Чашек'],
    jug: ['ჭურჭელი (დოქი)', 'Carafe', 'Колба'],
    filter: ['ფილტრის ზომა', 'Filter size', 'Размер фильтра'],
    brew_temp: ['ხარშვის ტემპერატურა', 'Brewing temperature', 'Температура заваривания'],
    heatup: ['გახურების დრო', 'Heat-up time', 'Время нагрева'],
    fan: ['მაგიდის ვენტილატორი', 'Board fan', 'Вентилятор доски'],
    board: ['საუთოვებელი ზედაპირი', 'Ironing surface', 'Гладильная поверхность'],
    board_height: ['მაგიდის სიმაღლე', 'Board height', 'Высота доски'],
    iron_weight: ['უთოს წონა', 'Iron weight', 'Вес утюга'],
    cable: ['სადენის სიგრძე', 'Cable length', 'Длина кабеля'],
    steam_cord: ['ორთქლის შლანგის სიგრძე', 'Steam hose length', 'Длина паровой трубки'],
    spout: ['ნაკადის სიმაღლე', 'Spout height', 'Высота носика'],
    dims: ['ზომები (სიგ. × სიმ. × სიღ.)', 'Dimensions (W × H × D)', 'Размеры (Ш × В × Г)'],
    dims_hwl: ['ზომები (სიმ. × სიგ. × სიგრძე)', 'Dimensions (H × W × L)', 'Размеры (В × Ш × Д)'],
    folded: ['დაკეცილი ზომა', 'Folded size', 'В сложенном виде'],
    weight: ['წონა', 'Weight', 'Вес'],
    color: ['ფერი', 'Color', 'Цвет'],
    extra: ['დამატებით', 'Also', 'Дополнительно'],
    included: ['კომპლექტში', 'In the box', 'Комплектация']
};

const T_AUTO = ['სრულად ავტომატური ყავის აპარატი (მარცვლიდან)', 'Fully automatic bean-to-cup machine', 'Автоматическая кофемашина (из зёрен)'];
const G_STEEL5 = ['ფოლადის კონუსური, 5 დონე', 'Steel conical, 5 settings', 'Стальная коническая, 5 ступеней'];
const G_HARD = ['გამაგრებული ფოლადის კონუსური', 'Hardened-steel conical', 'Коническая из закалённой стали'];
const NO_MILK = ['არ აქვს', 'None', 'Нет'];
const LS_IRON_SYS = ['უთოს სისტემა აქტიური მაგიდით (ორთქლის გენერატორი)', 'Ironing system with active board (steam generator)', 'Гладильная система с активной доской (парогенератор)'];

const PURISTA = [
    ['type', T_AUTO], ['power', '1450 W'], ['pressure', '15 ბარი'], ['tank', '1.2 ლ'], ['beans', '125 გ'],
    ['grinder', G_STEEL5], ['milk', NO_MILK],
    ['drinks', ['ესპრესო, ყავა (კაფე კრემი), 2 ფინჯანი ერთდროულად', 'Espresso, café crème, 2 cups at once', 'Эспрессо, кофе крема, 2 чашки сразу']],
    ['dims', '20 × 32.5 × 45.5 სმ'], ['weight', 'დაახლ. 7.9 კგ']
];
const SOLO_PM = [
    ['type', T_AUTO], ['power', '1400 W'], ['pressure', '15 ბარი'], ['tank', '1.2 ლ'], ['beans', '125 გ'],
    ['grinder', ['ფოლადის კონუსური', 'Steel conical', 'Стальная коническая']],
    ['milk', ['Perfect Milk კაპუჩინატორი (ორთქლით)', 'Perfect Milk cappuccinatore (steam)', 'Капучинатор Perfect Milk (пар)']],
    ['dims', '20 × 32.5 × 45.5 სმ'], ['weight', 'დაახლ. 8.3 კგ'],
    ['extra', ['0 ვატიანი გამომრთველი, ავტომატური წმენდა და კირქვის მოცილება', '0-watt switch, automatic cleaning and descaling', 'Выключатель 0 Вт, автоочистка и удаление накипи']]
];
const PASSIONE = [
    ['type', T_AUTO], ['power', '1450 W'], ['pressure', '15 ბარი'], ['tank', '1.2 ლ'], ['beans', '125 გ'],
    ['grinder', ['უჟანგავი ფოლადის კონუსური', 'Stainless-steel conical', 'Коническая из нержавеющей стали']],
    ['milk', ['ავტომატური რძის სისტემა (One Touch)', 'Automatic milk system (One Touch)', 'Автоматическая молочная система (One Touch)']],
    ['drinks', ['10 რეცეპტი: ესპრესო, კაფე კრემი, კაპუჩინო, ლატე მაკიატო, რისტრეტო, ლუნგო, ამერიკანო...', '10 recipes: espresso, café crème, cappuccino, latte macchiato, ristretto, lungo, americano...', '10 рецептов: эспрессо, кофе крема, капучино, латте макиато, ристретто, лунго, американо...']],
    ['display', ['TFT ფერადი ეკრანი', 'TFT colour display', 'Цветной TFT-дисплей']],
    ['dims', '25.3 × 39 × 38 სმ'], ['weight', '8.5 კგ']
];
const LATTE_SELECT = [
    ['type', T_AUTO], ['power', '1400 W'], ['pressure', '15 ბარი'], ['tank', '1.8 ლ'],
    ['beans', ['2 × 135 გ (ორკამერიანი Bean Select)', '2 × 135 g (dual-chamber Bean Select)', '2 × 135 г (двухкамерный Bean Select)']],
    ['grinder', G_STEEL5],
    ['milk', ['რძის კონტეინერი / მილი, ერთი შეხებით', 'Milk container / tube, one touch', 'Контейнер / трубка для молока, одним касанием']],
    ['brew_temp', '85 / 90 / 95 °C'], ['display', ['TFT ფერადი ეკრანი', 'TFT colour display', 'Цветной TFT-дисплей']],
    ['dims', '25.5 × 35.2 × 47.3 სმ'], ['weight', '9.3 კგ'],
    ['extra', ['ფქვილი ყავის განყოფილება, Pro Aqua ფილტრი', 'Ground-coffee chute, Pro Aqua filter', 'Отсек для молотого кофе, фильтр Pro Aqua']]
];
const BARISTA_T = [
    ['type', T_AUTO], ['power', '1450 W'], ['pressure', '15 ბარი'], ['tank', '1.8 ლ'],
    ['beans', ['ორკამერიანი (Bean Select)', 'Dual-chamber (Bean Select)', 'Двухкамерный (Bean Select)']],
    ['milk', ['რძის მილი, ერთი შეხებით', 'Milk tube, one touch', 'Молочная трубка, одним касанием']],
    ['drinks', ['18 რეცეპტი, 4 მომხმარებლის პროფილი', '18 recipes, 4 user profiles', '18 рецептов, 4 профиля']],
    ['app', ['Melitta Connect (Bluetooth)', 'Melitta Connect (Bluetooth)', 'Melitta Connect (Bluetooth)']],
    ['display', ['TFT ფერადი ეკრანი, Touch & Slide', 'TFT colour display, Touch & Slide', 'Цветной TFT-дисплей, Touch & Slide']],
    ['dims', '25.9 × 37.2 × 46.7 სმ'], ['weight', 'დაახლ. 10.3 კგ']
];
const EPOUR = [
    ['type', ['ფილტრის ყავის აპარატი (Pour Over სისტემა)', 'Filter coffee maker (pour-over system)', 'Капельная кофеварка (pour-over)']],
    ['power', '1515 W'], ['tank', '1 ლ'], ['cups', '8'], ['filter', '1x4'], ['brew_temp', '92–96 °C'],
    ['jug', ['მინის დოქი, 1 ლ', 'Glass carafe, 1 L', 'Стеклянная колба, 1 л']],
    ['dims', '16.7 × 35.7 × 35.9 სმ'], ['weight', 'დაახლ. 3.6 კგ'],
    ['extra', ['მბრუნავი წყლის გამომშვები 360°, წინასწარი დანამვა (blooming), ავტომატური გამორთვა', 'Rotating 360° water outlet, blooming phase, auto shut-off', 'Вращающийся носик 360°, предсмачивание, автоотключение']]
];
const LAURA_S = [
    ['type', LS_IRON_SYS], ['power', '2200 W'], ['steam', '3.5 ბარი (მუდმივი)'], ['tank', '1.2 ლ'],
    ['fan', ['16 VA, 2 სიჩქარე (შეწოვა და ჰაერის ბალიში)', '16 VA, 2 speeds (suction and blowing)', '16 ВА, 2 скорости (всасывание и поддув)']],
    ['board', '125 × 42 სმ'], ['board_height', '82–102 სმ'], ['folded', '137 × 42 × 20 სმ'],
    ['iron_weight', '1.26 კგ'], ['cable', '2.3 მ'], ['steam_cord', '2.1 მ'], ['weight', '19 კგ'], ['heatup', ['3 წუთი', '3 minutes', '3 минуты']]
];

const PRODUCT_SPECS = {
    // ---- Melitta ავტომატური ყავის აპარატები ----
    3570: PURISTA,
    3571: SOLO_PM, 3572: SOLO_PM,
    3573: PASSIONE, 3574: PASSIONE,
    3575: LATTE_SELECT, 3576: LATTE_SELECT,
    3577: BARISTA_T,
    // ---- Melitta ფილტრის აპარატები ----
    3582: [
        ['type', ['კომპაქტური ფილტრის ყავის აპარატი', 'Compact filter coffee maker', 'Компактная капельная кофеварка']],
        ['power', '500 W'], ['cups', '1–2'], ['filter', '100'],
        ['extra', ['ავტომატური გამორთვა 40 წუთში', 'Auto shut-off after 40 min', 'Автоотключение через 40 мин']]
    ],
    3583: [
        ['type', ['ფილტრის ყავის აპარატი', 'Filter coffee maker', 'Капельная кофеварка']],
        ['power', '1525 W'], ['tank', '1.25 ლ'], ['cups', '10'], ['filter', '1x4'],
        ['jug', ['მინის დოქი', 'Glass carafe', 'Стеклянная колба']],
        ['dims_hwl', '35.5 × 36 × 16 სმ'], ['weight', '2.83 კგ'],
        ['extra', ['წვეთის შემაჩერებელი, თბილად შენახვა, ავტომატური გამორთვა, კირქვის მოცილების პროგრამა, განათებული წყლის დონე', 'Drip stop, keep-warm, auto shut-off, descaling programme, illuminated water level', 'Капля-стоп, подогрев, автоотключение, программа очистки от накипи, подсветка уровня воды']]
    ],
    3584: EPOUR, 3585: EPOUR,
    3586: [
        ['type', ['ფილტრის ყავის აპარატი საფქვავით (Pour Over სისტემა)', 'Filter coffee maker with grinder (pour-over)', 'Капельная кофеварка с кофемолкой (pour-over)']],
        ['power', '1515 W'], ['tank', '1 ლ'], ['cups', '8'], ['beans', '160 გ'],
        ['grinder', ['კონუსური', 'Conical', 'Коническая']], ['filter', '1x4'],
        ['jug', ['მინის დოქი, 1 ლ', 'Glass carafe, 1 L', 'Стеклянная колба, 1 л']], ['weight', '4.6 კგ'],
        ['extra', ['მბრუნავი წყლის გამომშვები 360°, ყავის სიმაგრის და ფინჯნების რაოდენობის რეგულირება, თბილად შენახვა 40 წუთამდე', 'Rotating 360° outlet, adjustable strength and cup count, keep-warm up to 40 min', 'Вращающийся носик 360°, регулировка крепости и числа чашек, подогрев до 40 мин']]
    ],
    // ---- საფქვავები, რძის ამომყვანი, Pour over ----
    3587: [['type', ['ელექტრო ყავის საფქვავი (დანებიანი)', 'Electric blade coffee grinder', 'Электрическая ножевая кофемолка']], ['power', '150 W'], ['beans', '60 გ'], ['voltage', '220–240 V / 50–60 Hz']],
    3588: [['type', ['ელექტრო ყავის საფქვავი (დისკებიანი)', 'Electric burr coffee grinder', 'Электрическая жерновая кофемолка']], ['power', '100 W'], ['beans', '200 გ (14 ფინჯნამდე)'], ['dims', '9.5 × 25.5 × 16.5 სმ'], ['weight', '1.23 კგ']],
    3589: [['type', ['ელექტრო ყავის საფქვავი (დისკებიანი)', 'Electric burr coffee grinder', 'Электрическая жерновая кофемолка']], ['power', '100 W'], ['beans', '200 გ (14 ფინჯნამდე)'], ['dims', '9.5 × 25.5 × 16.5 სმ'], ['weight', '1.23 კგ']],
    3590: [
        ['type', ['ელექტრო რძის ამომყვანი (ცხელი და ცივი ქაფი)', 'Electric milk frother (hot and cold foam)', 'Электрический вспениватель (горячая и холодная пена)']],
        ['power', '450 W'], ['milk_cap', ['ქაფი — 150 მლ-მდე, თბილი რძე — 100–250 მლ', 'Foam up to 150 ml, warm milk 100–250 ml', 'Пена до 150 мл, тёплое молоко 100–250 мл']],
        ['dims', '15.2 × 23.6 × 15 სმ'], ['weight', 'დაახლ. 1.25 კგ'],
        ['extra', ['არამწებავი საფარი, ავტომატური გამორთვა, 360° ბაზა', 'Non-stick coating, auto shut-off, 360° base', 'Антипригарное покрытие, автоотключение, база 360°']]
    ],
    3591: [
        ['type', ['Pour Over ყავის სახარში (ხელით)', 'Manual pour-over coffee maker', 'Ручная воронка pour-over']],
        ['jug', ['ბოროსილიკატური მინის დოქი, 700 მლ', 'Borosilicate glass carafe, 700 ml', 'Колба из боросиликатного стекла, 700 мл']],
        ['filter', '1x4'], ['extra', ['წვეთის შემაჩერებელი სარქველი, მეტალის სადგამი', 'Drip-stop valve, metal stand', 'Клапан капля-стоп, металлическая подставка']]
    ],
    // ---- Nivona ----
    3606: [
        ['type', ['კომპაქტური ყავის აპარატი (მარცვლიდან, Click Cup სისტემა)', 'Compact bean-to-cup machine (Click Cup)', 'Компактная кофемашина из зёрен (Click Cup)']],
        ['power', '1455 W'], ['pressure', '15 ბარი'], ['tank', '1.4 ლ'], ['beans', '250 გ'], ['grinder', G_HARD], ['milk', NO_MILK],
        ['dims', '21 × 32 × 21 სმ'], ['weight', '5 კგ']
    ],
    3607: [
        ['type', T_AUTO], ['power', '1455 W'], ['pressure', '15 ბარი'], ['tank', '2.2 ლ'], ['beans', '250 გ'], ['grinder', G_HARD],
        ['milk', ['ხელით SPUMATORE (ორთქლით)', 'Manual SPUMATORE (steam)', 'Ручной SPUMATORE (пар)']],
        ['display', ['TFT ფერადი ეკრანი', 'TFT colour display', 'Цветной TFT-дисплей']],
        ['dims', '24 × 34 × 46 სმ'], ['weight', '8.2 კგ']
    ],
    3608: [
        ['type', T_AUTO], ['power', '1455 W'], ['pressure', '15 ბარი'], ['tank', '2.2 ლ'], ['beans', '250 გ'], ['grinder', G_HARD],
        ['milk', ['ავტომატური, ერთი შეხებით (Cappuccino Connoisseur)', 'Automatic, one touch (Cappuccino Connoisseur)', 'Автоматическая, одним касанием (Cappuccino Connoisseur)']],
        ['app', ['NIVONA App (Bluetooth)', 'NIVONA App (Bluetooth)', 'NIVONA App (Bluetooth)']], ['spout', '14 სმ-მდე'],
        ['dims', '24 × 34 × 46 სმ'], ['weight', '8.7 კგ']
    ],
    3609: [
        ['type', T_AUTO], ['pressure', '15 ბარი'], ['tank', '1.8 ლ'], ['beans', '250 გ'],
        ['extra', ['RomaticaPlus სახარში ბლოკი, მარცვლის სენსორი', 'RomaticaPlus brewing unit, bean sensor', 'Заварочный блок RomaticaPlus, датчик зёрен']],
        ['dims', '24 × 34 × 48 სმ'], ['weight', '12 კგ']
    ],
    3610: [
        ['type', T_AUTO], ['power', '1465 W'], ['pressure', '15 ბარი'], ['tank', '2.2 ლ'], ['beans', '270 გ'], ['grinder', G_HARD],
        ['milk', ['ავტომატური, 2 კაპუჩინო ერთდროულად', 'Automatic, 2 cappuccinos at once', 'Автоматическая, 2 капучино сразу']],
        ['app', ['NIVONA App (Bluetooth)', 'NIVONA App (Bluetooth)', 'NIVONA App (Bluetooth)']],
        ['dims', '28 × 36 × 50 სმ'], ['weight', '14.6 კგ']
    ],
    3611: [
        ['type', T_AUTO], ['power', '1465 W'], ['pressure', '15 ბარი'], ['tank', '2.2 ლ'], ['beans', '270 გ'], ['grinder', G_HARD],
        ['display', ['5″ ფერადი სენსორული ეკრანი', '5″ colour touch display', 'Цветной сенсорный дисплей 5″']],
        ['app', ['NIVONA App (Bluetooth), Aroma Pre-Select', 'NIVONA App (Bluetooth), Aroma Pre-Select', 'NIVONA App (Bluetooth), Aroma Pre-Select']],
        ['extra', ['წყლის ავზის განათება 8 ფერში, CLARIS ფილტრი კომპლექტში', 'Water-tank lighting in 8 colours, CLARIS filter included', 'Подсветка резервуара (8 цветов), фильтр CLARIS в комплекте']],
        ['weight', ['14.8 კგ (შეფუთვით)', '14.8 kg (packed)', '14,8 кг (в упаковке)']]
    ],
    3612: [
        ['type', T_AUTO], ['power', '1465 W'], ['pressure', '15 ბარი'], ['tank', '2.2 ლ'], ['beans', '270 გ'], ['grinder', G_HARD],
        ['milk', ['ავტომატური, რძის კონტეინერი 1 ლ', 'Automatic, 1 L milk container', 'Автоматическая, контейнер для молока 1 л']],
        ['display', ['5″ ფერადი სენსორული ეკრანი', '5″ colour touch display', 'Цветной сенсорный дисплей 5″']],
        ['app', ['NIVONA App (Bluetooth), Aroma Pre-Select', 'NIVONA App (Bluetooth), Aroma Pre-Select', 'NIVONA App (Bluetooth), Aroma Pre-Select']],
        ['dims', '28 × 36 × 50 სმ'], ['weight', '14.6 კგ']
    ],
    // ---- Laurastar ----
    3617: [
        ['type', ['პორტატული ორთქლის გენერატორი უთოთი', 'Portable steam generator with iron', 'Портативный парогенератор с утюгом']],
        ['power', '2200 W'], ['steam', '3.5 ბარი (მუდმივი)'], ['tank', '1.1 ლ'], ['heatup', ['3 წუთი', '3 minutes', '3 минуты']],
        ['iron_weight', '1 კგ'], ['cable', '2 მ'], ['dims_hwl', '45 × 28 × 28 სმ'], ['weight', '5.3 კგ']
    ],
    3618: [
        ['type', ['ჰიგიენური ორთქლის სტიმერი (ვერტიკალური)', 'Hygienic garment steamer (vertical)', 'Гигиенический отпариватель (вертикальный)']],
        ['power', '2000 W'], ['steam', '3.5 ბარი (მუდმივი)'], ['steam_speed', '104 კმ/სთ'], ['tank', '1.1 ლ'],
        ['cable', '2.3 მ'], ['steam_cord', '1.95 მ'], ['dims_hwl', '45 × 28 × 28 სმ'], ['weight', '4.9 კგ']
    ],
    3619: LAURA_S,
    3620: LAURA_S.concat([['extra', ['ვერტიკალური ორთქლით დამუშავების საკიდი', 'Holder for vertical steaming', 'Держатель для вертикального отпаривания']]]),
    3621: LAURA_S.concat([['included', ['თბოგამძლე X-Tremecover გადასაფარებელი', 'Heat-resistant X-Tremecover', 'Термостойкий чехол X-Tremecover']]]),
    3622: [
        ['type', LS_IRON_SYS], ['power', '2200 W'], ['steam', '3.5 ბარი (მუდმივი)'], ['tank', '1.2 ლ'],
        ['fan', ['7.2 W, 4 სიჩქარე', '7.2 W, 4 speeds', '7,2 Вт, 4 скорости']],
        ['app', ['Bluetooth, მოძრაობის სენსორები', 'Bluetooth, motion sensors', 'Bluetooth, датчики движения']],
        ['board', '125 × 42 სმ'], ['board_height', '83–104 სმ'], ['dims_hwl', '132 × 42.4 × 21.8 სმ'],
        ['iron_weight', '1.1 კგ'], ['cable', '2 მ'], ['steam_cord', '2.1 მ'], ['weight', '19 კგ']
    ]
};
