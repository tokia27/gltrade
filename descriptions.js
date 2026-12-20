// GLTrade — პროდუქტის დეტალური აღწერები (პროდუქტის გვერდის „აღწერა“ ცხრილი)
// ------------------------------------------------------------------
// თითოეული პროდუქტის აღწერა იქმნება ავტომატურად:
//   1) მახასიათებლები — პროდუქტის სახელიდან (ბრენდი, მოცულობა, ზომა, მასალა, ფერი, რაოდენობა...)
//   2) დანიშნულება / გამოყენება / მოვლა / უსაფრთხოება — ქვეკატეგორიის მიხედვით (desc-types.js)
// ახალი პროდუქტი, რომელიც ადმინ-პანელიდან დაემატება, აღწერას თავისით მიიღებს.
// პროდუქტზე ცალკე ტექსტის მისაცემად products.js-ში შეგიძლიათ დაამატოთ ველი:
//   "details": { "usage": {"ka": "..."}, "care": {"ka": "..."}, ... }  — ეს ჩაანაცვლებს ავტომატურს.

const DESC_LABELS = {
    lead: ['აღწერა', 'Description', 'Описание'],
    brand: ['ბრენდი', 'Brand', 'Бренд'],
    model: ['მოდელი / კოდი', 'Model / code', 'Модель / код'],
    volume: ['მოცულობა', 'Volume', 'Объём'],
    weight: ['წონა', 'Weight', 'Вес'],
    size: ['ზომა', 'Size', 'Размер'],
    diameter: ['დიამეტრი', 'Diameter', 'Диаметр'],
    height: ['სიმაღლე', 'Height', 'Высота'],
    length: ['სიგრძე', 'Length', 'Длина'],
    format: ['ფორმატი', 'Format', 'Формат'],
    density: ['სიმკვრივე', 'Density', 'Плотность'],
    sheets: ['ფურცლების რაოდენობა', 'Number of sheets', 'Количество листов'],
    bulbs: ['ნათურების რაოდენობა', 'Number of bulbs', 'Количество лампочек'],
    pack: ['შეკვრაში', 'Pack contains', 'В упаковке'],
    material: ['მასალა', 'Material', 'Материал'],
    color: ['ფერი', 'Color', 'Цвет'],
    country: ['წარმოების ქვეყანა', 'Country of origin', 'Страна производства'],
    capacity: ['ტევადობა', 'Capacity', 'Ёмкость'],
    power: ['სიმძლავრე', 'Power', 'Мощность'],
    memory: ['მეხსიერება', 'Storage', 'Память'],
    screen: ['ეკრანი', 'Screen', 'Экран'],
    resolution: ['გარჩევადობა', 'Resolution', 'Разрешение'],
    wifi: ['Wi-Fi სტანდარტი', 'Wi-Fi standard', 'Стандарт Wi-Fi'],
    ports: ['პორტები / კავშირი', 'Ports / connectivity', 'Порты / подключение'],
    age: ['დაძველება', 'Aging', 'Выдержка'],
    wineType: ['ტიპი', 'Type', 'Тип'],
    purpose: ['დანიშნულება', 'Purpose', 'Назначение'],
    usage: ['გამოყენების წესი', 'How to use', 'Способ применения'],
    care: ['მოვლა და შენახვა', 'Care and storage', 'Уход и хранение'],
    safety: ['უსაფრთხოების ზომები', 'Safety', 'Меры безопасности'],
    note: ['შენიშვნა', 'Note', 'Примечание']
};

