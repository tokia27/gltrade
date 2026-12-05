// GLTrade — კატეგორიები და ქვეკატეგორიები.
// ქვეკატეგორია: ['id', 'სახელი']. id-ს პროდუქტის "subcategory" ველი ეთანხმება.
// ჯგუფი: ქვეკატეგორიის მესამე ელემენტი მშობელი ჯგუფის id-ია, მაგ. ['coffee_grinders', 'ყავის საფქვავები', 'coffee_all'] —
// მენიუში ჯგუფზე დაჭერით ჩამოიშლება მისი ქვეკატეგორიები, ჯგუფის გვერდი კი ყველა მათგანის პროდუქციას აჩვენებს.
// პროდუქტი რამდენიმე ადგილას რომ გამოჩნდეს: "alsoIn":[{"cat":"new_year","sub":"chocolate"}]
const CATEGORIES = [
    { id: 'all', icon: 'grid', name: { ka: 'ყველა პროდუქტი', en: 'All products', ru: 'Все товары' }, subs: [] },
    // სეზონური კატეგორია — ფასდაკლება და საახალწლო ვიზუალი იმართება app.js-ში (SEASONAL_PROMO)
    { id: 'new_year', icon: 'tree', name: { ka: 'ახალი წელი', en: 'New Year', ru: 'Новый год' }, subs: [
        ['ny_baskets', 'საახალწლო კალათები'], ['ny_tree', 'ნაძვის ხეები'], ['ny_toys', 'ნაძვის ხის სათამაშოები'], ['ny_santa', 'თოვლის ბაბუები'],
        ['ny_nutcracker', 'მაკნატუნები'], ['ny_lights', 'განათება'], ['ny_lamp', 'საახალწლო სანათები'],
        ['ny_fireplace', 'ბუხრები'], ['chocolate', 'შოკოლადი Lindt Lindor'], ['ny_other', 'სხვადასხვა საახალწლო პროდუქცია']
    ] },
    { id: 'paper', icon: 'file', name: { ka: 'ქაღალდის პროდუქცია', en: 'Paper products', ru: 'Бумажная продукция' }, subs: [
        ['binding_cover', 'ასაკინძი ყდა'], ['color paper', 'ფერადი ქაღალდი'], ['print_paper', 'საბეჭდი ქაღალდი'],
        ['watercolor', 'აკვარელის ქაღალდი'], ['termo_paper', 'თერმო ქაღალდი'], ['label', 'ლეიბლი'],
        ['etiket', 'სასწორის ეტიკეტი'], ['sticky_notes', 'ჩასანიშნი ქაღალდი'], ['notebook', 'ბლოკნოტი'], ['envelope', 'კონვერტი']
    ] },
    { id: 'stationery', icon: 'clip', name: { ka: 'საკანცელარიო ნივთები', en: 'Stationery', ru: 'Канцелярские товары' }, subs: [
        ['scotch', 'წებოვანი ლენტი'], ['rubber', 'ჭიკარტი და რეზინი'], ['pl', 'პლანშეტი'], ['binder', 'ბაინდერი'],
        ['divider', 'დივაიდერი'], ['ruler', 'სახაზავი'], ['sharpener', 'სათლელი'], ['eraser', 'საშლელი და კორექტორი'],
        ['stapler', 'სტეპლერი'], ['file_folder', 'ფაილი'], ['binder_folder', 'სწრაფჩამკერი'],
        ['utility_knife', 'საკანცელარიო დანა და მაკრატელი'], ['clips', 'კლიპსი და სკრეპი'], ['glue', 'წებო'],
        ['calculator', 'კალკულატორი'], ['sa', 'სახვრეტელა'], ['Sublimation cup', 'სუბლიმაციური ჭიქა'], ['Frame', 'ჩარჩო'],
        ['Gun and silicone', 'თოფი და სილიკონი'], ['data', 'თარიღატორი'], ['price', 'ფასის აპარატი'], ['map', 'რუკა და გლობუსი'],
        ['Springs', 'ასაკინძი ზამბარები'], ['Money gum', 'ფულის რეზინა'], ['Adhesive tape', 'წებოვანი ლენტი (ფართო)']
    ] },
    { id: 'writing', icon: 'pen', name: { ka: 'საწერი და სახატავი ნივთები', en: 'Writing & drawing', ru: 'Письменные принадлежности' }, subs: [
        ['pen', 'კალამი'], ['pencil', 'ფანქარი'], ['markers', 'მარკერი'], ['chalk', 'ცარცი'], ['board', 'დაფა და დაფის აქსესუარები']
    ] },
    { id: 'office', icon: 'briefcase', name: { ka: 'საოფისე ნივთები', en: 'Office supplies', ru: 'Офисные принадлежности' }, subs: [
        ['organizer', 'ორგანაიზერი'], ['business_card_holder', 'სავიზიტე'], ['desk_lamp', 'სამაგიდე სანათი'],
        ['badge', 'ბეიჯი / ბეიჯის თოკი'], ['key_box', 'გასაღების ყუთი / ბრელოკი'], ['cleaning_set', 'საოფისე ურნა'],
        ['finger', 'თითის დასასველებელი'], ['bell', 'ზარი'], ['clock', 'საათი'], ['Guillotine', 'გილიოტინა'],
        ['ring', 'ბეჭდის ბალიშები და მელანი'], ['chear', 'საოფისე სკამი'], ['signboard', 'სამაგიდე ფირნიში']
    ] },
    { id: 'Household Goods', icon: 'sparkles', name: { ka: 'სამეურნეო საქონელი', en: 'Cleaning & hygiene', ru: 'Хозяйственные товары' }, subs: [
        ['floor_cleaners', 'იატაკის საწმენდი საშუალებები'], ['dish', 'ჭურჭლის სარეცხი საშუალებები'],
        ['dishwasher', 'ჭურჭლის სარეცხი მანქანის საშუალებები'], ['kitchen', 'სამზარეულოს და გაზქურის საწმენდი'],
        ['bathroom', 'აბაზანის, უნიტაზის და ნადების საწმენდი'], ['glass', 'მინის და სარკის საწმენდი'],
        ['universal', 'უნივერსალური საწმენდი საშუალებები'], ['disinfect', 'სადეზინფექციო საშუალებები'],
        ['furniture', 'ავეჯის, ხალიჩის და ტყავის საწმენდი'], ['renovation', 'რემონტის შემდგომი საწმენდი'],
        ['laundry', 'სარეცხი საშუალებები და კონდიციონერები'], ['Sewer cleaning agents', 'საკანალიზაციო მილების საწმენდი'],
        ['Stain remover', 'ლაქების ამომყვანი'], ['air', 'ჰაერის არომატიზატორები'],
        ['soap', 'მყარი და თხევადი საპონი'], ['floor_care', 'იატაკის მოსავლელი აქსესუარები'],
        ['buckets', 'სათლები'],
        ['spong', 'ღრუბელი'], ['Cleaning', 'საწმენდი ტილოები და მიკროფიბრა'], ['Toilet paper', 'საპირფარეშოს ქაღალდი'], ['Paper napkins', 'ქაღალდის ხელსახოცები'],
        ['Paper dispensers', 'ქაღალდის დისპენსერები'], ['Toilet Paper dispensers', 'საპირფარეშოს ქაღალდის დისპენსერები'],
        ['Soap dispensers', 'საპნის დისპენსერები'],
        ['ladders', 'კიბეები'], ['Security', 'უსაფრთხოების ნიშნები და დაფები'], ['trash beg', 'ნაგვის პარკები']
    ] },
    { id: 'Computers', icon: 'laptop', name: { ka: 'კომპიუტერული და საოფისე ტექნიკა', en: 'Computers & office equipment', ru: 'Компьютерная и офисная техника' }, subs: [
        ['mouse', 'მაუსი'], ['keyboard', 'კლავიატურა'], ['mouse and keyboard', 'მაუსი და კლავიატურა'], ['mouse pad', 'მაუსის პადი'],
        ['disc', 'CD და DVD დისკები'], ['remote', 'პრეზენტაციის პულტი'], ['Leptops', 'ლეპტოპები'], ['Begs', 'ჩანთები'],
        ['Monitors', 'მონიტორები'], ['Projectors', 'პროექტორები'], ['Printers', 'პრინტერები'], ['Flesh cards', 'ფლეშ ბარათები'], ['hdd', 'მყარი დისკები (HDD)'],
        ['Cabels', 'კაბელები'], ['Binding machine', 'ამკინძავი მანქანა'], ['Laminating machine', 'ლამინირების აპარატი'],
        ['destroy', 'ქაღალდის გამანადგურებელი'], ['Money inventory', 'ფულის ინვენტარი'], ['Cartridge', 'კარტრიჯი']
    ] },
    { id: 'Network equipment', icon: 'wifi', name: { ka: 'ქსელური ტექნიკა', en: 'Network equipment', ru: 'Сетевое оборудование' }, subs: [
        ['net_routers', 'Wi-Fi როუტერები'], ['net_mesh', 'Mesh Wi-Fi სისტემები'], ['net_extenders', 'Wi-Fi სიგნალის გამაძლიერებლები'],
        ['net_access_points', 'წვდომის წერტილები (Access Point)'], ['net_adapters', 'Wi-Fi ადაპტერები'], ['net_switches', 'სვიჩები'],
        ['net_ip_phones', 'IP ტელეფონები']
    ] },
    { id: 'smart_home', icon: 'home', name: { ka: 'ჭკვიანი სახლი', en: 'Smart home', ru: 'Умный дом' }, subs: [
        ['smart_cameras', 'Wi-Fi კამერები'], ['cctv_cameras', 'სათვალთვალო IP კამერები (VIGI)'], ['cctv_nvr', 'ვიდეოჩამწერები (NVR)'],
        ['smart_doorbells', 'ჭკვიანი კარის ზარები'], ['smart_plugs', 'ჭკვიანი როზეტები'], ['smart_lights', 'ჭკვიანი განათება'],
        ['smart_sensors', 'სენსორები, ჰაბები და ჭკვიანი ჩამრთველები'],
        ['robot_vacuums', 'რობოტი მტვერსასრუტები'], ['robot_vacuum_acc', 'რობოტი მტვერსასრუტის აქსესუარები']
    ] },
    { id: 'Electrical energy', icon: 'zap', name: { ka: 'ელ. ენერგია', en: 'Power & batteries', ru: 'Электропитание' }, subs: [
        ['External chargers', 'გარე დამტენები'], ['Power strip', 'დენის დამაგრძელებლები'], ['Ups', 'UPS უწყვეტი ენერგია']
    ] },
    { id: 'Hotel', icon: 'bell', name: { ka: 'სასტუმროს ინვენტარი', en: 'Hotel supplies', ru: 'Гостиничный инвентарь' }, subs: [
        ['amenities', 'ერთჯერადი სასტუმროს აქსესუარები'], ['steam_iron', 'ორთქლის უთო']
    ] },
    { id: 'horeca', icon: 'cup', name: { ka: 'ჰორეკა ჭურჭელი', en: 'HoReCa tableware', ru: 'Посуда HoReCa' }, subs: [
        ['h_tableware', 'სერვირება'],
        ['h_plates', 'თეფშები', 'h_tableware'],
        ['h_bowls', 'ჯამები და თასები', 'h_tableware'],
        ['h_platters', 'ლანგრები და სერვირების ჭურჭელი', 'h_tableware'],
        ['h_cups', 'ფინჯნები, კათხები და ლამბაქები', 'h_tableware'],
        ['h_cutlery', 'დანა-ჩანგალი', 'h_tableware'],
        ['h_jugs', 'ჩაიდნები, გრაფინები და ქილები', 'h_tableware'],
        ['h_condiments', 'სამარილეები, საფქვავები და სოუსის ბოთლები', 'h_tableware'],
        ['h_glass', 'მინის ჭურჭელი'],
        ['h_wine', 'ღვინის და შამპანურის ბოკალები', 'h_glass'],
        ['h_cocktail_glass', 'კოქტეილის ჭიქები', 'h_glass'],
        ['h_tumblers', 'ჭიქები (ჰაიბოლი, ოლდ ფეშენი, შოთი, ლუდი)', 'h_glass'],
        ['h_bar', 'ბარის ინვენტარი'],
        ['h_bar_tools', 'შეიკერები, ჯიგერები და სტრეინერები', 'h_bar'],
        ['h_ice', 'ყინულის და შამპანურის სათლები', 'h_bar'],
        ['h_barista', 'ბარისტას ინვენტარი', 'h_bar'],
        ['h_picks', 'ჩხირები, საწრუპები და ერთჯერადი', 'h_bar'],
        ['h_kitchen', 'სამზარეულო'],
        ['h_cookware', 'ქვაბები და ტაფები', 'h_kitchen'],
        ['h_gn', 'GN კონტეინერები და ფოლადის ჭურჭელი', 'h_kitchen'],
        ['h_knives', 'სამზარეულოს დანები', 'h_kitchen'],
        ['h_tools', 'სამზარეულოს ხელსაწყოები', 'h_kitchen'],
        ['h_pastry', 'საკონდიტრო და საცხობი ინვენტარი', 'h_kitchen'],
        ['h_buffet', 'ბუფეტი და სერვირების აქსესუარები', 'h_kitchen']
    ] },
    { id: 'disposables', icon: 'cup', name: { ka: 'ერთჯერადი პროდუქცია', en: 'Disposable products', ru: 'Одноразовая продукция' }, subs: [
        ['disposable_tableware', 'ერთჯერადი ჭურჭელი'], ['disposable_cups', 'ერთჯერადი ჭიქები და აქსესუარები'], ['packaging', 'შესაფუთი მასალები'], ['disposable_containers', 'ერთჯერადი კონტეინერები']
    ] },
    { id: 'Office Food', icon: 'coffee', name: { ka: 'საოფისე კვება', en: 'Office food & drinks', ru: 'Офисное питание' }, subs: [
        ['chocolate', 'შოკოლადი Lindt Lindor'], ['tea', 'ჩაი'], ['coffe', 'ყავა'], ['disposable coffee', 'ერთჯერადი ყავა'], ['coffee_all', 'ყავის აპარატები'],
            ['coffee_machines', 'ესპრესოს და ავტომატური აპარატები', 'coffee_all'], ['coffee_filter_machines', 'ფილტრის ყავის აპარატები', 'coffee_all'],
            ['coffee_grinders', 'ყავის საფქვავები', 'coffee_all'], ['milk_frothers', 'რძის ამომყვანები', 'coffee_all'],
            ['coffee_brewers', 'ყავის სახარშები და ფრენჩ პრესები', 'coffee_all'], ['coffee_cups', 'ყავის ჭიქები და თერმოსები', 'coffee_all'],
            ['coffee_filters', 'ყავის ფილტრები', 'coffee_all'], ['coffee_care', 'ყავის აპარატის მოვლის საშუალებები', 'coffee_all'],
        ['sugar', 'შაქარი და დამატკბობელი'], ['drink', 'წყალი და სასმელები'], ['Snakes', 'სნექები']
    ] },
    // 18+ — კატეგორიის მთავარ გვერდზე ყოველ შესვლაზე ჩნდება კითხვა „ხართ თუ არა სრულწლოვანი?“ (app.js: AGE_GATE)
    { id: 'alcohol', icon: 'wine', name: { ka: 'ალკოჰოლური სასმელი', en: 'Alcoholic beverages', ru: 'Алкогольные напитки' }, subs: [
        ['wine', 'ღვინო'], ['sparkling_wine', 'ცქრიალა ღვინო'], ['chacha', 'ჭაჭა'], ['brandy', 'ბრენდი']
    ] },
    { id: 'fire safety', icon: 'flame', name: { ka: 'სახანძრო უსაფრთხოება', en: 'Fire safety', ru: 'Пожарная безопасность' }, subs: [
        ['medicine', 'პირველადი სამედიცინო დახმარება'], ['emergency', 'საევაკუაციო და უსაფრთხოების ნიშნები'], ['fire', 'ხანძარსაწინააღმდეგო საშუალებები']
    ] },
    { id: 'Medical inventory', icon: 'med', name: { ka: 'სამედიცინო ინვენტარი', en: 'Medical supplies', ru: 'Медицинский инвентарь' }, subs: [
        ['med_oxygen', 'ჟანგბადის აპარატები და აქსესუარები'], ['med_wheelchair', 'შშმ პირის ეტლები და სკუტერები'], ['med_walker', 'ვოლქერები და გადასაადგილებლები'], ['med_cane', 'ხელჯოხები და ყავარჯნები'], ['med_bath', 'სკამ-უნიტაზები, სუდნოები და აბაზანა'], ['med_lift', 'პაციენტის ამწეები და მოვლა'], ['med_bed', 'საწოლები და ნაწოლების საწინააღმდეგო'], ['med_hearing', 'სმენის აპარატები'], ['med_diag', 'დიაგნოსტიკა და საზომი აპარატები'], ['med_neb', 'ნებულაიზერები და ასპირატორები'], ['med_baby', 'დედა და ჩვილი'], ['med_ortho', 'ორთოპედია'], ['med_rehab', 'რეაბილიტაცია და სავარჯიშოები'], ['med_firstaid', 'პირველადი დახმარება'], ['med_furniture', 'სამედიცინო ავეჯი და აღჭურვილობა'], ['med_uro', 'უროლოგია და სტომა'], ['med_disposable', 'ერთჯერადი სახარჯი მასალა'], ['med_thermo', 'თერმო ჩანთები და კომპრესები'], ['med_instr', 'ექიმის ინსტრუმენტები']
    ] }
];