// ---- სიტყვების თარგმანი (მასალა, ფერი, ქვეყანა) ----
const DESC_WORDS = [
    // [რეგექსი ქართულ/ინგლისურ სახელში, ka, en, ru, ჯგუფი]
    [/უჟანგავი ფოლად|stainless/i, 'უჟანგავი ფოლადი', 'Stainless steel', 'Нержавеющая сталь', 'material'],
    [/ბროლის მინ|crystal/i, 'ბროლის მინა (კრისტალინი)', 'Crystal glass', 'Хрустальное стекло', 'material'],
    [/ფაიფურ|porcelain/i, 'ფაიფური', 'Porcelain', 'Фарфор', 'material'],
    [/კერამიკ|ceramic/i, 'კერამიკა', 'Ceramic', 'Керамика', 'material'],
    [/ალუმინ|alumin/i, 'ალუმინი', 'Aluminium', 'Алюминий', 'material'],
    [/(^|[\s,;(«"])მინ(ა|ის)(?![ა-ჰ])|(^|\W)glass(\W|$)/i, 'მინა', 'Glass', 'Стекло', 'material'],
    [/ფოლად|steel/i, 'ფოლადი', 'Steel', 'Сталь', 'material'],
    [/თუჯ|cast iron/i, 'თუჯი', 'Cast iron', 'Чугун', 'material'],
    [/სპილენძ|copper/i, 'სპილენძი', 'Copper', 'Медь', 'material'],
    [/ბამბუკ|bamboo/i, 'ბამბუკი', 'Bamboo', 'Бамбук', 'material'],
    [/(^|[\s,;(])ხე(?![ა-ჰ])|(^|[\s,;(])ხის |wood/i, 'ხე', 'Wood', 'Дерево', 'material'],
    [/სილიკონ|silicone/i, 'სილიკონი', 'Silicone', 'Силикон', 'material'],
    [/პლასტმას|პლასტიკ|plastic|პოლიპროპილ/i, 'პლასტმასი', 'Plastic', 'Пластик', 'material'],
    [/კრაფტ|kraft/i, 'კრაფტ-ქაღალდი', 'Kraft paper', 'Крафт-бумага', 'material'],
    [/მუყაო|cardboard/i, 'მუყაო', 'Cardboard', 'Картон', 'material'],
    [/მიკროფიბრ|microfib/i, 'მიკროფიბრა', 'Microfiber', 'Микрофибра', 'material'],
    [/ნატრილ|nitrile/i, 'ნიტრილი', 'Nitrile', 'Нитрил', 'material'],
    [/ლატექს|latex/i, 'ლატექსი', 'Latex', 'Латекс', 'material'],
    [/ტყავ|leather/i, 'ტყავი / ეკო-ტყავი', 'Leather / eco-leather', 'Кожа / экокожа', 'material'],
    [/მეტალ|ლითონ|metal/i, 'მეტალი', 'Metal', 'Металл', 'material'],
    [/ქსოვილ|fabric|textile/i, 'ქსოვილი', 'Fabric', 'Ткань', 'material'],
    [/გამჭვირვალე|გამჭ\.|transparent|transp/i, 'გამჭვირვალე', 'Transparent', 'Прозрачный', 'color'],
    [/თეთრ|(^|\W)white(\W|$)/i, 'თეთრი', 'White', 'Белый', 'color'],
    [/შავ(ი|ის|ს)|(^|\W)black(\W|$)/i, 'შავი', 'Black', 'Чёрный', 'color'],
    [/ლურჯ|(^|\W)blue(\W|$)/i, 'ლურჯი', 'Blue', 'Синий', 'color'],
    [/წითელ|(^|\W)red(\W|$)/i, 'წითელი', 'Red', 'Красный', 'color'],
    [/მწვანე|(^|\W)green(\W|$)/i, 'მწვანე', 'Green', 'Зелёный', 'color'],
    [/ყვითელ|(^|\W)yellow(\W|$)/i, 'ყვითელი', 'Yellow', 'Жёлтый', 'color'],
    [/ვერცხლისფერ|(^|\W)silver(\W|$)/i, 'ვერცხლისფერი', 'Silver', 'Серебристый', 'color'],
    [/ოქროსფერ|(^|\W)gold/i, 'ოქროსფერი', 'Gold', 'Золотистый', 'color'],
    [/ნაცრისფერ|ნაცრისფრ|(^|\W)gr[ae]y|graphite/i, 'ნაცრისფერი', 'Grey', 'Серый', 'color'],
    [/ვარდისფერ|(^|\W)pink(\W|$)/i, 'ვარდისფერი', 'Pink', 'Розовый', 'color'],
    [/იისფერ|(^|\W)(purple|violet)(\W|$)/i, 'იისფერი', 'Purple', 'Фиолетовый', 'color'],
    [/ნარინჯისფერ|(^|\W)orange(\W|$)/i, 'ნარინჯისფერი', 'Orange', 'Оранжевый', 'color'],
    [/ყავისფერ|(^|\W)brown(\W|$)/i, 'ყავისფერი', 'Brown', 'Коричневый', 'color'],
    [/(^|\W)beige|ბეჟ/i, 'ბეჟი', 'Beige', 'Бежевый', 'color'],
    [/სლოვაკეთ/i, 'სლოვაკეთი', 'Slovakia', 'Словакия', 'country'],
    [/ჩეხეთ/i, 'ჩეხეთი', 'Czech Republic', 'Чехия', 'country'],
    [/გერმანი/i, 'გერმანია', 'Germany', 'Германия', 'country'],
    [/იტალი/i, 'იტალია', 'Italy', 'Италия', 'country'],
    [/თურქეთ/i, 'თურქეთი', 'Turkey', 'Турция', 'country'],
    [/ჩინეთ/i, 'ჩინეთი', 'China', 'Китай', 'country'],
    [/შვეიცარი|swiss/i, 'შვეიცარია', 'Switzerland', 'Швейцария', 'country'],
    [/საქართველო/i, 'საქართველო', 'Georgia', 'Грузия', 'country']
];
// კატეგორიები, სადაც ფერის / მასალის ამოცნობა სახელიდან არ გამოდგება (მაგ. „შავი ჩაი“, „თეთრი ღვინო“)
const DESC_NO_COLOR = /^(tea|coffe|wine|sparkling_wine|chacha|brandy|chocolate|sugar|disposable_coffee|soap|dish|laundry|med_.*|ny_toys|ny_santa|ny_nutcracker|board)$/;
const DESC_NO_MATERIAL = /^(tea|coffe|wine|sparkling_wine|chacha|brandy|chocolate|sugar|disposable_coffee|cartridge|glass|soap|dish|laundry|kitchen|bathroom|universal|floor_cleaners|furniture|air|disinfect|stain_remover|sewer_cleaning_agents|renovation|dishwasher|coffee_care|steam_iron|coffee_machines|leptops|monitors|printers|ny_tree)$/;

const DESC_BRANDS = ['Double A', 'Ballet', 'PROJECTA', 'Deli', 'Grass', 'Zoma', 'Bagi', 'Fino', 'Melitta', 'Nivona', 'Laurastar', 'Lindt', 'Jacobs', 'Dugladze', 'TP-Link', 'Genius', 'Logitech', 'HP', 'Canon', 'Epson', 'Brother', 'Xerox', 'Pantum', 'Samsung', 'Lenovo', 'Acer', 'Dell', 'Asus', 'LG', 'Philips', 'Dahua', 'Hikvision', 'Kingston', 'Netac', 'Seagate', 'Western Digital', 'Trust', 'Powercom', 'Defender', 'Kingda', 'Gembird', 'Choetech', 'Redoh', 'Grandstream', 'Camelion', 'Princo', 'Sumdex', '2E', 'Tanex', 'Xiaomi', 'Imou', 'Ezviz', 'Tapo', 'Deco', 'VIGI', 'Omada', 'Gurieli', 'გურიელი', 'Selpak', 'Velly', 'Arena', 'Gloss', 'Azelit', 'Digger', 'Dory', 'Alpi', 'Torus', 'Faber-Castell', 'Pilot', 'Schneider', 'Stabilo', 'Uniball', 'Ideal', 'Kores', 'Pelikan'];
const DESC_BRAND_ALIAS = { 'გურიელი': 'Gurieli', 'Deco': 'TP-Link', 'VIGI': 'TP-Link', 'Omada': 'TP-Link', 'Tapo': 'TP-Link', 'Velly': 'Grass', 'Arena': 'Grass', 'Gloss': 'Grass', 'Azelit': 'Grass', 'Digger': 'Grass', 'Dory': 'Grass', 'Alpi': 'Grass', 'Torus': 'Grass' };

function descNum(s) { return String(s).replace(',', '.'); }
// ერთეულების და რამდენიმე სიტყვის თარგმანი (en / ru)
const DESC_UNITS = [
    [/კმ\/სთ/g, 'km/h', 'км/ч'], [/(\d)\s*ბარი/g, '$1 bar', '$1 бар'], [/დაახლ\. ?/g, 'approx. ', 'прибл. '], [/\(მუდმივი\)/g, '(constant)', '(постоянное)'],
    [/\((\d+) ფინჯნამდე\)/g, '(up to $1 cups)', '(до $1 чашек)'], [/(\d[^ ]*) -?მდე/g, 'up to $1', 'до $1'], [/-მდე/g, ' max', ' макс.'],
    [/გ\/მ²/g, 'g/m²', 'г/м²'], [/(\d)\s*მლ(?![ა-ჰ])/g, '$1 ml', '$1 мл'], [/(\d)\s*ლ(?![ა-ჰ])/g, '$1 L', '$1 л'],
    [/(\d)\s*სმ(?![ა-ჰ])/g, '$1 cm', '$1 см'], [/(\d)\s*მმ(?![ა-ჰ])/g, '$1 mm', '$1 мм'], [/(\d)\s*კგ(?![ა-ჰ])/g, '$1 kg', '$1 кг'],
    [/(\d)\s*გ(?![ა-ჰ])/g, '$1 g', '$1 г'], [/(\d)\s*მ(?![ა-ჰ])/g, '$1 m', '$1 м'], [/(\d+) პორტი/g, '$1 ports', '$1 портов'],
    [/\(სიმაღლე /g, '(height ', '(высота '],
    [/ნახევრად მშრალი/g, 'semi-dry', 'полусухое'], [/ნახევრად ტკბილი/g, 'semi-sweet', 'полусладкое'], [/ექსტრა ბრუტი/g, 'extra brut', 'экстра брют'],
    [/მშრალი/g, 'dry', 'сухое'], [/ტკბილი/g, 'sweet', 'сладкое'], [/ბრუტი/g, 'brut', 'брют'],
    [/თეთრი/g, 'white', 'белое'], [/წითელი/g, 'red', 'красное'], [/ვარდისფერი/g, 'rosé', 'розовое'], [/ქარვისფერი/g, 'amber', 'янтарное']
];
function descUnits(v) {
    if (currentLang === 'ka' || !/[ა-ჰ]/.test(v)) return v;
    const i = currentLang === 'ru' ? 2 : 1;
    for (const u of DESC_UNITS) v = v.replace(u[0], u[i]);
    return v;
}
function descTr(arr) { return Array.isArray(arr) ? (getLangText(arr[0], arr[1], arr[2]) || arr[0]) : getTranslatedText(arr); }

// ---- მახასიათებლების ამოღება სახელიდან ----
function productSpecs(prod) {
    const ka = (prod.title && (prod.title.ka || prod.title.ge)) || productName(prod) || '';
    const en = (prod.title && prod.title.en) || '';
    const all = ka + ' | ' + en;
    const sub = productSubcategory(prod);
    const cat = productCategory(prod);
    const specs = [];   // [labelKey, [ka,en,ru] | string]
    const add = (k, v) => { if (v && !specs.some(s => s[0] === k)) specs.push([k, v]); };

    // ბრენდი
    let brand = prod.brands && prod.brands.length === 1 ? getTranslatedText(prod.brands[0]) : '';
    if (!brand) {
        for (const b of DESC_BRANDS) {
            const re = new RegExp('(^|[^A-Za-zა-ჰ])' + b.replace(/[-]/g, '\\-') + '([^A-Za-zა-ჰ]|$)', 'i');
            if (re.test(all)) { brand = DESC_BRAND_ALIAS[b] || b; break; }
        }
    }
    if (brand) add('brand', /^deli$/i.test(brand) ? 'Deli' : brand);

    // ქაღალდი: ფორმატი, სიმკვრივე, ფურცლები
    const fmt = all.match(/(^|[^A-Za-z0-9])([AაА][0-6]\+?)(?![0-9])/);
    if (fmt && /paper|stationery|writing|office|computers/.test(cat + sub) || (fmt && /print|label|notebook|envelope|binding|color_paper|watercolor|file_folder|pl|binder|frame|laminating/.test(sub))) {
        if (fmt) add('format', fmt[2].replace(/^[აА]/, 'A'));
    }
    if (cat === 'paper') {
        const dens = ka.match(/(\d{2,3})\s*(გრ|g\/m|gsm)/i);
        if (dens) add('density', dens[1] + ' გ/მ²');
    }
    const sh = all.match(/(\d+)\s*(ფურცლ|ფურც|ფურ\b|ფ\.|sheets?|ლისტ)/i);
    if (sh) add('sheets', sh[1]);

    // მოცულობა
    const vol = all.match(/(\d+(?:[.,]\d+)?)\s*(მლ|ml|ლტ|ლ|ltr|lt|l)(?![a-zა-ჰ])/i);
    if (vol && !/^(ups|external_chargers|med_oxygen)$/.test(sub)) {
        let v = parseFloat(descNum(vol[1]));
        const unit = vol[2].toLowerCase();
        let liters = /მლ|ml/.test(unit) ? (v < 5 ? v : v / 1000) : v;   // „0.6 მლ“ ფაქტობრივად 0.6 ლიტრია
        if (/ny_|destroy|buckets|trash_beg/.test(sub) || cat === 'computers') { /* ურნის / ნაგვის ტომრის ლიტრაჟი */ }
        const txt = liters >= 1 ? `${+liters.toFixed(2)} ლ` : `${Math.round(liters * 1000)} მლ`;
        add(/destroy|trash_beg|buckets/.test(sub) ? 'capacity' : 'volume', txt);
    }
    // წონა
    const wt = all.match(/(?:^|[^A-Za-z0-9])(\d+(?:[.,]\d+)?)\s*(გრ|gr|g|კგ|kg)(?![a-zა-ჰ0-9]|-მდე)/i);
    if (wt && cat !== 'paper' && !/კგ-მდე|up to \d+\s*kg|до \d+\s*кг/i.test(all)) add(cat === 'disposables' ? 'capacity' : 'weight', `${descNum(wt[1])} ${/კგ|kg/i.test(wt[2]) ? 'კგ' : 'გ'}`);
    // ასაკი (ბრენდი / ჭაჭა)
    const ag = ka.match(/(\d+)\s*წლიანი/);
    if (ag) add('age', [`${ag[1]} წელი`, `${ag[1]} years`, `${ag[1]} лет`]);
    // ღვინის ტიპი
    if (/wine/.test(sub)) {
        const t = ka.match(/(თეთრი|წითელი|ვარდისფერი|ქარვისფერი)[^,]*?(მშრალი|ნახევრად მშრალი|ნახევრად ტკბილი|ტკბილი|ბრუტი|ექსტრა ბრუტი)/);
        if (t) add('wineType', t[0].replace(/\s+/g, ' ').trim());
    }

    // ზომები
    let m;
    if ((m = all.match(/D\s*=\s*(\d+(?:[.,]\d+)?)/i))) add('diameter', descNum(m[1]) + (/D=\d+(?:[.,]\d+)?\s*სმ|D=\d{1,2}[.,]\d/.test(all) || +descNum(m[1]) < 40 ? ' სმ' : ' მმ'));
    if ((m = all.match(/Ø\s*(\d+(?:[.,]\d+)?)/))) add('diameter', descNum(m[1]) + ' სმ');
    if ((m = all.match(/H\s*=\s*(\d+(?:[.,]\d+)?)\s*(სმ|მმ|cm|mm)?/i))) add('height', descNum(m[1]) + ' ' + (m[2] ? (/სმ|cm/i.test(m[2]) ? 'სმ' : 'მმ') : (+descNum(m[1]) > 60 ? 'მმ' : 'სმ')));
    if ((m = all.match(/L\s*=\s*(\d+(?:[.,]\d+)?)(?:\/\d+(?:[.,]\d+)?)?\s*(სმ|მმ|cm|mm)?/i))) add('length', descNum(m[1]) + ' ' + (m[2] && /მმ|mm/i.test(m[2]) ? 'მმ' : 'სმ'));
    const dimRe = /(\d+(?:[.,]\d+)?)\s*[x×*хХ]\s*(\d+(?:[.,]\d+)?)(?:\s*[x×*хХ]\s*(\d+(?:[.,]\d+)?))?\s*(სმ|მმ|მ(?![ა-ჰ])|cm|mm|sm)?(\s*LCD)?/gi;
    let dim = null, dm;
    while ((dm = dimRe.exec(all))) {
        const a = +descNum(dm[1]), b = +descNum(dm[2]);
        if (dm[5] || (a >= 320 && b >= 240) || a > 5000 || b > 5000) continue;   // ეკრანის გარჩევადობა / კოდი
        if (sub === 'label' && !dm[4] && a <= 40 && b <= 40 && Number.isInteger(a) && Number.isInteger(b)) continue; // 1*14 — ნაჭრების განლაგება
        dim = dm; break;
    }
    if (dim) {
        let unit = dim[4] ? (/მმ|mm/i.test(dim[4]) ? 'მმ' : /^მ$/.test(dim[4]) ? 'მ' : 'სმ') : (cat === 'horeca' && sub !== 'h_gn' ? 'სმ' : '');
        if (!unit && sub === 'label') unit = 'მმ';
        if (cat === 'horeca' && /\/\s*(304|201|430)/.test(all) && !dim[4]) unit = 'სმ';
        const parts = [dim[1], dim[2], dim[3]].filter(Boolean).map(descNum).join(' × ');
        if (!(cat === 'horeca' && /\/\s*(304|201)/.test(all) && (sub === 'h_bowls' || sub === 'h_gn' || sub === 'h_platters'))) add('size', parts + (unit ? ' ' + unit : ''));
        else add('size', [`${descNum(dim[1])} სმ (სიმაღლე ${descNum(dim[2])} სმ)`, `${descNum(dim[1])} cm (height ${descNum(dim[2])} cm)`, `${descNum(dim[1])} см (высота ${descNum(dim[2])} см)`]);
    } else if (!specs.some(s => s[0] === 'height' || s[0] === 'diameter' || s[0] === 'length') && (m = ka.match(/(\d+(?:[.,]\d+)?)\s*-?\s*(სმ|მმ)(?![ა-ჰ])/))) {
        add(/(თეფშ|ჯამ|თასი|ტაფა|ქვაბ|ლანგარ|ფორმა)/.test(ka) ? 'diameter' : /^(ny_tree|ny_santa|ny_nutcracker)$/.test(sub) ? 'height' : 'size', descNum(m[1]) + ' ' + m[2]);
    } else if ((m = ka.match(/\((\d{2,3})სმ\)/))) add('height', m[1] + ' სმ');
    // ფოლადის მარკა (/304, /201)
    if ((m = all.match(/\/\s*(304|201|430|316)\b/))) add('material', [`უჟანგავი ფოლადი AISI ${m[1]}`, `Stainless steel AISI ${m[1]}`, `Нержавеющая сталь AISI ${m[1]}`]);

    // შეკვრა / რაოდენობა
    if ((m = all.match(/(?:შეკვრა:?|შეკვრაში|in pack|pack of)\s*(\d+)\s*(ც|ცალი|pcs)?/i))) add('pack', [`${m[1]} ცალი`, `${m[1]} pcs`, `${m[1]} шт.`]);
    else if ((m = all.match(/(\d+)\s*(?:\+\s*(\d+)\s*)?(ცალი|ცალიანი|ც\.?|pcs|pc|шт)(?![ა-ჰa-z0-9])/i)) && +m[1] > 1 && !specs.some(s => s[0] === 'sheets' && s[1] === m[1])) add('pack', [`${m[1]}${m[2] ? '+' + m[2] : ''} ცალი`, `${m[1]}${m[2] ? '+' + m[2] : ''} pcs`, `${m[1]}${m[2] ? '+' + m[2] : ''} шт.`]);
    else if ((m = all.match(/(\d+)\s*-?\s*(pack|set)\b/i)) && +m[1] > 1) add('pack', [`${m[1]} ცალი`, `${m[1]} pcs`, `${m[1]} шт.`]);
    else if ((m = all.match(/(\d+)\s*ფენ|(\d)-?ply|(\d+)\s*ფ\.\s*\d/i))) add('pack', [`${m[1] || m[2] || m[3]} ფენა`, `${m[1] || m[2] || m[3]}-ply`, `${m[1] || m[2] || m[3]} слоя`]);
    if ((m = all.match(/(\d+)\s*ფენ/)) && !specs.some(s => s[0] === 'pack' && /ფენა/.test(s[1][0]))) add('note', [`${m[1]} ფენა`, `${m[1]}-ply`, `${m[1]} слоя`]);

    // ტექნიკა
    if ((m = ka.match(/(\d+)\s*ნათურ/))) add('bulbs', m[1]);
    if ((m = all.match(/(\d{3,6})\s*mAh/i))) add('capacity', m[1] + ' mAh');
    if ((m = all.match(/(\d{3,5})\s*VA\s*\/\s*(\d{2,5})\s*W/i))) add('power', `${m[1]} VA / ${m[2]} W`);
    else if ((m = all.match(/(\d{2,4}(?:[.,]\d)?)\s*W(?![a-z])/))) add('power', descNum(m[1]) + ' W');
    if ((m = all.match(/(\d+(?:[.,]\d+)?)\s*["”″]|(\d{2}(?:[.,]\d)?)-?\s*inch/i))) add('screen', descNum(m[1] || m[2]) + '″');
    if ((m = all.match(/(\d{3,4})\s*[x×]\s*(\d{3,4})(?!\s*(სმ|მმ|mm|cm))/i)) && +m[1] >= 320) add('resolution', `${m[1]}×${m[2]}`);
    else if ((m = all.match(/\b(FHD|Full HD|QHD|2K|4K|UHD|HD\+?)\b/))) add('resolution', m[1]);
    else if ((m = all.match(/(\d{1,2})\s*MP\b/i))) add('resolution', m[1] + ' MP');
    if ((m = all.match(/(\d+)\s*(GB|TB|გბ|ტბ)(?![a-z])/i)) && !/RAM/i.test(all.slice(m.index + m[0].length, m.index + m[0].length + 5))) {
        const mems = all.match(/\d+\s*(?:GB|TB)/gi);
        add('memory', mems && mems.length > 1 && sub === 'leptops' ? mems.slice(0, 2).join(' RAM / ') + ' SSD' : m[1] + ' ' + m[2].toUpperCase().replace('გბ', 'GB').replace('ტბ', 'TB'));
    }
    if ((m = all.match(/\b(AX|BE|AC|N)(\d{3,5})\b/))) add('wifi', `${m[1]}${m[2]}` + ({ AX: ' (Wi-Fi 6)', BE: ' (Wi-Fi 7)', AC: ' (Wi-Fi 5)', N: ' (Wi-Fi 4)' }[m[1]] || ''));
    else if ((m = all.match(/Wi-?Fi\s*(6E|6|7|5)/i))) add('wifi', 'Wi-Fi ' + m[1]);
    const ports = [];
    if ((m = all.match(/(\d+)-?\s*Port/i))) ports.push(`${m[1]} პორტი`);
    if (/PoE\+?/i.test(all)) ports.push(all.match(/PoE\+?/i)[0]);
    if (/Gigabit/i.test(all)) ports.push('Gigabit');
    if (/USB-?C|Type-?C/i.test(all)) ports.push('USB-C');
    if (/USB\s*3\.\d/i.test(all)) ports.push(all.match(/USB\s*3\.\d/i)[0].replace(/\s/, ' '));
    else if (/USB\s*2\.0/i.test(all)) ports.push('USB 2.0');
    if (/HDMI/i.test(all)) ports.push('HDMI');
    if (/Bluetooth/i.test(all)) ports.push('Bluetooth');
    if (/2\.4\s*GHz/i.test(all)) ports.push('2.4 GHz');
    if (ports.length && /computers|network|smart_home|electrical/.test(cat)) add('ports', [...new Set(ports)].join(', '));
    // კარტრიჯის ფერი
    if (sub === 'cartridge' && (m = all.match(/\((Photo Black|Black|Cyan|Magenta|Yellow|Tri-?colou?r|Colou?r|Grey|Gray)\)/i))) {
        const k = m[1].toLowerCase().replace(/\s|-/g, '');
        const CC = { photoblack: ['ფოტო შავი', 'Photo Black', 'Фото чёрный'], black: ['შავი', 'Black', 'Чёрный'], cyan: ['ცისფერი (Cyan)', 'Cyan', 'Голубой (Cyan)'], magenta: ['მეწამული (Magenta)', 'Magenta', 'Пурпурный (Magenta)'], yellow: ['ყვითელი', 'Yellow', 'Жёлтый'], tricolor: ['სამფეროვანი', 'Tri-colour', 'Трёхцветный'], tricolour: ['სამფეროვანი', 'Tri-colour', 'Трёхцветный'], color: ['ფერადი', 'Colour', 'Цветной'], colour: ['ფერადი', 'Colour', 'Цветной'], grey: ['ნაცრისფერი', 'Grey', 'Серый'], gray: ['ნაცრისფერი', 'Grey', 'Серый'] };
        add('color', CC[k] || m[1]);
    }

    // მასალა / ფერი / ქვეყანა
    const descKa = prod.description && typeof prod.description === 'object' ? (prod.description.ka || '') : (typeof prod.description === 'string' ? prod.description : '');
    const kaClean = (ka + ' ' + (/^(ny_|med_)/.test(sub) ? descKa.slice(0, 200) : '')).replace(/ნაძვის ხ[ა-ჰ]*/g, '');
    for (const src of [kaClean, en]) {
        if (!src) continue;
        for (const [re, wka, wen, wru, grp] of DESC_WORDS) {
            if (grp === 'color' && (DESC_NO_COLOR.test(sub) || specs.some(s => s[0] === 'color'))) continue;
            if (grp === 'material' && (DESC_NO_MATERIAL.test(sub) || specs.some(s => s[0] === 'material'))) continue;
            if (grp === 'country' && (src === en || specs.some(s => s[0] === 'country'))) continue;
            if (src === en && /whiteboard/i.test(en) && grp === 'color') continue;
            if (re.test(src)) add(grp, [wka, wen, wru]);
        }
    }
    if (prod.colors && prod.colors.length === 1 && !specs.some(s => s[0] === 'color')) add('color', prod.colors.map(c => getTranslatedText(c)).join(', '));
    return specs;
}

function productDescType(prod) {
    const types = typeof DESC_TYPES !== 'undefined' ? DESC_TYPES : {};
    const sub = productSubcategory(prod);
    return types[sub] || types['cat:' + productCategory(prod)] || null;
}

// ზუსტი ტექნიკური მონაცემები (specs.js) — [[label, value]] მიმდინარე ენაზე
function productTechSpecs(prod) {
    const list = (typeof PRODUCT_SPECS !== 'undefined' && PRODUCT_SPECS[prod.id]) || prod.specs || null;
    if (!Array.isArray(list)) return [];
    return list.map(([k, v]) => [descTr((typeof SPEC_LABELS !== 'undefined' && SPEC_LABELS[k]) || DESC_LABELS[k] || [k, k, k]), Array.isArray(v) ? descTr(v) : descUnits(String(v))]);
}
// მთავარი მახასიათებლები ფასის ქვემოთ (extra.ge-ს „მოკლე აღწერის“ მსგავსად)
function productKeySpecsHTML(prod) {
    const tech = productTechSpecs(prod);
    if (!tech.length) return '';
    const typeLabel = descTr(SPEC_LABELS.type);
    const top = tech.filter(r => r[0] !== typeLabel).slice(0, 5);
    return `<ul class="pd-keyspecs">${top.map(r => `<li><span>${escapeHtml(r[0])}:</span> ${escapeHtml(r[1])}</li>`).join('')}</ul>`;
}

// აბრუნებს { lead, rows: [[label, value]] } მიმდინარე ენაზე
function productDetails(prod) {
    const type = productDescType(prod) || {};
    const own = prod.details || {};
    const pick = (k) => own[k] ? getTranslatedText(own[k]) : (type[k] ? descTr(type[k]) : '');
    let lead = '';
    if (prod.description && typeof prod.description === 'object' && !Array.isArray(prod.description)) lead = getTranslatedText(prod.description);
    else if (typeof prod.description === 'string') lead = prod.description;
    lead = String(lead || '').trim();
    const name = productName(prod);
    const typeLead = pick('lead');
    // „ბრენდი: X. კოდი: Y. <სახელი>“ ტიპის ტექნიკური ჩანაწერი, ძალიან მოკლე ან სახელის გამმეორებელი ტექსტი — ტიპის აღწერით იცვლება
    const isMeta = /^(ბრენდი|კოდი|მწარმოებელი|ტიპი|Brand|Code|Manufacturer|Type|Бренд|Код|Производитель|Тип)\s*:/i.test(lead);
    if (!lead || isMeta || lead.length < 60 || name.indexOf(lead) === 0 || (currentLang !== 'ka' && /[ა-ჰ]/.test(lead))) lead = typeLead || (isMeta ? '' : lead);
    else if (typeLead && lead.length < 120 && !/\n/.test(lead)) lead = lead.replace(/[.\s]*$/, '.') + ' ' + typeLead;
    const rows = [];
    const tech = productTechSpecs(prod);
    for (const [k, v] of productSpecs(prod)) {
        if (tech.length && !/^(brand|color|model)$/.test(k)) continue;   // ზუსტი მონაცემები უკვე გვაქვს
        rows.push([descTr(DESC_LABELS[k]), Array.isArray(v) ? descTr(v) : descUnits(String(v))]);
    }
    for (const r of tech) if (!rows.some(x => x[0] === r[0])) rows.push(r);
    for (const k of ['purpose', 'usage', 'care', 'safety', 'note']) {
        const v = pick(k);
        if (v && !(k === 'note' && rows.some(r => r[0] === descTr(DESC_LABELS.note)))) rows.push([descTr(DESC_LABELS[k]), v]);
    }
    return { lead, rows, techCount: rows.length - ['purpose', 'usage', 'care', 'safety', 'note'].filter(k => pick(k)).length };
}

// მოკლე აღწერა (პროდუქტის ზედა ნაწილისთვის) — პირველი აბზაცი
function productShortDesc(prod) {
    const lead = productDetails(prod).lead || '';
    return lead.split(/\n\s*\n/)[0].trim();
}

function productDetailsSectionHTML(prod) {
    const d = productDetails(prod);
    // პირველი აბზაცი უკვე ჩანს ფასის ქვემოთ — აქ ვაჩვენებთ დანარჩენს
    const rest = (d.lead || '').split(/\n\s*\n/).slice(1).join('\n\n').trim();
    if (!rest && !d.rows.length) return '';
    const hasTech = productTechSpecs(prod).length > 0;
    const techRows = hasTech ? d.rows.slice(0, d.techCount) : [];
    const infoRows = hasTech ? d.rows.slice(d.techCount) : d.rows;
    const table = (rows) => `<dl class="pd-table">${rows.map(r => `<div class="pd-row"><dt>${escapeHtml(r[0])}</dt><dd>${escapeHtml(r[1])}</dd></div>`).join('')}</dl>`;
    return `
        <section class="block pd-desc" aria-labelledby="pd-desc-h">
            ${hasTech ? `<div class="pd-desc-card pd-tech">
                <h2>${escapeHtml(getLangText('ტექნიკური მახასიათებლები', 'Technical specifications', 'Технические характеристики'))}</h2>
                ${table(techRows)}
                <p class="pd-note">${escapeHtml(getLangText('მონაცემები მწარმოებლის ინფორმაციით; შესაძლოა მცირედ განსხვავდებოდეს.', 'Data according to the manufacturer; may differ slightly.', 'Данные производителя; возможны небольшие отличия.'))}</p>
            </div>` : ''}
            <div class="pd-desc-card">
                <h2 id="pd-desc-h">${escapeHtml(descTr(DESC_LABELS.lead))}</h2>
                ${rest ? `<p class="pd-lead">${escapeHtml(rest)}</p>` : ''}
                ${infoRows.length ? table(infoRows) : ''}
            </div>
        </section>`;
}
