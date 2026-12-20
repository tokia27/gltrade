// GLTrade — აღწერის ტექსტები ქვეკატეგორიების მიხედვით (ნაწილი 1: საოფისე, ტექნიკა)
// ყოველი ტექსტი: [ქართული, English, Русский]
const DESC_TYPES = {};
function DT(keys, obj) { keys.split(',').forEach(k => { DESC_TYPES[k.trim()] = obj; }); }

const S_DRY = ['შეინახეთ მშრალ, ოთახის ტემპერატურის ადგილას, მზის პირდაპირი სხივებისგან მოშორებით.', 'Store in a dry place at room temperature, away from direct sunlight.', 'Храните в сухом месте при комнатной температуре, вдали от прямых солнечных лучей.'];
const S_ELEC = ['არ გამოიყენოთ დაზიანებული კაბელით ან ტენიან გარემოში. შეკეთება მიანდეთ სერვის-ცენტრს.', 'Do not use with a damaged cable or in damp conditions. Leave repairs to a service centre.', 'Не используйте с повреждённым кабелем или во влажной среде. Ремонт — только в сервисном центре.'];
const S_KIDS = ['შეინახეთ ბავშვებისთვის მიუწვდომელ ადგილას.', 'Keep out of reach of children.', 'Храните в недоступном для детей месте.'];
const C_ELEC = ['გაწმინდეთ მშრალი ან ოდნავ ნესტიანი რბილი ქსოვილით, გამორთულ მდგომარეობაში. შეინახეთ მშრალ, მტვრისგან დაცულ ადგილას.', 'Clean with a dry or slightly damp soft cloth while switched off. Keep in a dry, dust-free place.', 'Протирайте сухой или слегка влажной мягкой тканью в выключенном состоянии. Храните в сухом, защищённом от пыли месте.'];
const U_MANUAL = ['გამოიყენეთ მწარმოებლის ინსტრუქციის შესაბამისად.', 'Use according to the manufacturer’s instructions.', 'Используйте согласно инструкции производителя.'];

// ================= ქაღალდის პროდუქცია =================
DT('print_paper', {
    lead: ['საბეჭდი ქაღალდი ყოველდღიური საოფისე ბეჭდვისა და ასლების გადასაღებად.', 'Copy paper for everyday office printing and photocopying.', 'Бумага для повседневной офисной печати и копирования.'],
    purpose: ['ლაზერული და ჭავლური პრინტერები, ასლის აპარატები, ფაქსი — დოკუმენტები, ხელშეკრულებები, ანგარიშები.', 'Laser and inkjet printers, copiers, fax — documents, contracts, reports.', 'Лазерные и струйные принтеры, копиры, факс — документы, договоры, отчёты.'],
    usage: ['პრინტერის უჯრაში ჩადებამდე შეანჯღრიეთ დასტა, რომ ფურცლები ერთმანეთს არ მიეწებოს. ჩადეთ შეფუთვაზე ისრით მითითებული მხარით.', 'Fan the stack before loading so sheets do not stick together. Load with the side marked by the arrow on the wrapper facing up.', 'Перед загрузкой распушите пачку, чтобы листы не слипались. Загружайте стороной, указанной стрелкой на упаковке.'],
    care: ['შეინახეთ დახურულ შეფუთვაში, ჰორიზონტალურად, მშრალ ადგილას — ტენი ქაღალდის დაგრეხვას და პრინტერში გაჭედვას იწვევს.', 'Keep sealed and flat in a dry place — moisture makes paper curl and jam in the printer.', 'Храните в закрытой упаковке, горизонтально, в сухом месте — влага вызывает скручивание и замятие.']
});
DT('color_paper', {
    lead: ['ფერადი ქაღალდი ბეჭდვისთვის, შემოქმედებითი სამუშაოებისა და ოფისის მოსართავად.', 'Coloured paper for printing, craft work and office decoration.', 'Цветная бумага для печати, творчества и оформления.'],
    purpose: ['ფლაერები, მოსაწვევები, სერტიფიკატები, დოკუმენტების ფერით დახარისხება, სასკოლო და საბავშვო ნამუშევრები.', 'Flyers, invitations, certificates, colour-coding documents, school and kids’ crafts.', 'Флаеры, приглашения, сертификаты, цветовая сортировка документов, школьные поделки.'],
    usage: ['მკვრივი ქაღალდისთვის (160 გ/მ² და მეტი) პრინტერის პარამეტრებში აირჩიეთ „სქელი ქაღალდი“ და გამოიყენეთ ხელით მიწოდების უჯრა.', 'For heavy paper (160 g/m² and above) choose “thick paper” in printer settings and use the manual feed tray.', 'Для плотной бумаги (от 160 г/м²) выберите в настройках «плотная бумага» и используйте лоток ручной подачи.'],
    care: S_DRY
});
DT('binding_cover', {
    lead: ['ასაკინძი ყდა დოკუმენტების, ანგარიშებისა და პრეზენტაციების გასაფორმებლად.', 'Binding covers for documents, reports and presentations.', 'Обложки для переплёта документов, отчётов и презентаций.'],
    purpose: ['წინა და უკანა ყდა ზამბარიან ან თერმო-აკინძვაზე — დოკუმენტი იღებს სუფთა, დაცულ იერს.', 'Front and back covers for comb or thermal binding — gives documents a clean, protected look.', 'Передняя и задняя обложки для пружинного или термопереплёта.'],
    usage: ['მოათავსეთ ყდა დოკუმენტის ზემოთ და ქვემოთ, გახვრიტეთ ერთად ამკინძველ აპარატში და ჩასვით ზამბარა.', 'Place covers on top and bottom of the document, punch together in the binding machine and insert the comb.', 'Положите обложки сверху и снизу, перфорируйте вместе в переплётной машине и вставьте пружину.'],
    care: S_DRY
});
DT('envelope', {
    lead: ['საფოსტო და საოფისე კონვერტი დოკუმენტების გასაგზავნად და შესანახად.', 'Mailing and office envelopes for sending and storing documents.', 'Почтовые и офисные конверты для отправки и хранения документов.'],
    purpose: ['წერილები, ინვოისები, ხელშეკრულებები, მოსაწვევები და საარქივო დოკუმენტები.', 'Letters, invoices, contracts, invitations and archive papers.', 'Письма, счета, договоры, приглашения, архивные документы.'],
    usage: ['აირჩიეთ კონვერტი დოკუმენტის ფორმატის მიხედვით (A4 დოკუმენტისთვის — C4/A4 კონვერტი). დასაწებებელი ზოლით კონვერტი იხურება დაჭერით.', 'Choose the envelope by document size (C4/A4 for A4 sheets). Self-seal envelopes close by pressing the flap.', 'Подбирайте конверт по формату документа (для A4 — C4/A4). Конверты с липкой лентой закрываются нажатием.'],
    care: S_DRY
});
DT('etiket,termo_paper', {
    lead: ['თერმოქაღალდი / ეტიკეტი სალაროს აპარატის, სასწორისა და ტერმინალისთვის.', 'Thermal paper / labels for cash registers, scales and terminals.', 'Термобумага / этикетки для касс, весов и терминалов.'],
    purpose: ['ჩეკების, ტერმინალის ქვითრებისა და სასწორის ეტიკეტების ბეჭდვა თერმო-პრინტერზე, მელნის გარეშე.', 'Printing receipts, terminal slips and scale labels on thermal printers — no ink needed.', 'Печать чеков, слипов и весовых этикеток на термопринтере без чернил.'],
    usage: ['შეამოწმეთ რულონის სიგანე და დიამეტრი თქვენი აპარატის მიხედვით. ჩადეთ თერმო-ფენით ბეჭდვის თავისკენ.', 'Check roll width and diameter for your device. Load with the thermal side facing the print head.', 'Проверьте ширину и диаметр рулона. Заправляйте термослоем к печатающей головке.'],
    care: ['შეინახეთ სინათლისა და სითბოსგან დაცულ ადგილას — თერმო-ფენა მზეზე და სითბოზე მუქდება.', 'Keep away from light and heat — the thermal layer darkens in sun and warmth.', 'Храните вдали от света и тепла — термослой темнеет.']
});
DT('label', {
    lead: ['წებოვანი ლეიბლი (სტიკერი) A4 ფურცელზე, პრინტერზე დასაბეჭდად.', 'Self-adhesive A4 label sheets for printing.', 'Самоклеящиеся этикетки на листе A4 для печати.'],
    purpose: ['მისამართები, შტრიხკოდები, ფასები, საწყობის და საარქივო მარკირება, პროდუქციის ეტიკეტები.', 'Addresses, barcodes, prices, warehouse and archive marking, product labels.', 'Адреса, штрихкоды, цены, складская и архивная маркировка.'],
    usage: ['მოამზადეთ შაბლონი (Word / Excel) ლეიბლების რაოდენობისა და ზომის მიხედვით, ჯერ ჩვეულებრივ ფურცელზე სატესტოდ დაბეჭდეთ, შემდეგ — ლეიბლზე.', 'Set up a template (Word / Excel) for the label count and size, test on plain paper first, then print on labels.', 'Создайте шаблон (Word / Excel) по количеству и размеру этикеток, сначала напечатайте пробу на обычной бумаге.'],
    care: ['შეინახეთ ბრტყლად, მშრალ და გრილ ადგილას, რომ წებოვანი ფენა არ გამოშრეს და ფურცელი არ დაიგრიხოს.', 'Store flat in a cool dry place so the adhesive does not dry and sheets do not curl.', 'Храните ровно в прохладном сухом месте, чтобы клей не высох и лист не скрутился.']
});
DT('notebook', {
    lead: ['ბლოკნოტი / რვეული ჩანაწერებისთვის — ოფისში, შეხვედრებზე და სწავლისას.', 'Notebook for notes at the office, in meetings and at school.', 'Блокнот для записей в офисе, на встречах и учёбе.'],
    purpose: ['სამუშაო ჩანაწერები, გეგმები, შეხვედრის ოქმები, იდეები, სასწავლო კონსპექტები.', 'Work notes, plans, meeting minutes, ideas, study notes.', 'Рабочие заметки, планы, протоколы встреч, идеи, конспекты.'],
    usage: ['გამოიყენეთ ბურთულიანი ან გელის კალმით, ფანქრით. მარკერი შეიძლება ფურცელზე გავიდეს.', 'Use with ballpoint or gel pens and pencils; markers may bleed through.', 'Пишите шариковой или гелевой ручкой, карандашом; маркер может просвечивать.'],
    care: S_DRY
});
DT('sticky_notes', {
    lead: ['წებოვანი ჩასანიშნი სწრაფი შენიშვნებისა და გვერდების მოსანიშნად.', 'Sticky notes and page markers for quick reminders.', 'Стикеры и закладки для быстрых заметок.'],
    purpose: ['შეხსენებები მონიტორზე, დოკუმენტში საჭირო გვერდის მონიშვნა, დავალებების დაფა.', 'Reminders on the monitor, marking pages in documents, task boards.', 'Напоминания на мониторе, отметка страниц, доска задач.'],
    usage: ['მოაძრეთ ფურცელი გვერდიდან (არა ქვემოდან ზემოთ), რომ არ დაიგრიხოს და კარგად მიეკრას. მიაკარით სუფთა, მშრალ ზედაპირზე.', 'Peel sideways (not bottom-up) so the note stays flat and sticks well. Apply to a clean, dry surface.', 'Отрывайте вбок, а не снизу вверх — так стикер не скручивается. Клейте на чистую сухую поверхность.'],
    care: S_DRY
});
DT('watercolor', {
    lead: ['აკვარელის / სახატავი ქაღალდი მაღალი სიმკვრივით.', 'Heavy watercolour / drawing paper.', 'Плотная бумага для акварели и рисования.'],
    purpose: ['აკვარელი, გუაში, ფანქრით და ნახშირით ხატვა, სასკოლო და პროფესიული ნამუშევრები.', 'Watercolour, gouache, pencil and charcoal drawing — school and professional work.', 'Акварель, гуашь, карандаш, уголь — учебные и профессиональные работы.'],
    usage: ['დიდი რაოდენობით წყლის გამოყენებისას ფურცელი დააფიქსირეთ მაგიდაზე ქაღალდის ლენტით, რომ არ დაიგრიხოს.', 'When using a lot of water, tape the sheet to the table so it does not buckle.', 'При обильном использовании воды закрепите лист малярной лентой.'],
    care: S_DRY
});

// ================= საკანცელარიო =================
DT('binder,binder_folder', {
    lead: ['ბაინდერი (რეგისტრატორი) დოკუმენტების მოწესრიგებული შენახვისთვის.', 'Lever-arch binder for orderly document storage.', 'Папка-регистратор для упорядоченного хранения документов.'],
    purpose: ['ბუღალტერია, ხელშეკრულებები, ინვოისები, საარქივო საქმეები — გახვრეტილი A4 დოკუმენტები.', 'Accounting, contracts, invoices, archives — punched A4 documents.', 'Бухгалтерия, договоры, счета, архив — перфорированные документы A4.'],
    usage: ['გახვრიტეთ დოკუმენტები სახვრეტელათი (2 ნახვრეტი), გახსენით მექანიზმი ბერკეტით, ჩამოაცვით ფურცლები და დახურეთ. განიერი ბაინდერი ~500 ფურცელს იტევს, ვიწრო — ~300-ს.', 'Punch documents (2 holes), open the lever mechanism, place sheets and close. A wide binder holds ~500 sheets, a narrow one ~300.', 'Перфорируйте документы (2 отверстия), откройте механизм, вставьте листы и закройте. Широкая папка вмещает ~500 листов, узкая — ~300.'],
    care: ['შეინახეთ ვერტიკალურად თაროზე; ზურგზე წარწერის ჯიბე საქმის სწრაფად მოსაძებნად გამოიყენეთ.', 'Store upright on a shelf; use the spine label pocket to find files quickly.', 'Храните вертикально; используйте карман на корешке для подписи.']
});
DT('file_folder,divider', {
    lead: ['საქაღალდე / ფაილი / გამყოფი დოკუმენტების დასაცავად და დასახარისხებლად.', 'Folders, sleeves and dividers to protect and sort documents.', 'Папки, файлы и разделители для защиты и сортировки документов.'],
    purpose: ['დოკუმენტების გადატანა, კლიენტისთვის გადაცემა, თემებად დაყოფა ბაინდერში.', 'Carrying documents, handing them to clients, splitting a binder into sections.', 'Перенос документов, передача клиентам, разделение папки на разделы.'],
    usage: ['ფაილი ჩაიცმება ბაინდერის რგოლებზე გახვრეტის გარეშე; გამყოფზე ჩანართებს მიაწერეთ განყოფილების სახელი.', 'Punched sleeves go straight onto binder rings; label the divider tabs with section names.', 'Файлы надеваются на кольца без перфорации документа; подпишите вкладки разделителя.'],
    care: S_DRY
});
DT('pl', {
    lead: ['პლანშეტი (კლიპბორდი) დამჭერით — ფურცელზე წერისთვის ფეხზე მდგომიც.', 'Clipboard with a clamp — write on paper even while standing.', 'Планшет с зажимом — удобно писать даже стоя.'],
    purpose: ['ინვენტარიზაცია, საწყობი, კურიერი, გამოკითხვა, შეხვედრები და საველე სამუშაო.', 'Inventory, warehouse, couriers, surveys, meetings and field work.', 'Инвентаризация, склад, курьеры, опросы, выездная работа.'],
    usage: ['ფურცლები ჩაამაგრეთ ზედა დამჭერით; ორმაგ (საქაღალდიან) პლანშეტში დოკუმენტები შიგნით ინახება.', 'Clip sheets under the top clamp; a double (folder) clipboard keeps papers inside.', 'Закрепите листы зажимом; в двойном планшете документы хранятся внутри.'],
    care: S_DRY
});
DT('stapler', {
    lead: ['სტეპლერი / ჭანჭიკები ფურცლების სწრაფი და მყარი დაკავშირებისთვის.', 'Stapler / staples for fast, secure fastening of sheets.', 'Степлер / скобы для быстрого скрепления листов.'],
    purpose: ['დოკუმენტების, ანგარიშებისა და ბროშურების აკინძვა ოფისში, სკოლაში, სახლში.', 'Fastening documents, reports and brochures at the office, school or home.', 'Скрепление документов, отчётов, брошюр.'],
    usage: ['გამოიყენეთ მხოლოდ სტეპლერის ნომრის შესაბამისი ჭანჭიკები (მაგ. №10 ან 24/6). არ გადააჭარბოთ ფურცლების მაქსიმალურ რაოდენობას — ჭანჭიკი მოიღუნება.', 'Use only staples matching the stapler size (e.g. No.10 or 24/6). Do not exceed the sheet capacity or staples will bend.', 'Используйте только подходящие скобы (№10, 24/6 и т.п.). Не превышайте максимальное число листов.'],
    care: ['გაჭედილი ჭანჭიკი ამოიღეთ ანტისტეპლერით ან პინცეტით, არა თითით.', 'Remove jammed staples with a remover or tweezers, not fingers.', 'Застрявшую скобу извлекайте антистеплером или пинцетом.'],
    safety: ['მოერიდეთ თითის მოხვედრას ჭანჭიკის გამოსასვლელთან.', 'Keep fingers away from the staple outlet.', 'Не подносите пальцы к выходу скобы.']
});
DT('sa', {
    lead: ['სახვრეტელა (დირაკოლი) ფურცლების გასახვრეტად ბაინდერისთვის.', 'Hole punch for filing sheets in binders.', 'Дырокол для подшивки листов в папки.'],
    purpose: ['დოკუმენტებში სტანდარტული 2 ნახვრეტის გაკეთება (80 მმ დაშორებით) ბაინდერსა და საქაღალდეში ჩასამაგრებლად.', 'Punches standard 2 holes (80 mm apart) for binders and folders.', 'Пробивает 2 стандартных отверстия (80 мм) для папок.'],
    usage: ['გასწორეთ ფურცლები სახაზავით (ფორმატის მაჩვენებელი), დააწექით ბერკეტს ერთი მოძრაობით. არ გადააჭარბოთ მითითებულ ფურცლების რაოდენობას.', 'Align sheets with the format guide and press the lever in one motion. Do not exceed the stated sheet capacity.', 'Выровняйте листы по упору и нажмите рычаг одним движением. Не превышайте ёмкость.'],
    care: ['პერიოდულად დააცარიელეთ ნარჩენების კონტეინერი ქვემოდან.', 'Empty the confetti tray underneath regularly.', 'Регулярно опорожняйте контейнер для конфетти.']
});
DT('clips,rubber,money_gum', {
    lead: ['სამაგრი / ჭიკარტი / რეზინი ფურცლებისა და ნივთების დასამაგრებლად.', 'Clips, push pins and rubber bands for holding papers and items.', 'Скрепки, кнопки и резинки для крепления бумаг.'],
    purpose: ['დოკუმენტების დროებითი დაკავშირება, განცხადებების მიმაგრება დაფაზე, ფულისა და ნივთების შეკვრა.', 'Temporarily joining documents, pinning notices to boards, bundling cash and items.', 'Временное скрепление документов, крепление объявлений, связывание купюр.'],
    usage: ['აირჩიეთ სამაგრის ზომა ფურცლების რაოდენობის მიხედვით. ჭიკარტი გამოიყენეთ კორპის ან რბილ დაფაზე.', 'Pick the clip size by sheet count. Use push pins on cork or soft boards.', 'Подбирайте размер зажима по количеству листов; кнопки — для пробковых досок.'],
    care: S_DRY,
    safety: S_KIDS
});
DT('scotch,glue,gun_and_silicone', {
    lead: ['წებოვანი ლენტი / წებო საოფისე, სასკოლო და სამეურნეო სამუშაოებისთვის.', 'Tape and glue for office, school and household jobs.', 'Клейкая лента и клей для офиса, школы и хозяйства.'],
    purpose: ['ქაღალდის, მუყაოსა და ამანათების დაწებება, შეფუთვა, შემოქმედებითი სამუშაოები, წვრილი რემონტი (სილიკონის თოფი).', 'Bonding paper, card and parcels, packing, crafts, small repairs (glue gun).', 'Склеивание бумаги, картона, упаковка, творчество, мелкий ремонт (клеевой пистолет).'],
    usage: ['დასაწებებელი ზედაპირი უნდა იყოს სუფთა და მშრალი. ცხელი წებოს თოფი გაახურეთ 3–5 წუთი, სილიკონის ღერო ჩადეთ უკნიდან.', 'Surfaces must be clean and dry. Heat the glue gun for 3–5 minutes and insert the stick from the back.', 'Поверхности должны быть чистыми и сухими. Прогрейте клеевой пистолет 3–5 минут.'],
    care: ['წებო შეინახეთ თავდახურული, რომ არ გამოშრეს; ლენტი — სითბოსგან მოშორებით.', 'Keep glue capped so it does not dry; keep tape away from heat.', 'Держите клей закрытым; ленту — вдали от тепла.'],
    safety: ['ცხელი წებოს თოფის საქშენი და წებო ძალიან ცხელდება — მოერიდეთ შეხებას. ' + S_KIDS[0], 'The glue gun nozzle and glue get very hot — avoid contact. ' + S_KIDS[1], 'Сопло и клей пистолета сильно нагреваются. ' + S_KIDS[2]]
});
DT('calculator', {
    lead: ['კალკულატორი ყოველდღიური და ბუღალტრული გამოთვლებისთვის.', 'Calculator for everyday and accounting calculations.', 'Калькулятор для повседневных и бухгалтерских расчётов.'],
    purpose: ['ოფისი, მაღაზია, სალარო, ბუღალტერია, სწავლა.', 'Office, shop, cash desk, accounting, school.', 'Офис, магазин, касса, бухгалтерия, учёба.'],
    usage: ['ორმაგი კვების (მზის ელემენტი + ბატარეა) მოდელი სინათლეზე უკეთ მუშაობს. M+/M− ღილაკები ინახავს შუალედურ შედეგს.', 'Dual-power models (solar + battery) work best in good light. M+/M− keys store intermediate results.', 'Модели с двойным питанием лучше работают при свете. M+/M− сохраняют промежуточный результат.'],
    care: C_ELEC
});
DT('eraser,sharpener,ruler,utility_knife', {
    lead: ['საწერ-სახაზავი აქსესუარი ოფისისა და სკოლისთვის.', 'Drawing and writing accessory for office and school.', 'Чертёжно-письменная принадлежность для офиса и школы.'],
    purpose: ['ფანქრის თლა, შეცდომის წაშლა, ზუსტი ხაზვა და გაზომვა, ქაღალდისა და მუყაოს ჭრა.', 'Sharpening pencils, erasing, precise drawing and measuring, cutting paper and card.', 'Заточка карандашей, стирание, черчение, резка бумаги и картона.'],
    usage: ['დანით ჭრისას გამოიყენეთ სახაზავი და საჭრელი დაფა; დაბლაგვებული პირი მოატეხეთ ან შეცვალეთ.', 'When cutting use a ruler and cutting mat; snap off or replace a dull blade.', 'При резке используйте линейку и коврик; затупившееся лезвие отломите или замените.'],
    care: S_DRY,
    safety: ['დანის პირი ბასრია — ჭრის შემდეგ პირი ჩამალეთ. ' + S_KIDS[0], 'The blade is sharp — retract it after use. ' + S_KIDS[1], 'Лезвие острое — убирайте его после работы. ' + S_KIDS[2]]
});
DT('springs', {
    lead: ['ასაკინძი ზამბარა დოკუმენტების აკინძვისთვის ამკინძველ აპარატზე.', 'Binding combs for document binding machines.', 'Пружины для переплёта документов.'],
    purpose: ['ანგარიშები, პრეზენტაციები, სახელმძღვანელოები, კატალოგები — ფურცლები თავისუფლად იშლება 360°-ით.', 'Reports, presentations, manuals, catalogues — pages open freely.', 'Отчёты, презентации, методички, каталоги.'],
    usage: ['ზამბარის დიამეტრი შეარჩიეთ ფურცლების რაოდენობის მიხედვით (სახელში მითითებულია მაქსიმუმი). გახსენით ზამბარა აპარატზე, ჩამოაცვით გახვრეტილი ფურცლები და დახურეთ.', 'Choose comb diameter by sheet count (maximum shown in the name). Open the comb on the machine, insert punched sheets and close.', 'Подбирайте диаметр по количеству листов (максимум указан в названии).'],
    care: S_DRY
});
DT('frame', {
    lead: ['ჩარჩო სერტიფიკატების, დიპლომებისა და ფოტოების გამოსაფენად.', 'Frame for certificates, diplomas and photos.', 'Рамка для сертификатов, дипломов и фото.'],
    purpose: ['ოფისის კედელი, მიმღები, მაგიდა — ლიცენზიები, მადლობის სიგელები, ფოტოები.', 'Office walls, reception, desks — licences, awards, photos.', 'Стены офиса, ресепшн, стол — лицензии, грамоты, фото.'],
    usage: ['მოხსენით უკანა პანელი, ჩადეთ დოკუმენტი, დააბრუნეთ პანელი და დაამაგრეთ. ჩამოსაკიდი ან სადგამი — უკანა მხარეს.', 'Remove the back panel, insert the document, replace and secure. Hanger or stand on the back.', 'Снимите заднюю панель, вставьте документ и закрепите. Подвес или подставка — сзади.'],
    care: ['მინა გაწმინდეთ რბილი ქსოვილით და მინის საწმენდით.', 'Clean the glass with a soft cloth and glass cleaner.', 'Протирайте стекло мягкой тканью.']
});
DT('sublimation_cup', {
    lead: ['სუბლიმაციური ჭიქა სპეციალური საფარით — ფოტოს, ლოგოს ან წარწერის დასატანად.', 'Sublimation mug with special coating for photos, logos or text.', 'Сублимационная кружка со спецпокрытием для фото и логотипов.'],
    purpose: ['კორპორატიული საჩუქრები, ბრენდირება, პერსონალიზებული სუვენირები.', 'Corporate gifts, branding, personalised souvenirs.', 'Корпоративные подарки, брендирование, сувениры.'],
    usage: ['ბეჭდვა ხდება სუბლიმაციური მელნით, ტრანსფერ-ქაღალდით და ჭიქის თერმოპრესით (დაახლ. 180–200°C).', 'Printed with sublimation ink, transfer paper and a mug heat press (approx. 180–200°C).', 'Печать сублимационными чернилами через термопресс (≈180–200°C).'],
    care: ['ნაბეჭდი ჭიქა სჯობს ხელით გაირეცხოს, აბრაზიული ღრუბლის გარეშე.', 'Hand-wash printed mugs without abrasive sponges.', 'Мойте кружку вручную без абразивов.']
});
DT('data,price', {
    lead: ['თარიღატორი / ნუმერატორი / ფასების მისაკრავი — დოკუმენტებისა და საქონლის მარკირებისთვის.', 'Date stamp / numberer / price labeller for documents and goods.', 'Датер / нумератор / этикет-пистолет для маркировки.'],
    purpose: ['შემოსული კორესპონდენციის დათარიღება, დოკუმენტების ნუმერაცია, მაღაზიაში ფასების დაკვრა.', 'Dating incoming mail, numbering documents, pricing goods in shops.', 'Датирование входящих, нумерация документов, ценники в магазине.'],
    usage: ['ციფრები/თარიღი დააყენეთ მბრუნავი რგოლებით; მელანი ან ეტიკეტის რულონი შეცვალეთ საჭიროებისამებრ (იყიდება ცალკე).', 'Set digits/date with the rotating bands; replace ink or label rolls as needed (sold separately).', 'Установите цифры колёсиками; меняйте чернила или ленту по мере расхода.'],
    care: S_DRY
});
DT('map', {
    lead: ['რუკა / გლობუსი სასწავლო და დეკორატიული დანიშნულებით.', 'Map / globe for study and decoration.', 'Карта / глобус для учёбы и интерьера.'],
    purpose: ['სკოლა, კლასი, ოფისი, საბავშვო ოთახი — გეოგრაფიის სწავლა და ინტერიერის მორთვა.', 'Schools, classrooms, offices, kids’ rooms — learning geography and decorating.', 'Школа, офис, детская — изучение географии и декор.'],
    usage: ['კედლის რუკა დაკიდეთ ბრტყელ ზედაპირზე, მზის პირდაპირი სხივებისგან მოშორებით, რომ ფერები არ გაუფერულდეს.', 'Hang wall maps on a flat surface out of direct sun so colours do not fade.', 'Вешайте карту вдали от прямого солнца, чтобы не выцвела.'],
    care: S_DRY
});

// ================= საწერი და სახატავი =================
DT('pen', {
    lead: ['კალამი ყოველდღიური წერისთვის — ოფისში, სკოლაში, სახლში.', 'Pen for everyday writing at the office, school or home.', 'Ручка для повседневного письма.'],
    purpose: ['დოკუმენტების ხელმოწერა, ჩანაწერები, ფორმების შევსება.', 'Signing documents, taking notes, filling in forms.', 'Подписание документов, записи, заполнение бланков.'],
    usage: ['გამოყენების შემდეგ დაახურეთ თავსახური ან ჩამალეთ წვერი, რომ მელანი არ გამოშრეს. ახალი კალამი ჯერ რამდენჯერმე გაატარეთ ქაღალდზე.', 'Cap the pen or retract the tip after use so ink does not dry. Scribble a few strokes to start a new pen.', 'Закрывайте колпачок после использования. Новую ручку распишите на бумаге.'],
    care: ['შეინახეთ ოთახის ტემპერატურაზე, წვერით ქვემოთ ან ჰორიზონტალურად.', 'Store at room temperature, tip down or horizontally.', 'Храните при комнатной температуре, стержнем вниз или горизонтально.']
});
DT('pencil,chalk', {
    lead: ['ფანქარი / ცარცი წერის, ხაზვისა და ხატვისთვის.', 'Pencils / chalk for writing, drawing and sketching.', 'Карандаши / мел для письма и рисования.'],
    purpose: ['ესკიზები, ნახაზები, სასკოლო დავალებები, დაფაზე წერა.', 'Sketches, technical drawings, homework, writing on boards.', 'Эскизы, чертежи, школьные задания, письмо на доске.'],
    usage: ['გრაფიტის სიმაგრე: H — მაგარი (წვრილი ხაზი), B — რბილი (მუქი ხაზი), HB — უნივერსალური. გათალეთ ბასრი სათლელით.', 'Lead hardness: H — hard (fine line), B — soft (dark line), HB — all-purpose. Sharpen with a sharp sharpener.', 'Твёрдость: H — твёрдый, B — мягкий, HB — универсальный.'],
    care: S_DRY
});
DT('markers', {
    lead: ['მარკერი / ტექსტმარკერი წარწერებისა და მონიშვნისთვის.', 'Markers / highlighters for labelling and highlighting.', 'Маркеры / текстовыделители.'],
    purpose: ['დაფაზე წერა (დაფის მარკერი), ყუთებისა და პაკეტების მარკირება (პერმანენტული), ტექსტის მონიშვნა.', 'Writing on whiteboards, marking boxes (permanent), highlighting text.', 'Письмо на доске, маркировка коробок, выделение текста.'],
    usage: ['დაფაზე გამოიყენეთ მხოლოდ დაფის (dry-erase) მარკერი — პერმანენტული მარკერი დაფიდან ძნელად იშლება. გამოყენების შემდეგ მჭიდროდ დაახურეთ.', 'Use only dry-erase markers on whiteboards — permanent ink is hard to remove. Cap tightly after use.', 'На доске — только стираемые маркеры. Плотно закрывайте колпачок.'],
    care: ['შეინახეთ ჰორიზონტალურად, თავსახური დახურული.', 'Store horizontally with the cap on.', 'Храните горизонтально с закрытым колпачком.']
});
DT('board', {
    lead: ['მარკერის / მაგნიტური დაფა და პრეზენტაციის აქსესუარი.', 'Whiteboard / magnetic board and presentation accessories.', 'Маркерная / магнитная доска и аксессуары для презентаций.'],
    purpose: ['შეხვედრები, ტრენინგები, საკლასო ოთახი, დავალებების დაგეგმვა, განცხადებები.', 'Meetings, trainings, classrooms, task planning, notices.', 'Совещания, тренинги, классы, планирование, объявления.'],
    usage: ['წერეთ მხოლოდ დაფის მარკერით; წაშალეთ მშრალი საშლელით. ძველი ლაქა მოაშორეთ დაფის საწმენდი სითხით.', 'Write only with dry-erase markers; wipe with a dry eraser. Remove old marks with board cleaner.', 'Пишите только маркерами для досок; старые следы удаляйте очистителем.'],
    care: ['ტექსტი დიდხანს არ დატოვოთ დაფაზე — ძნელად იშლება. ' + S_DRY[0], 'Do not leave writing on the board for long — it becomes hard to erase.', 'Не оставляйте надписи надолго — их трудно стереть.']
});

// ================= საოფისე ნივთები =================
DT('guillotine', {
    lead: ['ქაღალდის საჭრელი (გილიოტინა) ზუსტი, სწორი ჭრისთვის.', 'Paper cutter (guillotine) for precise straight cuts.', 'Резак для бумаги (гильотина) для ровного реза.'],
    purpose: ['ფოტოების, სავიზიტოების, ფლაერებისა და დოკუმენტების ჭრა ოფისსა და ბეჭდვით სახელოსნოში.', 'Cutting photos, business cards, flyers and documents in offices and print shops.', 'Резка фото, визиток, флаеров и документов.'],
    usage: ['ფურცელი მიადეთ კუთხის შემზღუდველს, დააფიქსირეთ დამჭერით და დანა დაუშვით ერთი მოძრაობით.', 'Align the sheet with the guide, clamp it and lower the blade in one motion.', 'Прижмите лист к упору, зафиксируйте и опустите нож одним движением.'],
    care: ['გამოყენების შემდეგ დანა ჩაკეტეთ ქვედა მდგომარეობაში.', 'Lock the blade in the down position after use.', 'После работы фиксируйте нож в нижнем положении.'],
    safety: ['დანა ძალიან ბასრია — თითები შეინახეთ ჭრის ხაზიდან მოშორებით. ' + S_KIDS[0], 'The blade is very sharp — keep fingers clear of the cutting line. ' + S_KIDS[1], 'Нож очень острый — держите пальцы вдали от линии реза. ' + S_KIDS[2]]
});
DT('badge,business_card_holder,signboard', {
    lead: ['ბეიჯი / სავიზიტოს ჩასადები / სამაგიდე ფირნიში — სახელისა და ინფორმაციის გამოსაჩენად.', 'Badge / card holder / desk sign for names and information.', 'Бейдж / визитница / настольная табличка.'],
    purpose: ['თანამშრომლების იდენტიფიკაცია, კონფერენციები, მიმღები, მაგიდის ნომრები, ფასები და მენიუ.', 'Staff ID, conferences, reception, table numbers, prices and menus.', 'Идентификация сотрудников, конференции, ресепшн, меню.'],
    usage: ['დაბეჭდეთ ჩანართი შესაბამის ზომაზე და ჩადეთ გამჭვირვალე ჯიბეში.', 'Print an insert of the right size and slide it into the clear pocket.', 'Распечатайте вкладыш нужного размера и вставьте в карман.'],
    care: S_DRY
});
DT('chear', {
    lead: ['საოფისე / საკონფერენციო სკამი კომფორტული სამუშაოსთვის.', 'Office / conference chair for comfortable work.', 'Офисный / конференц-стул.'],
    purpose: ['სამუშაო ადგილი, საკონფერენციო ოთახი, მიმღები, სასწავლო კლასი.', 'Workstations, meeting rooms, reception, training rooms.', 'Рабочее место, переговорная, ресепшн, учебный класс.'],
    usage: ['აწყობა ხდება თანდართული ინსტრუქციით. სიმაღლე და საზურგე დაარეგულირეთ ისე, რომ ფეხები იატაკზე იდგეს და ზურგი იყოს დაყრდნობილი.', 'Assemble per the included instructions. Adjust height and backrest so feet rest flat and the back is supported.', 'Соберите по инструкции. Отрегулируйте высоту и спинку.'],
    care: ['გაწმინდეთ ნესტიანი ქსოვილით, ქიმიური გამხსნელების გარეშე; ბორბლები პერიოდულად გაწმინდეთ თმისა და მტვრისგან.', 'Wipe with a damp cloth without solvents; clean the castors of hair and dust from time to time.', 'Протирайте влажной тканью без растворителей; чистите колёсики.'],
    safety: ['არ დადგეთ სკამზე და არ გადააჭარბოთ დასაშვებ დატვირთვას.', 'Do not stand on the chair or exceed its load limit.', 'Не вставайте на стул и не превышайте допустимую нагрузку.']
});
DT('cleaning_set,organizer,finger,ring,key_box', {
    lead: ['საოფისე აქსესუარი სამუშაო მაგიდისა და ოფისის მოსაწესრიგებლად.', 'Office accessory to keep desks and offices organised.', 'Офисный аксессуар для порядка на рабочем месте.'],
    purpose: ['კალმების, ფურცლების, გასაღებებისა და წვრილმანების შენახვა, ფულის დათვლა, ნაგვის შეგროვება.', 'Storing pens, papers, keys and small items, counting cash, collecting waste.', 'Хранение ручек, бумаг, ключей, подсчёт купюр, сбор мусора.'],
    usage: ['განათავსეთ სამუშაო ადგილზე ხელმისაწვდომად; გასაღებების ყუთი მიამაგრეთ კედელზე თანდართული სამაგრებით.', 'Place within reach on the desk; mount key boxes on the wall with the supplied fixings.', 'Разместите под рукой; ключницу крепите к стене.'],
    care: ['გაწმინდეთ ნესტიანი ქსოვილით.', 'Wipe with a damp cloth.', 'Протирайте влажной тканью.']
});
DT('clock,desk_lamp', {
    lead: ['საათი / სამაგიდე სანათი ოფისისა და სახლისთვის.', 'Clock / desk lamp for office and home.', 'Часы / настольная лампа для офиса и дома.'],
    purpose: ['სამუშაო სივრცის მოწყობა: ზუსტი დრო და კარგი განათება თვალის დაღლის შესამცირებლად.', 'Fitting out the workspace: accurate time and good light to reduce eye strain.', 'Обустройство рабочего места: точное время и хороший свет.'],
    usage: ['საათს ჩადეთ ელემენტი (AA, იყიდება ცალკე, თუ სხვა არ არის მითითებული). სანათის ნათურის სიმძლავრე არ უნდა აღემატებოდეს მითითებულს.', 'Insert a battery in the clock (AA, sold separately unless stated). Do not exceed the lamp’s rated bulb wattage.', 'Вставьте батарейку в часы (AA, приобретается отдельно). Не превышайте мощность лампы.'],
    care: C_ELEC,
    safety: S_ELEC
});

// ================= კომპიუტერული და საოფისე ტექნიკა =================
DT('printers', {
    lead: ['პრინტერი / მრავალფუნქციური მოწყობილობა ოფისისა და სახლისთვის.', 'Printer / multifunction device for office and home.', 'Принтер / МФУ для офиса и дома.'],
    purpose: ['დოკუმენტების ბეჭდვა, მრავალფუნქციურ მოდელებზე — ასევე სკანირება და ასლის გადაღება.', 'Printing documents; multifunction models also scan and copy.', 'Печать документов; МФУ также сканируют и копируют.'],
    usage: ['დააყენეთ მწარმოებლის დრაივერი (ოფიციალური საიტიდან), ჩადეთ ქაღალდი და დაუკავშირეთ კომპიუტერს USB-ით ან ქსელით. გამოიყენეთ მოდელის შესაბამისი კარტრიჯი/ტონერი.', 'Install the official driver, load paper and connect via USB or network. Use the matching cartridge/toner for your model.', 'Установите драйвер с сайта производителя, загрузите бумагу, подключите по USB или сети.'],
    care: C_ELEC,
    safety: S_ELEC,
    note: ['გარანტია — მომსახურების პირობების მიხედვით.', 'Warranty per our terms of service.', 'Гарантия — согласно условиям обслуживания.']
});
DT('cartridge', {
    lead: ['კარტრიჯი / ტონერი პრინტერისა და მრავალფუნქციური მოწყობილობისთვის.', 'Ink cartridge / toner for printers and MFPs.', 'Картридж / тонер для принтеров и МФУ.'],
    purpose: ['მკაფიო, სტაბილური ბეჭდვა — შეარჩიეთ კოდის მიხედვით, რომელიც თქვენი პრინტერის სახელმძღვანელოშია მითითებული.', 'Clear, consistent printing — choose by the code listed in your printer’s manual.', 'Чёткая печать — подбирайте по коду из инструкции принтера.'],
    usage: ['ამოიღეთ შეფუთვიდან ჩადგმის წინ, მოაშორეთ დამცავი ლენტი, ტონერი რამდენჯერმე ჰორიზონტალურად შეანჯღრიეთ და ჩადეთ ბოლომდე, „კლიკამდე“.', 'Unpack just before installing, remove the protective tape, gently rock toner side to side and insert until it clicks.', 'Распакуйте перед установкой, снимите защитную ленту, покачайте тонер и вставьте до щелчка.'],
    care: ['შეინახეთ დახურულ შეფუთვაში, ოთახის ტემპერატურაზე, მზისგან მოშორებით.', 'Keep sealed at room temperature away from sunlight.', 'Храните в упаковке при комнатной температуре.'],
    safety: ['ტონერის ფხვნილი არ ჩაისუნთქოთ; კანიდან ჩამოიბანეთ ცივი წყლით. ' + S_KIDS[0], 'Do not inhale toner powder; wash off skin with cold water. ' + S_KIDS[1], 'Не вдыхайте тонер; смывайте холодной водой. ' + S_KIDS[2]]
});
DT('binding_machine,laminating_machine,destroy,money_inventory', {
    lead: ['საოფისე აპარატი დოკუმენტებთან და ფულთან სამუშაოდ.', 'Office machine for document and cash handling.', 'Офисная техника для работы с документами и деньгами.'],
    purpose: ['დოკუმენტების აკინძვა, ლამინირება, კონფიდენციალური ქაღალდების განადგურება, ბანკნოტების შემოწმება და დათვლა.', 'Binding, laminating, shredding confidential papers, checking and counting banknotes.', 'Переплёт, ламинирование, уничтожение документов, проверка и счёт купюр.'],
    usage: ['ლამინატორი გაახურეთ ინდიკატორის ანთებამდე და გამოიყენეთ შესაბამისი სისქის ფირი. შრედერში არ ჩადოთ მითითებულზე მეტი ფურცელი; კლიპები და სამაგრები მოაშორეთ, თუ მოდელი მათ ჭრას არ უჭერს მხარს.', 'Let the laminator heat up until the light is on and use pouches of the right thickness. Do not feed the shredder more sheets than stated; remove clips unless the model handles them.', 'Ламинатор прогрейте до индикатора. Не превышайте ёмкость шредера; удаляйте скрепки.'],
    care: ['შრედერი პერიოდულად შეზეთეთ სპეციალური ზეთის ფურცლით და დროულად დააცარიელეთ ურნა. ' + C_ELEC[0], 'Oil the shredder from time to time and empty the bin promptly. ' + C_ELEC[1], 'Периодически смазывайте шредер и вовремя опорожняйте корзину.'],
    safety: ['შრედერის ღიობთან ახლოს არ მიიტანოთ ჰალსტუხი, თმა, სამკაული. ' + S_ELEC[0], 'Keep ties, hair and jewellery away from the shredder opening. ' + S_ELEC[1], 'Не подносите к шредеру галстук, волосы, украшения. ' + S_ELEC[2]]
});
DT('keyboard,mouse,mouse_and_keyboard,mouse_pad,remote', {
    lead: ['კომპიუტერის აქსესუარი კომფორტული ყოველდღიური მუშაობისთვის.', 'Computer accessory for comfortable everyday work.', 'Компьютерный аксессуар для комфортной работы.'],
    purpose: ['ოფისი, სახლი, პრეზენტაციები — Windows / macOS კომპიუტერებთან და ლეპტოპებთან.', 'Office, home, presentations — with Windows / macOS PCs and laptops.', 'Офис, дом, презентации — с ПК и ноутбуками.'],
    usage: ['სადენიანი მოდელი ჩართეთ USB პორტში; უსადენო — ჩადეთ ელემენტი და USB მიმღები, ან დააკავშირეთ Bluetooth-ით. დამატებითი პროგრამა საჭირო არ არის.', 'Plug wired models into USB; for wireless, insert the battery and USB receiver or pair via Bluetooth. No extra software needed.', 'Проводную модель подключите к USB; беспроводную — через приёмник или Bluetooth.'],
    care: ['გაწმინდეთ ოდნავ ნესტიანი ქსოვილით; კლავიატურაზე სითხე არ დაასხათ.', 'Clean with a slightly damp cloth; keep liquids away from the keyboard.', 'Протирайте слегка влажной тканью; избегайте жидкостей.']
});
DT('hdd,flesh_cards,disc', {
    lead: ['მონაცემთა შესანახი მოწყობილობა — ფლეშ-მეხსიერება, მყარი დისკი ან CD/DVD.', 'Data storage — flash drive, hard drive or CD/DVD.', 'Накопитель данных — флешка, жёсткий диск или CD/DVD.'],
    purpose: ['ფაილების გადატანა, სარეზერვო ასლები, ვიდეოთვალთვალის ჩანაწერები (Surveillance დისკები NVR-ისთვის).', 'Transferring files, backups, CCTV recording (surveillance drives for NVRs).', 'Перенос файлов, резервные копии, видеонаблюдение.'],
    usage: ['ამოღებამდე გამოიყენეთ „უსაფრთხო ამოღება“, რომ მონაცემები არ დაზიანდეს. მნიშვნელოვანი ფაილები ყოველთვის შეინახეთ ორ ადგილას.', 'Use “safely remove” before unplugging to protect data. Always keep important files in two places.', 'Используйте «безопасное извлечение». Храните важные файлы в двух местах.'],
    care: ['დაიცავით დარტყმისგან, ტენისა და მაღალი ტემპერატურისგან.', 'Protect from shocks, moisture and heat.', 'Берегите от ударов, влаги и жары.']
});
DT('leptops', {
    lead: ['ლეპტოპი სამუშაოს, სწავლისა და ყოველდღიური ამოცანებისთვის.', 'Laptop for work, study and everyday tasks.', 'Ноутбук для работы, учёбы и повседневных задач.'],
    purpose: ['საოფისე პროგრამები, ბრაუზერი, ვიდეოზარები, ბუღალტერია, სწავლა.', 'Office apps, browsing, video calls, accounting, study.', 'Офисные программы, интернет, видеосвязь, учёба.'],
    usage: ['პირველ ჩართვამდე სრულად დატენეთ. ზუსტი კონფიგურაცია (პროცესორი, RAM, SSD) მითითებულია სახელში; ოპერაციული სისტემის შესახებ დააზუსტეთ შეკვეთისას.', 'Fully charge before first use. Exact configuration (CPU, RAM, SSD) is in the name; confirm the operating system when ordering.', 'Перед первым включением полностью зарядите. Конфигурация указана в названии; ОС уточняйте при заказе.'],
    care: ['ეკრანი გაწმინდეთ მშრალი მიკროფიბრით. არ დახუროთ სახურავი კლავიატურაზე დატოვებული საგნით. ' + C_ELEC[0], 'Clean the screen with dry microfibre. Do not close the lid on objects left on the keyboard.', 'Экран протирайте сухой микрофиброй. Не закрывайте крышку с предметами на клавиатуре.'],
    safety: ['გამოიყენეთ მხოლოდ ორიგინალი დამტენი; ვენტილაციის ხვრელები არ გადაფაროთ (არ დადოთ ლოგინზე/ბალიშზე).', 'Use only the original charger; do not block the vents (avoid beds/pillows).', 'Используйте оригинальное зарядное; не перекрывайте вентиляцию.'],
    note: ['გარანტია — მომსახურების პირობების მიხედვით.', 'Warranty per our terms of service.', 'Гарантия — согласно условиям обслуживания.']
});
DT('monitors,projectors', {
    lead: ['მონიტორი / პროექტორი სამუშაო ადგილისა და პრეზენტაციებისთვის.', 'Monitor / projector for workstations and presentations.', 'Монитор / проектор для рабочего места и презентаций.'],
    purpose: ['საოფისე სამუშაო, ცხრილები, დიზაინი, თამაშები, შეხვედრები და ტრენინგები.', 'Office work, spreadsheets, design, gaming, meetings and trainings.', 'Офисная работа, дизайн, игры, совещания.'],
    usage: ['დაუკავშირეთ HDMI ან DisplayPort კაბელით, ჩართეთ და კომპიუტერში აირჩიეთ ეკრანის რეკომენდებული გარჩევადობა. პროექტორი განათავსეთ ეკრანის პერპენდიკულარულად და გაასწორეთ ფოკუსი.', 'Connect via HDMI or DisplayPort, switch on and choose the recommended resolution. Place a projector square to the screen and adjust focus.', 'Подключите по HDMI/DisplayPort и выберите рекомендуемое разрешение. Проектор ставьте перпендикулярно экрану.'],
    care: ['ეკრანი / ლინზა გაწმინდეთ მშრალი მიკროფიბრით, სპირტის და აბრაზივის გარეშე.', 'Clean screen / lens with dry microfibre, no alcohol or abrasives.', 'Экран и линзу протирайте сухой микрофиброй.'],
    safety: ['არ შეხედოთ პროექტორის ლინზას ჩართულ მდგომარეობაში. ' + S_ELEC[0], 'Do not look into the projector lens while on. ' + S_ELEC[1], 'Не смотрите в объектив включённого проектора. ' + S_ELEC[2]],
    note: ['გარანტია — მომსახურების პირობების მიხედვით.', 'Warranty per our terms of service.', 'Гарантия — согласно условиям обслуживания.']
});
DT('cabels,begs', {
    lead: ['კაბელი / ადაპტერი / ჩანთა კომპიუტერული ტექნიკისთვის.', 'Cable / adapter / bag for computer equipment.', 'Кабель / адаптер / сумка для техники.'],
    purpose: ['მოწყობილობების დაკავშირება (USB, HDMI, ქსელის კაბელი), ლეპტოპის და პლანშეტის დაცვა გადატანისას.', 'Connecting devices (USB, HDMI, network), protecting laptops and tablets on the move.', 'Подключение устройств, защита ноутбука при переноске.'],
    usage: ['შეამოწმეთ შემაერთებლის ტიპი და სიგრძე. ჩანთის ზომა შეარჩიეთ ლეპტოპის ეკრანის დიაგონალის მიხედვით.', 'Check connector type and length. Choose bag size by the laptop’s screen size.', 'Проверьте тип разъёма и длину. Сумку подбирайте по диагонали.'],
    care: ['კაბელი არ მოღუნოთ მკვეთრად და არ მოქაჩოთ სადენით — ამოიღეთ შტეკერით.', 'Avoid sharp bends; unplug by the connector, not the cord.', 'Не перегибайте кабель; вынимайте за штекер.']
});

// ================= ელ. ენერგია =================
DT('ups', {
    lead: ['უწყვეტი კვების წყარო (UPS) — დენის გათიშვისა და ძაბვის ცვალებადობისგან დაცვა.', 'Uninterruptible power supply (UPS) — protection from outages and voltage swings.', 'ИБП — защита от отключений и перепадов напряжения.'],
    purpose: ['კომპიუტერი, სერვერი, როუტერი, სალარო, ვიდეოთვალთვალის სისტემა — მუშაობის გაგრძელება და ფაილების უსაფრთხოდ შენახვა გათიშვისას.', 'PCs, servers, routers, POS, CCTV — keep running and save work safely during outages.', 'ПК, сервер, роутер, касса, видеонаблюдение — работа при отключении.'],
    usage: ['პირველ გამოყენებამდე დატენეთ 6–8 საათი. მიუერთეთ მხოლოდ ის ტექნიკა, რომლის ჯამური სიმძლავრე UPS-ის W მაჩვენებელს არ აღემატება. არ მიუერთოთ პრინტერი ან გამათბობელი.', 'Charge 6–8 hours before first use. Connect only devices whose total load stays below the UPS watt rating. Do not connect laser printers or heaters.', 'Перед первым использованием зарядите 6–8 часов. Не превышайте мощность в ваттах; не подключайте лазерные принтеры и обогреватели.'],
    care: ['განათავსეთ ვენტილირებად, მშრალ ადგილას. აკუმულატორი საშუალოდ 2–4 წელში საჭიროებს გამოცვლას.', 'Place in a ventilated, dry spot. The battery typically needs replacing every 2–4 years.', 'Устанавливайте в сухом проветриваемом месте. Батарею меняют раз в 2–4 года.'],
    safety: S_ELEC,
    note: ['გარანტია — მომსახურების პირობების მიხედვით.', 'Warranty per our terms of service.', 'Гарантия — согласно условиям обслуживания.']
});
DT('external_chargers', {
    lead: ['პორტატული დამტენი (Power Bank) ტელეფონის, პლანშეტის და სხვა მოწყობილობებისთვის.', 'Power bank for phones, tablets and other devices.', 'Внешний аккумулятор для телефонов и планшетов.'],
    purpose: ['მოწყობილობის დატენვა გზაში, შეხვედრებზე, მოგზაურობისას — როცა როზეტი ხელმისაწვდომი არ არის.', 'Charging on the go, at meetings and when travelling — when no outlet is around.', 'Зарядка в дороге и поездках, когда нет розетки.'],
    usage: ['პირველ გამოყენებამდე დატენეთ სრულად. მოწყობილობა დააკავშირეთ შესაბამისი კაბელით (USB-C / USB-A); სწრაფი დატენვა მუშაობს, თუ ტელეფონიც უჭერს მხარს.', 'Fully charge before first use. Connect with the right cable (USB-C / USB-A); fast charging works if your phone supports it.', 'Перед первым использованием полностью зарядите. Быстрая зарядка работает, если её поддерживает телефон.'],
    care: ['შეინახეთ 20–50% დამუხტვით, თუ დიდხანს არ იყენებთ; დაიცავით სიცხისა და დარტყმისგან.', 'Store at 20–50% charge if unused for long; protect from heat and impact.', 'Храните заряженным на 20–50%; берегите от жары и ударов.'],
    safety: ['არ გახსნათ და არ დატოვოთ მზეზე ან მანქანაში სიცხეში. გაბერილი კორპუსის შემთხვევაში შეწყვიტეთ გამოყენება. ავიაბარგში მხოლოდ ხელბარგით.', 'Do not open or leave in sun or a hot car. Stop using if the case swells. Carry-on luggage only when flying.', 'Не вскрывайте, не оставляйте на солнце. При вздутии прекратите использование. В самолёт — только в ручной клади.']
});
DT('power_strip', {
    lead: ['დამაგრძელებელი / ქსელის ფილტრი რამდენიმე მოწყობილობის უსაფრთხოდ ჩასართავად.', 'Power strip / surge protector for safely connecting several devices.', 'Удлинитель / сетевой фильтр для нескольких устройств.'],
    purpose: ['კომპიუტერი, მონიტორი, როუტერი, სერვერის კარადა — ძაბვის ნახტომებისგან დაცვა.', 'PCs, monitors, routers, server racks — protection from surges.', 'ПК, мониторы, роутеры, серверные стойки — защита от скачков.'],
    usage: ['ჯამური დატვირთვა არ უნდა აღემატებოდეს მითითებულ დენს (მაგ. 10A ≈ 2200 W). არ ჩართოთ ერთი დამაგრძელებელი მეორეში.', 'Total load must stay below the rated current (e.g. 10A ≈ 2200 W). Do not daisy-chain strips.', 'Нагрузка не должна превышать номинал (10A ≈ 2200 Вт). Не включайте удлинитель в удлинитель.'],
    safety: S_ELEC
});

// ================= ქსელური ტექნიკა =================
DT('net_routers,net_mesh,net_extenders,net_access_points,net_adapters,net_switches,net_ip_phones', {
    lead: ['ქსელური მოწყობილობა სტაბილური ინტერნეტისა და ლოკალური ქსელისთვის.', 'Networking device for stable internet and local networks.', 'Сетевое оборудование для стабильного интернета и локальной сети.'],
    purpose: ['ოფისი, სახლი, სასტუმრო, მაღაზია — Wi-Fi დაფარვა, კაბელური კავშირი, IP ტელეფონია.', 'Offices, homes, hotels, shops — Wi-Fi coverage, wired links, IP telephony.', 'Офис, дом, отель, магазин — покрытие Wi-Fi, проводная сеть, IP-телефония.'],
    usage: ['დააკავშირეთ პროვაიდერის მოდემს / ქსელს ქსელის კაბელით და გამართეთ მწარმოებლის აპლიკაციით (მაგ. TP-Link Tether / Deco / Omada) ან ბრაუზერით. როუტერი/წერტილი განათავსეთ ცენტრში, მაღლა, ლითონის ზედაპირებისგან მოშორებით.', 'Connect to the ISP modem / network with an Ethernet cable and set up via the maker’s app (e.g. TP-Link Tether / Deco / Omada) or browser. Place the router/AP centrally, high up, away from metal surfaces.', 'Подключите к модему кабелем и настройте через приложение производителя или браузер. Ставьте роутер в центре, повыше, вдали от металла.'],
    care: ['განაახლეთ firmware და შეცვალეთ ქარხნული პაროლი. ' + C_ELEC[0], 'Update the firmware and change the default password. ' + C_ELEC[1], 'Обновляйте прошивку и смените заводской пароль. ' + C_ELEC[2]],
    safety: S_ELEC,
    note: ['გარანტია — მომსახურების პირობების მიხედვით.', 'Warranty per our terms of service.', 'Гарантия — согласно условиям обслуживания.']
});

// ================= ჭკვიანი სახლი =================
DT('cctv_cameras,cctv_nvr,smart_cameras,smart_doorbells', {
    lead: ['ვიდეოთვალთვალის მოწყობილობა სახლის, ოფისისა და ობიექტის დასაცავად.', 'Video surveillance device to protect homes, offices and sites.', 'Устройство видеонаблюдения для дома, офиса и объектов.'],
    purpose: ['ტერიტორიის მონიტორინგი, ჩანაწერები, მოძრაობის შეტყობინებები ტელეფონზე, სტუმრის დანახვა და ლაპარაკი (ზარი).', 'Monitoring, recording, motion alerts on your phone, seeing and talking to visitors (doorbell).', 'Наблюдение, запись, уведомления о движении, общение с гостями.'],
    usage: ['დააყენეთ მწარმოებლის აპლიკაცია (მაგ. Tapo / VIGI), დაამატეთ მოწყობილობა QR კოდით და დაუკავშირეთ Wi-Fi-ს ან PoE ქსელს. ჩანაწერისთვის გამოიყენეთ microSD ბარათი, NVR ან ღრუბელი.', 'Install the maker’s app (e.g. Tapo / VIGI), add the device by QR code and connect to Wi-Fi or PoE. Record to microSD, an NVR or the cloud.', 'Установите приложение (Tapo / VIGI), добавьте по QR-коду, подключите к Wi-Fi или PoE. Запись — на microSD, NVR или в облако.'],
    care: ['ლინზა გაწმინდეთ რბილი ქსოვილით; გარე კამერისთვის შეამოწმეთ, რომ კაბელის შეერთება ტენისგან დაცულია.', 'Wipe the lens with a soft cloth; for outdoor cameras make sure cable joints are weatherproofed.', 'Протирайте объектив; у уличных камер защитите соединения от влаги.'],
    safety: ['დააყენეთ ძლიერი პაროლი და ორფაქტორიანი ავტორიზაცია. ჩაწერისას დაიცავით სხვისი პირადი ცხოვრების ხელშეუხებლობის კანონმდებლობა.', 'Set a strong password and two-factor login. Respect privacy laws when recording others.', 'Установите надёжный пароль и 2FA. Соблюдайте законы о частной жизни.'],
    note: ['გარანტია — მომსახურების პირობების მიხედვით.', 'Warranty per our terms of service.', 'Гарантия — согласно условиям обслуживания.']
});
DT('smart_lights,smart_plugs,smart_sensors', {
    lead: ['ჭკვიანი სახლის მოწყობილობა ტელეფონიდან სამართავად.', 'Smart-home device controlled from your phone.', 'Устройство умного дома с управлением со смартфона.'],
    purpose: ['განათების და ტექნიკის დისტანციური მართვა, განრიგი, ავტომატიზაცია, კარის/მოძრაობის/ტემპერატურის სენსორები.', 'Remote control of lights and appliances, schedules, automations, door/motion/temperature sensors.', 'Удалённое управление светом и техникой, расписания, датчики.'],
    usage: ['დააყენეთ მწარმოებლის აპლიკაცია (მაგ. Tapo), დაამატეთ მოწყობილობა და დაუკავშირეთ 2.4 GHz Wi-Fi-ს ან ჰაბს (სენსორებისთვის საჭიროა ჰაბი, თუ ეს მითითებულია).', 'Install the maker’s app (e.g. Tapo), add the device and connect to 2.4 GHz Wi-Fi or a hub (sensors may require a hub).', 'Установите приложение (Tapo), подключите к Wi-Fi 2.4 ГГц или хабу (датчикам может требоваться хаб).'],
    care: C_ELEC,
    safety: ['ჭკვიან როზეტზე არ ჩართოთ მითითებულზე მძლავრი ტექნიკა. ' + S_ELEC[0], 'Do not plug appliances above the rated load into smart plugs. ' + S_ELEC[1], 'Не превышайте допустимую нагрузку умной розетки. ' + S_ELEC[2]]
});
DT('robot_vacuums,robot_vacuum_acc', {
    lead: ['რობოტი-მტვერსასრუტი / აქსესუარი ავტომატური დასუფთავებისთვის.', 'Robot vacuum / accessories for automatic cleaning.', 'Робот-пылесос / аксессуары для автоматической уборки.'],
    purpose: ['იატაკის რეგულარული დასუფთავება ბინაში და ოფისში, განრიგით, აპლიკაციიდან.', 'Regular floor cleaning at home or office, on a schedule, from the app.', 'Регулярная уборка полов по расписанию из приложения.'],
    usage: ['პირველ გაშვებამდე სრულად დატენეთ, ბაზა დადგით კედელთან, გვერდებზე ~0.5 მ თავისუფალი ადგილით. აპლიკაციაში შექმენით ბინის რუკა. აქსესუარები (ფილტრი, ჯაგრისი, ტილო) შეარჩიეთ მოდელის მიხედვით.', 'Fully charge before first run, place the dock against a wall with ~0.5 m clearance. Build a map in the app. Choose accessories (filter, brush, mop) by model.', 'Перед первым запуском зарядите, док ставьте у стены с отступом ~0,5 м. Аксессуары подбирайте по модели.'],
    care: ['ყოველი 1–2 დასუფთავების შემდეგ დააცარიელეთ ურნა, გაწმინდეთ ჯაგრისები თმისგან; ფილტრი შეცვალეთ 2–3 თვეში.', 'Empty the bin after every 1–2 runs and remove hair from brushes; replace the filter every 2–3 months.', 'Опорожняйте контейнер, чистите щётки; фильтр меняйте раз в 2–3 месяца.'],
    safety: ['დასუფთავებამდე აიღეთ იატაკიდან სადენები და წვრილი ნივთები.', 'Pick up cables and small items from the floor before cleaning.', 'Перед уборкой уберите с пола провода и мелочи.']
});
// GLTrade — აღწერის ტექსტები (ნაწილი 2: სამეურნეო, კვება, ჰორეკა, ახალი წელი, სამედიცინო)
const S_CHEM = ['შეინახეთ ბავშვებისა და შინაური ცხოველებისთვის მიუწვდომელ ადგილას. იმუშავეთ ხელთათმანით; თვალში მოხვედრისას დაუყოვნებლივ ჩამოიბანეთ უხვი წყლით, საჭიროების შემთხვევაში მიმართეთ ექიმს. არ შეურიოთ სხვა საწმენდ საშუალებებს.', 'Keep away from children and pets. Wear gloves; if it gets in eyes rinse immediately with plenty of water and seek medical advice if needed. Do not mix with other cleaners.', 'Храните в недоступном для детей и животных месте. Работайте в перчатках; при попадании в глаза промойте водой, при необходимости обратитесь к врачу. Не смешивайте с другими средствами.'];
const C_CHEM = ['შეინახეთ მჭიდროდ დახურულ ორიგინალ შეფუთვაში, მშრალ ადგილას, +5…+25°C ტემპერატურაზე, საკვები პროდუქტებისგან განცალკევებით. ვარგისიანობა — იხ. შეფუთვაზე.', 'Keep tightly closed in the original container in a dry place at +5…+25°C, away from food. Shelf life — see packaging.', 'Храните в закрытой оригинальной упаковке в сухом месте при +5…+25°C, отдельно от продуктов. Срок годности — см. упаковку.'];
const C_FOOD = ['შეინახეთ მშრალ, გრილ ადგილას, მჭიდროდ დახურულ შეფუთვაში. ვარგისიანობის ვადა — იხ. შეფუთვაზე.', 'Keep tightly closed in a cool, dry place. Best before — see packaging.', 'Храните в сухом прохладном месте в закрытой упаковке. Срок годности — см. упаковку.'];
const C_DISH = ['დასაშვებია ჭურჭლის სარეცხ მანქანაში რეცხვა (თუ მწარმოებელი სხვაგვარად არ უთითებს). მოერიდეთ ტემპერატურის მკვეთრ ცვლილებას და აბრაზიულ ღრუბელს.', 'Dishwasher-safe unless the maker states otherwise. Avoid sudden temperature changes and abrasive sponges.', 'Можно мыть в посудомоечной машине (если не указано иное). Избегайте резких перепадов температуры и абразивов.'];
const C_STEEL = ['გარეცხეთ თბილი წყლით და ჭურჭლის სარეცხი საშუალებით, შემდეგ მშრალად გაწმინდეთ — ასე ზედაპირზე ლაქები არ რჩება. არ გამოიყენოთ ქლორიანი საშუალებები და ლითონის ღრუბელი.', 'Wash with warm water and detergent, then wipe dry to prevent water spots. Avoid chlorine products and steel wool.', 'Мойте тёплой водой со средством и вытирайте насухо. Не используйте хлор и металлические губки.'];
const S_GLASS = ['მინა და ფაიფური არ დაუშვათ ტემპერატურის მკვეთრ ცვლილებას (ცხელი → ცივი). დაბზარული ჭურჭელი აღარ გამოიყენოთ.', 'Do not expose glass or porcelain to sudden temperature changes (hot → cold). Do not use chipped or cracked items.', 'Не подвергайте стекло и фарфор резким перепадам температуры. Не используйте посуду со сколами.'];
const S_MED = ['გამოიყენეთ თანდართული ინსტრუქციის შესაბამისად. პროდუქტი არ ცვლის ექიმის კონსულტაციას — მკურნალობასთან დაკავშირებულ საკითხებზე მიმართეთ ექიმს.', 'Use according to the enclosed instructions. This product does not replace medical advice — consult a doctor about treatment.', 'Используйте согласно инструкции. Не заменяет консультацию врача.'];
const S_ALC = ['ალკოჰოლური სასმელი. იყიდება მხოლოდ 18 წელს გადაცილებულ პირებზე. ჭარბი მოხმარება საზიანოა ჯანმრთელობისთვის.', 'Alcoholic beverage. Sold only to persons over 18. Excessive drinking is harmful to health.', 'Алкогольный напиток. Продаётся лицам старше 18 лет. Чрезмерное употребление вредит здоровью.'];
const S_NY_EL = ['მხოლოდ შიდა გამოყენებისთვის, თუ სხვა არ არის მითითებული. ჩართული სანათი არ დატოვოთ უყურადღებოდ, არ მიიტანოთ წყალთან და ადვილად აალებად მასალასთან; ნათურის გამოცვლამდე გამორთეთ ქსელიდან.', 'Indoor use only unless stated otherwise. Do not leave switched on unattended, keep away from water and flammable materials; unplug before changing bulbs.', 'Только для помещений, если не указано иное. Не оставляйте включённым без присмотра, держите вдали от воды и горючих материалов.'];
const S_SMALL = ['შეიცავს წვრილ ნაწილებს — არ არის განკუთვნილი 3 წლამდე ბავშვებისთვის.', 'Contains small parts — not suitable for children under 3.', 'Содержит мелкие детали — не для детей до 3 лет.'];

// ================= სამეურნეო საქონელი (ქიმია) =================
const CHEM = (lead, purpose, usage) => ({ lead, purpose, usage, care: C_CHEM, safety: S_CHEM });
DT('universal', CHEM(
    ['უნივერსალური საწმენდი საშუალება სახლისა და ოფისის სხვადასხვა ზედაპირისთვის.', 'All-purpose cleaner for many surfaces at home and in the office.', 'Универсальное чистящее средство для разных поверхностей.'],
    ['მაგიდები, კარები, ფანჯრის რაფები, პლასტიკი, კაფელი, სამზარეულოს და აბაზანის ზედაპირები — ყოველდღიური ჭუჭყი და ცხიმის კვალი.', 'Tables, doors, sills, plastic, tiles, kitchen and bathroom surfaces — everyday dirt and grease marks.', 'Столы, двери, подоконники, пластик, плитка — повседневные загрязнения и следы жира.'],
    ['შეასხურეთ ან დაასხით ტილოზე, გადაწმინდეთ ზედაპირი და საჭიროების შემთხვევაში ჩამოიბანეთ წყლით. მგრძნობიარე ზედაპირზე ჯერ შეუმჩნეველ ადგილზე გამოსცადეთ.', 'Spray or apply to a cloth, wipe the surface and rinse with water if needed. Test on a hidden spot first on delicate surfaces.', 'Нанесите на поверхность или ткань, протрите, при необходимости смойте водой. Сначала проверьте на незаметном участке.']));
DT('kitchen', CHEM(
    ['სამზარეულოს საწმენდი საშუალება ცხიმის, ნამწვისა და ჭვარტლის მოსაშორებლად.', 'Kitchen cleaner that removes grease, burnt-on residue and soot.', 'Средство для кухни: удаляет жир, нагар и копоть.'],
    ['გაზქურა, ღუმელი, გამწოვი, მიკროტალღური, ქვაბები და ტაფები, კაფელი სამზარეულოში.', 'Hobs, ovens, extractor hoods, microwaves, pots and pans, kitchen tiles.', 'Плиты, духовки, вытяжки, СВЧ, кастрюли, кухонная плитка.'],
    ['შეასხურეთ დაბინძურებულ ზედაპირზე, დააყოვნეთ 1–5 წუთი (ძლიერი ჭუჭყისას — მეტი), გადაწმინდეთ ღრუბლით და კარგად ჩამოიბანეთ წყლით. არ გამოიყენოთ ცხელ ზედაპირზე, ალუმინსა და შეღებილ ზედაპირზე.', 'Spray on, leave 1–5 minutes (longer for heavy soiling), wipe with a sponge and rinse well. Do not use on hot, aluminium or painted surfaces.', 'Нанесите, оставьте на 1–5 минут, протрите губкой и тщательно смойте. Не применяйте на горячих, алюминиевых и окрашенных поверхностях.']));
DT('bathroom', CHEM(
    ['აბაზანისა და სველი წერტილების საწმენდი საშუალება კირქვის, ჟანგისა და ჭუჭყის მოსაშორებლად.', 'Bathroom cleaner for limescale, rust and dirt.', 'Средство для ванной: удаляет известковый налёт, ржавчину и грязь.'],
    ['აბაზანა, ნიჟარა, უნიტაზი, შხაპის კაბინა, ონკანები, კაფელი.', 'Baths, sinks, toilets, shower cabins, taps, tiles.', 'Ванны, раковины, унитазы, душевые, смесители, плитка.'],
    ['დაიტანეთ ზედაპირზე, დააყოვნეთ რამდენიმე წუთი, გადაწმინდეთ ჯაგრისით/ღრუბლით და ჩამოიბანეთ უხვი წყლით. არ გამოიყენოთ მარმარილოზე და ემალის დაზიანებულ ზედაპირზე, თუ შეფუთვაზე სხვა არ წერია.', 'Apply, leave a few minutes, scrub with a brush/sponge and rinse with plenty of water. Avoid marble and damaged enamel unless the label says otherwise.', 'Нанесите, подождите несколько минут, почистите щёткой и смойте. Не используйте на мраморе, если не указано иное.']));
DT('glass', CHEM(
    ['მინისა და სარკის საწმენდი ხსნარი — ზოლების გარეშე.', 'Glass and mirror cleaner — streak-free.', 'Средство для стёкол и зеркал без разводов.'],
    ['ფანჯრები, სარკეები, მინის კარები და თაროები, ვიტრინები, მანქანის მინები.', 'Windows, mirrors, glass doors and shelves, shop windows, car glass.', 'Окна, зеркала, стеклянные двери, витрины.'],
    ['შეასხურეთ მინაზე 20–25 სმ მანძილიდან და მაშინვე გადაწმინდეთ მშრალი მიკროფიბრით ან ქაღალდის ხელსახოცით. არ გამოიყენოთ მზის პირდაპირ სხივებზე გაცხელებულ მინაზე.', 'Spray from 20–25 cm and wipe at once with dry microfibre or paper towel. Do not use on glass heated by direct sun.', 'Распылите с 20–25 см и сразу протрите сухой микрофиброй. Не используйте на нагретом солнцем стекле.']));
DT('floor_cleaners', CHEM(
    ['იატაკის სარეცხი ხსნარი ყოველდღიური და გენერალური დასუფთავებისთვის.', 'Floor cleaner for daily and deep cleaning.', 'Средство для мытья полов.'],
    ['კაფელი, ლამინატი, ლინოლეუმი, ქვა და სხვა მყარი იატაკი სახლში, ოფისში, სასტუმროში.', 'Tile, laminate, linoleum, stone and other hard floors at home, office or hotel.', 'Плитка, ламинат, линолеум, камень и другие твёрдые полы.'],
    ['გახსენით წყალში შეფუთვაზე მითითებული პროპორციით (ჩვეულებრივ 50–100 მლ 5 ლ წყალზე), გარეცხეთ იატაკი; ჩამობანა საჭირო არ არის. ლამინატზე გამოიყენეთ კარგად გაწურული ტილო.', 'Dilute in water as stated on the label (typically 50–100 ml per 5 L), mop the floor; no rinsing needed. Use a well-wrung mop on laminate.', 'Разведите по инструкции (обычно 50–100 мл на 5 л воды), вымойте пол; смывать не нужно.']));
DT('furniture', CHEM(
    ['ავეჯისა და რბილი ზედაპირების მოსავლელი საშუალება.', 'Care product for furniture and soft surfaces.', 'Средство по уходу за мебелью и мягкими поверхностями.'],
    ['ხის ავეჯი, ლამინირებული ზედაპირები, ხალიჩები, ხალიჩა-ფენილი და რბილი ავეჯი (შეფუთვაზე მითითებულის მიხედვით).', 'Wooden furniture, laminated surfaces, carpets and upholstery (as stated on the label).', 'Деревянная мебель, ламинат, ковры и мягкая мебель (по указанию на этикетке).'],
    ['ჯერ გამოსცადეთ შეუმჩნეველ ადგილზე. დაიტანეთ ტილოზე ან ზედაპირზე, გადაწმინდეთ ბოჭკოს მიმართულებით; ხალიჩის საწმენდი გახსენით წყალში ინსტრუქციის მიხედვით.', 'Test on a hidden spot first. Apply to a cloth or surface and wipe with the grain; dilute carpet cleaner as instructed.', 'Проверьте на незаметном участке. Наносите на ткань и протирайте по волокнам; средство для ковров разводите по инструкции.']));
DT('air', CHEM(
    ['სუნის ჩამხშობი / ჰაერის არომატიზატორი სასიამოვნო გარემოსთვის.', 'Odour neutraliser / air freshener for a pleasant atmosphere.', 'Нейтрализатор запаха / освежитель воздуха.'],
    ['საპირფარეშო, ოფისი, მიმღები, სასტუმროს ნომერი, მანქანა.', 'Restrooms, offices, reception areas, hotel rooms, cars.', 'Санузлы, офисы, холлы, номера отелей, автомобили.'],
    ['შეასხურეთ ჰაერში ან ქსოვილზე (ავეჯი, ფარდა), არა ადამიანისკენ და საკვებზე. აუცილებლობისას გაანიავეთ ოთახი.', 'Spray into the air or onto fabrics (upholstery, curtains), not at people or food. Ventilate if necessary.', 'Распыляйте в воздух или на ткань, не на людей и продукты.']));
DT('disinfect', CHEM(
    ['სადეზინფექციო საშუალება ზედაპირებისა და ხელების ჰიგიენისთვის.', 'Disinfectant for surface and hand hygiene.', 'Дезинфицирующее средство для поверхностей и рук.'],
    ['ოფისი, კლინიკა, სილამაზის სალონი, რესტორანი, სკოლა — ზედაპირები, ინვენტარი, ხელები (თუ ამას შეფუთვა უთითებს).', 'Offices, clinics, salons, restaurants, schools — surfaces, equipment, hands (where the label permits).', 'Офисы, клиники, салоны, рестораны, школы — поверхности, инвентарь, руки (если указано).'],
    ['გამოიყენეთ შეფუთვაზე მითითებული კონცენტრაციითა და ექსპოზიციის დროით. კონცენტრატი წინასწარ გახსენით წყალში.', 'Use at the concentration and contact time stated on the label. Dilute concentrates in water first.', 'Используйте в концентрации и с экспозицией по этикетке. Концентрат разводите водой.']));
DT('stain_remover,laundry', CHEM(
    ['ლაქების ამომყვანი / სარეცხი საშუალება ქსოვილის მოსავლელად.', 'Stain remover / laundry product for fabric care.', 'Пятновыводитель / средство для стирки.'],
    ['ხელით და მანქანით რეცხვა, რთული ლაქები (ჟანგი, ცხიმი, ყავა, ღვინო), თეთრეულის დარბილება და სასიამოვნო სურნელი.', 'Hand and machine wash, tough stains (rust, grease, coffee, wine), softening and fresh scent.', 'Ручная и машинная стирка, сложные пятна, смягчение белья.'],
    ['ლაქის ამომყვანი დაიტანეთ ლაქაზე, დააყოვნეთ ინსტრუქციით და გარეცხეთ. კონდიციონერი ჩაასხით სარეცხი მანქანის შესაბამის განყოფილებაში. ფერადზე ჯერ გამოსცადეთ შეუმჩნეველ ადგილზე.', 'Apply stain remover to the stain, leave as directed and wash. Pour softener into the machine’s softener compartment. Test on a hidden spot of coloured fabric first.', 'Нанесите на пятно, выдержите по инструкции и постирайте. Кондиционер заливайте в отсек. На цветном сначала проверьте.']));
DT('dish,dishwasher', CHEM(
    ['ჭურჭლის სარეცხი საშუალება — ხელით ან ჭურჭლის სარეცხი მანქანისთვის.', 'Dishwashing product — by hand or for dishwashers.', 'Средство для мытья посуды — вручную или в посудомоечной машине.'],
    ['თეფშები, ჭიქები, დანა-ჩანგალი, ქვაბები — ცხიმისა და საკვების ნარჩენების მოშორება სახლში, ოფისში, რესტორანში.', 'Plates, glasses, cutlery, pots — removes grease and food residue at home, office or restaurant.', 'Тарелки, бокалы, приборы, кастрюли — удаляет жир и остатки пищи.'],
    ['ხელით: რამდენიმე წვეთი ნესტიან ღრუბელზე ან წყალში, შემდეგ კარგად ჩამოავლეთ. მანქანისთვის: ტაბლეტი/გელი მოათავსეთ სარეცხის განყოფილებაში; არ გამოიყენოთ ხელის სარეცხი გელი მანქანაში.', 'By hand: a few drops on a wet sponge or in water, then rinse well. Machine: place the tablet/gel in the detergent compartment; never put hand dish gel in a dishwasher.', 'Вручную: несколько капель на губку, затем ополосните. Для машины: таблетку/гель в отсек; не заливайте ручное средство в машину.']));
DT('renovation,sewer_cleaning_agents', CHEM(
    ['პროფესიული საწმენდი საშუალება რთული დაბინძურებისთვის.', 'Professional cleaner for tough soiling.', 'Профессиональное средство для сложных загрязнений.'],
    ['რემონტის შემდეგ ცემენტისა და კირის ნაშთები; კანალიზაციის მილების გაჭედვის მოშორება (ცხიმი, თმა, საკვების ნარჩენები).', 'Cement and lime residue after renovation; unblocking drains (grease, hair, food residue).', 'Остатки цемента после ремонта; прочистка канализации.'],
    ['დაიცავით შეფუთვაზე მითითებული დოზა და დაყოვნების დრო. მილის საწმენდი ჩაასხით ჩასადინარში, დააყოვნეთ და ჩარეცხეთ ცხელი წყლით. იმუშავეთ ვენტილირებად სივრცეში.', 'Follow the label dose and contact time. Pour drain gel into the drain, wait, then flush with hot water. Work in a ventilated area.', 'Соблюдайте дозировку и время. Гель залейте в слив, подождите и промойте горячей водой. Проветривайте.']));
DT('soap', {
    lead: ['თხევადი საპონი ხელების ყოველდღიური ჰიგიენისთვის.', 'Liquid soap for everyday hand hygiene.', 'Жидкое мыло для ежедневной гигиены рук.'],
    purpose: ['ოფისი, სასტუმრო, რესტორანი, სკოლა, სახლი — დისპენსერში ჩასასხმელად.', 'Offices, hotels, restaurants, schools, homes — for refilling dispensers.', 'Офисы, отели, рестораны, школы — для заправки дозаторов.'],
    usage: ['დაიტანეთ სველ ხელებზე, დაასაპნეთ 20–30 წამი და ჩამოიბანეთ წყლით. დიდი შეფუთვიდან ჩაასხით სუფთა დისპენსერში.', 'Apply to wet hands, lather 20–30 seconds and rinse. Refill clean dispensers from the large container.', 'Нанесите на влажные руки, вспеньте 20–30 секунд и смойте.'],
    care: C_CHEM,
    safety: ['მხოლოდ გარეგანი გამოყენებისთვის. თვალში მოხვედრისას ჩამოიბანეთ წყლით. ' + S_KIDS[0], 'For external use only. If in eyes, rinse with water. ' + S_KIDS[1], 'Только для наружного применения. ' + S_KIDS[2]]
});
DT('toilet_paper,paper_napkins', {
    lead: ['ჰიგიენური ქაღალდის პროდუქცია სახლისა და ბიზნესისთვის.', 'Hygiene paper products for home and business.', 'Гигиеническая бумажная продукция для дома и бизнеса.'],
    purpose: ['საპირფარეშო, სამზარეულო, ოფისი, რესტორანი, სასტუმრო — ხელების და ზედაპირების გამშრალება, ჰიგიენა.', 'Restrooms, kitchens, offices, restaurants, hotels — drying hands and surfaces, hygiene.', 'Санузлы, кухни, офисы, рестораны — гигиена и вытирание.'],
    usage: ['დისპენსერისთვის შეარჩიეთ შესაბამისი ტიპი (რულონი, Z/V დაკეცვა, ჯამბო). ტუალეტის ქაღალდი იხსნება წყალში — ხელსახოცი და ქაღალდის პირსახოცი უნიტაზში არ ჩააგდოთ.', 'Choose the type that fits your dispenser (roll, Z/V-fold, jumbo). Toilet paper dissolves in water — do not flush napkins or paper towels.', 'Подбирайте тип под диспенсер. Салфетки и полотенца не бросайте в унитаз.'],
    care: ['შეინახეთ მშრალ ადგილას, იატაკიდან აწეულ თაროზე.', 'Keep in a dry place on a shelf off the floor.', 'Храните в сухом месте на полке.']
});
DT('paper_dispensers,soap_dispensers,toilet_paper_dispensers', {
    lead: ['დისპენსერი სველი წერტილებისა და სამზარეულოსთვის.', 'Dispenser for restrooms and kitchens.', 'Диспенсер для санузлов и кухонь.'],
    purpose: ['ქაღალდის პირსახოცის, ტუალეტის ქაღალდის ან თხევადი საპნის ჰიგიენური და ეკონომიური მიწოდება.', 'Hygienic, economical dispensing of paper towels, toilet paper or liquid soap.', 'Гигиеничная и экономная подача полотенец, бумаги или мыла.'],
    usage: ['დაამაგრეთ კედელზე თანდართული ხრახნებით სასურველ სიმაღლეზე. გახსენით გასაღებით, ჩადეთ შესაბამისი ზომის ქაღალდი ან ჩაასხით საპონი.', 'Mount on the wall with the supplied screws. Open with the key and load matching paper or pour in soap.', 'Закрепите на стене. Откройте ключом и заправьте бумагой или мылом.'],
    care: ['გაწმინდეთ ნესტიანი ქსოვილით და რბილი საშუალებით; საპნის დისპენსერი შევსებამდე ჩარეცხეთ.', 'Wipe with a damp cloth and mild cleaner; rinse soap dispensers before refilling.', 'Протирайте влажной тканью; дозатор мыла промывайте перед заправкой.']
});
DT('cleaning,floor_care,spong,buckets,ladders,trash_beg,security', {
    lead: ['დასუფთავების ინვენტარი სახლის, ოფისისა და ობიექტისთვის.', 'Cleaning equipment for home, office and commercial sites.', 'Инвентарь для уборки дома, в офисе и на объектах.'],
    purpose: ['იატაკისა და ზედაპირების წმენდა, მტვრის აწმენდა, ჭურჭლის რეცხვა, ნაგვის შეგროვება, სიმაღლეზე მუშაობა, გამაფრთხილებელი ნიშნები.', 'Floor and surface cleaning, dusting, dishwashing, waste collection, working at height, warning signs.', 'Мытьё полов и поверхностей, сбор мусора, работа на высоте, предупреждающие знаки.'],
    usage: ['მიკროფიბრის ტილო იყენებს წყალს და მინიმალურ საწმენდ საშუალებას. ნაგვის ტომარა შეარჩიეთ ურნის ლიტრაჟის მიხედვით. კიბე დადგით მხოლოდ სწორ, მყარ ზედაპირზე.', 'Microfibre cloths work with water and little detergent. Pick bin bags by bin volume. Use ladders only on flat, firm ground.', 'Микрофибра работает с водой и минимумом средства. Мешки подбирайте по объёму урны. Стремянку ставьте на ровную поверхность.'],
    care: ['ტილოები და ძაძები გარეცხეთ 40–60°C-ზე, კონდიციონერის გარეშე (მიკროფიბრა). გამოყენების შემდეგ ინვენტარი გააშრეთ.', 'Wash cloths and mop heads at 40–60°C without softener (microfibre). Dry equipment after use.', 'Стирайте тряпки при 40–60°C без кондиционера. Сушите инвентарь после работы.'],
    safety: ['კიბეზე ნუ გადააჭარბებთ დასაშვებ დატვირთვას და ნუ დადგებით ზედა საფეხურზე.', 'Do not exceed the ladder’s load rating or stand on the top step.', 'Не превышайте нагрузку стремянки и не вставайте на верхнюю ступень.']
});

// ================= სასტუმრო =================
DT('amenities', {
    lead: ['ერთჯერადი ჰიგიენური ნივთი სასტუმროს ნომრისთვის.', 'Disposable hotel room amenity.', 'Одноразовые гигиенические принадлежности для отелей.'],
    purpose: ['სასტუმრო, ჰოსტელი, გესთჰაუსი, სანატორიუმი — სტუმრის კომფორტი.', 'Hotels, hostels, guesthouses, resorts — guest comfort.', 'Отели, хостелы, гостевые дома — комфорт гостей.'],
    usage: ['განათავსეთ აბაზანაში ან ნომერში თითო სტუმარზე; ერთჯერადი გამოყენებისთვის.', 'Place in the bathroom or room per guest; single use.', 'Размещайте по одному на гостя; для одноразового использования.'],
    care: S_DRY
});
DT('steam_iron', {
    lead: ['Laurastar — პრემიუმ ორთქლის სისტემა ქსოვილის უნაკლო მოვლისთვის.', 'Laurastar — premium steam system for flawless fabric care.', 'Laurastar — премиальная паровая система для ухода за тканью.'],
    purpose: ['სახლი, სასტუმრო, ბუტიკი, ოფისი — ტანსაცმლის დაუთოება, ორთქლით გასწორება ჩამოკიდებულ მდგომარეობაში და ჰიგიენური დამუშავება.', 'Home, hotel, boutique, office — ironing, vertical steaming of hanging garments and hygienic refreshing.', 'Дом, отель, бутик — глажка, вертикальное отпаривание и освежение одежды.'],
    usage: ['ავზი შეავსეთ ონკანის ან ფილტრირებული წყლით (თუ მოდელს აქვს კირქვის ფილტრი, დისტილირებული არ არის საჭირო). გაახურეთ ინდიკატორის ანთებამდე და დაუთოეთ ქსოვილის ტიპის მიხედვით.', 'Fill with tap or filtered water (if the model has a scale filter, distilled water is not needed). Heat until the indicator lights and iron according to fabric type.', 'Заливайте водопроводную или фильтрованную воду. Дождитесь индикатора и гладьте по типу ткани.'],
    care: ['კირქვის ფილტრი/კარტრიჯი შეცვალეთ მწარმოებლის რეკომენდაციით. უთოს ძირი გაწმინდეთ რბილი ნესტიანი ქსოვილით, გაცივებულ მდგომარეობაში.', 'Replace the anti-scale filter/cartridge as recommended. Clean the soleplate with a soft damp cloth when cool.', 'Меняйте фильтр от накипи по рекомендации. Подошву протирайте мягкой влажной тканью в остывшем состоянии.'],
    safety: ['ორთქლი და ძირი ძალიან ცხელია — არ მიმართოთ ორთქლი ადამიანზე და ნუ დატოვებთ ჩართულს უყურადღებოდ. ' + S_ELEC[0], 'Steam and soleplate are very hot — never aim steam at people and do not leave on unattended. ' + S_ELEC[1], 'Пар и подошва очень горячие — не направляйте пар на людей. ' + S_ELEC[2]],
    note: ['გარანტია — მომსახურების პირობების მიხედვით.', 'Warranty per our terms of service.', 'Гарантия — согласно условиям обслуживания.']
});

// ================= საოფისე კვება =================
DT('coffe,disposable_coffee', {
    lead: ['ყავა ოფისისა და სახლისთვის.', 'Coffee for the office and home.', 'Кофе для офиса и дома.'],
    purpose: ['ყოველდღიური ყავის შესვენება, სტუმრების გამასპინძლება, საკონფერენციო ოთახი.', 'Everyday coffee breaks, hosting guests, meeting rooms.', 'Кофе-брейки, приём гостей, переговорные.'],
    usage: ['ხსნადი ყავა: 1–2 ჩაის კოვზი 150–200 მლ ცხელ (არა მდუღარე, ~80–90°C) წყალზე. ერთჯერადი პაკეტი: ჩაყარეთ ჭიქაში, დაასხით 150 მლ ცხელი წყალი და აურიეთ.', 'Instant: 1–2 teaspoons per 150–200 ml of hot (not boiling, ~80–90°C) water. Sachet: empty into a cup, add 150 ml hot water and stir.', 'Растворимый: 1–2 ч. л. на 150–200 мл горячей (не кипящей) воды. Пакетик: высыпьте, залейте 150 мл воды.'],
    care: ['გახსნის შემდეგ მჭიდროდ დახურეთ, მოერიდეთ ტენსა და სუნებს. ' + C_FOOD[0], 'Reseal tightly after opening; keep away from moisture and odours. ' + C_FOOD[1], 'После вскрытия плотно закрывайте. ' + C_FOOD[2]]
});
DT('tea,sugar', {
    lead: ['ჩაი / შაქარი საოფისე სამზარეულოსთვის.', 'Tea / sugar for the office kitchen.', 'Чай / сахар для офисной кухни.'],
    purpose: ['ყოველდღიური შესვენება, სტუმრების გამასპინძლება, ყავისა და ჩაის მომზადება.', 'Daily breaks, hosting guests, making tea and coffee.', 'Перерывы, приём гостей, приготовление чая и кофе.'],
    usage: ['შავი ჩაი: 1 ჩაის კოვზი / ჩაის პაკეტი ჭიქაზე, მდუღარე წყალი, დაყოვნება 3–5 წთ. მწვანე ჩაი: წყალი ~80°C, დაყოვნება 2–3 წთ.', 'Black tea: 1 teaspoon / bag per cup, boiling water, steep 3–5 min. Green tea: ~80°C water, 2–3 min.', 'Чёрный чай: 1 ч. л. на чашку, кипяток, 3–5 мин. Зелёный: ~80°C, 2–3 мин.'],
    care: C_FOOD
});
DT('chocolate', {
    lead: ['შოკოლადი — საჩუქრად, სტუმრების გასამასპინძლებლად და ოფისისთვის.', 'Chocolate — for gifts, hosting guests and the office.', 'Шоколад — для подарков, гостей и офиса.'],
    purpose: ['კორპორატიული და საახალწლო საჩუქრები, სასაჩუქრე კალათები, მიმღები, ყავის შესვენება.', 'Corporate and New Year gifts, gift baskets, reception, coffee breaks.', 'Корпоративные и новогодние подарки, корзины, кофе-брейки.'],
    care: ['შეინახეთ +15…+18°C-ზე, მშრალ ადგილას, მზისა და სუნებისგან მოშორებით (მაცივარში შენახვისას შეიძლება თეთრი ნადები გაჩნდეს).', 'Store at +15…+18°C in a dry place away from sun and odours (refrigeration can cause white bloom).', 'Храните при +15…+18°C вдали от солнца и запахов.'],
    safety: ['შეიძლება შეიცავდეს რძეს, თხილს და სხვა ალერგენებს — იხ. შემადგენლობა შეფუთვაზე.', 'May contain milk, nuts and other allergens — see ingredients on the pack.', 'Может содержать молоко, орехи и другие аллергены — см. состав.']
});
DT('coffee_machines,coffee_filter_machines,coffee_grinders,milk_frothers,coffee_brewers', {
    lead: ['ყავის აპარატი / აქსესუარი ოფისში, სახლსა და HoReCa-ში ხარისხიანი ყავისთვის.', 'Coffee machine / accessory for quality coffee at the office, home or HoReCa.', 'Кофемашина / аксессуар для качественного кофе.'],
    purpose: ['ესპრესო, კაპუჩინო, ლატე, ფილტრის ყავა — ახლად დაფქული მარცვლიდან (ავტომატური აპარატი) ან დაფქული ყავისგან.', 'Espresso, cappuccino, latte, filter coffee — from fresh beans (bean-to-cup) or ground coffee.', 'Эспрессо, капучино, латте, фильтр-кофе — из зерна или молотого кофе.'],
    usage: ['პირველ გამოყენებამდე გაატარეთ სუფთა წყლის ციკლი. ავზში ჩაასხით ცივი, სასურველია ფილტრირებული წყალი; მარცვლის კონტეინერში ჩაყარეთ მხოლოდ მარცვალი (არა დაფქული, თუ ამის ცალკე განყოფილება არ არის).', 'Run a clean-water cycle before first use. Fill the tank with cold, ideally filtered water; put only beans in the bean hopper (no ground coffee unless there is a separate chute).', 'Перед первым использованием прогоните цикл с чистой водой. Используйте холодную фильтрованную воду; в бункер — только зёрна.'],
    care: ['რეგულარულად ჩაატარეთ კირქვისგან გაწმენდა (Melitta Anticalc) და რძის სისტემის წმენდა; გამოცვალეთ წყლის ფილტრი ინსტრუქციის მიხედვით. დღიურად დააცარიელეთ ნალექის კონტეინერი.', 'Descale regularly (e.g. Melitta Anticalc) and clean the milk system; change the water filter as instructed. Empty the grounds container daily.', 'Регулярно удаляйте накипь и чистите молочную систему; меняйте фильтр. Ежедневно опорожняйте контейнер для жмыха.'],
    safety: ['ორთქლი, ცხელი წყალი და საქშენები ძალიან ცხელია. ' + S_ELEC[0], 'Steam, hot water and spouts are very hot. ' + S_ELEC[1], 'Пар и горячая вода — осторожно. ' + S_ELEC[2]],
    note: ['გარანტია — მომსახურების პირობების მიხედვით.', 'Warranty per our terms of service.', 'Гарантия — согласно условиям обслуживания.']
});
DT('coffee_care,coffee_filters,coffee_cups', {
    lead: ['ყავის აპარატის მოვლის საშუალება / ფილტრი / ჭიქა.', 'Coffee machine care product / filter / cup.', 'Средство ухода за кофемашиной / фильтр / чашка.'],
    purpose: ['აპარატის ხანგრძლივი და უპრობლემო მუშაობა, სუფთა გემო; ფილტრის ყავის მომზადება; ყავის სერვირება.', 'Long, trouble-free machine life and clean taste; brewing filter coffee; serving coffee.', 'Долгая работа машины и чистый вкус; фильтр-кофе; подача кофе.'],
    usage: ['კირქვის საწმენდი გამოიყენეთ აპარატის მენიუში „Descaling“ პროგრამით, დოზირება — შეფუთვაზე. ფილტრის ზომა შეარჩიეთ აპარატის მიხედვით (მაგ. 1×4). ორმაგკედლიანი ჭიქა სითბოს ინარჩუნებს და ხელს არ წვავს.', 'Run the descaler via the machine’s “Descaling” programme, dosage on the pack. Choose filter size by machine (e.g. 1×4). Double-walled glasses keep heat in and stay cool to touch.', 'Средство от накипи — через программу «Descaling». Фильтр — по размеру машины (1×4). Двойные стенки держат тепло.'],
    care: C_DISH,
    safety: ['კირქვის / რძის სისტემის საწმენდი მჟავე ან ტუტე ხსნარია — მოერიდეთ თვალებს. ' + S_KIDS[0], 'Descalers and milk-system cleaners are acidic/alkaline — avoid eyes. ' + S_KIDS[1], 'Средства для чистки — кислотные/щелочные, берегите глаза. ' + S_KIDS[2]]
});

// ================= ალკოჰოლური სასმელი =================
DT('wine', {
    lead: ['ქართული ღვინო ქართული ყურძნის ჯიშებიდან.', 'Georgian wine made from Georgian grape varieties.', 'Грузинское вино из грузинских сортов винограда.'],
    purpose: ['სადღესასწაულო სუფრა, საჩუქარი, კორპორატიული ღონისძიებები, რესტორნის ღვინის ბარათი.', 'Festive tables, gifts, corporate events, restaurant wine lists.', 'Праздничный стол, подарок, мероприятия, винная карта.'],
    usage: ['თეთრი ღვინო მიირთვით 10–12°C-ზე, წითელი — 16–18°C-ზე, ნახევრად ტკბილი — 8–10°C-ზე. გახსნილი ბოთლი დაახურეთ და შეინახეთ მაცივარში 2–3 დღე.', 'Serve white at 10–12°C, red at 16–18°C, semi-sweet at 8–10°C. Recork an opened bottle and keep refrigerated for 2–3 days.', 'Белое подавайте при 10–12°C, красное — 16–18°C, полусладкое — 8–10°C.'],
    care: ['შეინახეთ ბნელ, გრილ ადგილას (10–15°C), ბოთლი — ჰორიზონტალურად.', 'Store in a dark, cool place (10–15°C), bottles lying down.', 'Храните в тёмном прохладном месте, бутылку — горизонтально.'],
    safety: S_ALC
});
DT('sparkling_wine', {
    lead: ['ქართული ცქრიალა ღვინო სადღესასწაულო მომენტებისთვის.', 'Georgian sparkling wine for celebrations.', 'Грузинское игристое вино для праздников.'],
    purpose: ['ახალი წელი, დაბადების დღე, კორპორატიული წვეულება, საჩუქარი.', 'New Year, birthdays, corporate parties, gifts.', 'Новый год, дни рождения, корпоративы, подарок.'],
    usage: ['მიირთვით კარგად გაციებული, 6–8°C-ზე. გახსნისას ბოთლი დაიჭირეთ 45°-ით, საცობი — ხელით, ადამიანებისგან მოშორებით.', 'Serve well chilled at 6–8°C. Open holding the bottle at 45°, cork in hand, pointed away from people.', 'Подавайте охлаждённым до 6–8°C. Открывайте под углом 45°, придерживая пробку.'],
    care: ['შეინახეთ ბნელ, გრილ ადგილას, ტემპერატურის მკვეთრი ცვლილების გარეშე.', 'Store in a dark, cool place without sudden temperature changes.', 'Храните в тёмном прохладном месте.'],
    safety: S_ALC
});
DT('chacha,brandy', {
    lead: ['მაგარი ალკოჰოლური სასმელი — ქართული ჭაჭა / ბრენდი.', 'Strong spirit — Georgian chacha / brandy.', 'Крепкий напиток — грузинская чача / бренди.'],
    purpose: ['სადღესასწაულო სუფრა, დიჯესტივი, სასაჩუქრე ნაკრები.', 'Festive tables, digestif, gift sets.', 'Праздничный стол, дижестив, подарочные наборы.'],
    usage: ['ჭაჭა მიირთვით გაციებული (8–10°C), ბრენდი — ოთახის ტემპერატურაზე, ტიტას ფორმის ჭიქით.', 'Serve chacha chilled (8–10°C) and brandy at room temperature in a tulip glass.', 'Чачу подавайте охлаждённой, бренди — комнатной температуры.'],
    care: ['შეინახეთ ვერტიკალურად, ბნელ ადგილას, ოთახის ტემპერატურაზე.', 'Store upright in a dark place at room temperature.', 'Храните вертикально в тёмном месте.'],
    safety: S_ALC
});

// ================= ერთჯერადი პროდუქცია =================
DT('disposable_cups,disposable_containers,disposable_tableware', {
    lead: ['ერთჯერადი ჭურჭელი კაფეების, ოფისებისა და ღონისძიებებისთვის.', 'Disposable tableware for cafés, offices and events.', 'Одноразовая посуда для кафе, офисов и мероприятий.'],
    purpose: ['ცხელი და ცივი სასმელები, კერძები „თან წასაღებად“, მიწოდება, ქეითერინგი, პიკნიკი.', 'Hot and cold drinks, takeaway food, delivery, catering, picnics.', 'Горячие и холодные напитки, еда навынос, доставка, кейтеринг.'],
    usage: ['მოცულობა მითითებულია ოზ-ში და მლ-ში (1 oz ≈ 30 მლ). თავსახური შეარჩიეთ ჭიქის დიამეტრის მიხედვით. მუყაოს ჭურჭელი არ არის განკუთვნილი მიკროტალღურისთვის, თუ სხვა არ არის მითითებული.', 'Volume is shown in oz and ml (1 oz ≈ 30 ml). Match lids to cup diameter. Paper items are not for microwaves unless stated.', 'Объём указан в oz и мл (1 oz ≈ 30 мл). Крышку подбирайте по диаметру. Бумажная посуда не для СВЧ, если не указано иное.'],
    care: ['შეინახეთ მშრალ, სუფთა ადგილას, ორიგინალ შეფუთვაში, სუნებისგან მოშორებით.', 'Keep in a dry, clean place in the original packaging away from odours.', 'Храните в сухом чистом месте в упаковке.']
});
DT('packaging', {
    lead: ['შესაფუთი მასალა — საკვები ფირი, ფოლგა, ქაღალდი, პარკები.', 'Packaging — cling film, foil, paper, bags.', 'Упаковка — плёнка, фольга, бумага, пакеты.'],
    purpose: ['საკვების შეფუთვა და შენახვა, მიწოდება, საწყობი, რესტორნის სამზარეულო.', 'Wrapping and storing food, delivery, warehousing, restaurant kitchens.', 'Упаковка и хранение продуктов, доставка, кухня ресторана.'],
    usage: ['საკვები ფირი გამოიყენეთ ცივ ან ოთახის ტემპერატურის საკვებზე; ფოლგა — ღუმელში გამოსაცხობად. ფოლგა არ ჩადოთ მიკროტალღურში.', 'Use cling film on cold or room-temperature food; foil for oven baking. Never put foil in a microwave.', 'Плёнку используйте для холодных продуктов, фольгу — для духовки. Не кладите фольгу в СВЧ.'],
    care: S_DRY
});

// ================= ჰორეკა ჭურჭელი =================
const HORECA = (lead, purpose, usage, care, safety) => ({ lead, purpose, usage, care: care || C_DISH, safety: safety || S_GLASS });
DT('h_plates,h_bowls,h_platters,h_cups', HORECA(
    ['პროფესიული სერვირების ჭურჭელი რესტორნის, კაფესა და სასტუმროსთვის.', 'Professional serveware for restaurants, cafés and hotels.', 'Профессиональная посуда для ресторанов, кафе и отелей.'],
    ['ძირითადი კერძები, სალათები, წინა კერძები, დესერტები, სუპები, ცხელი სასმელები; ბუფეტი და ბანკეტი.', 'Mains, salads, starters, desserts, soups, hot drinks; buffets and banquets.', 'Основные блюда, салаты, закуски, десерты, супы, горячие напитки; фуршеты.'],
    ['ფაიფურის ჭურჭელი გამოსადეგია მიკროტალღურისა და ჭურჭლის სარეცხი მანქანისთვის (ოქროს/ვერცხლის მოხატულობის გარეშე). ფოლადის ლანგარი და თასი — ცივი და ცხელი კერძების სერვირებისთვის.', 'Porcelain is microwave- and dishwasher-safe (without gold/silver decoration). Steel platters and bowls suit hot and cold dishes.', 'Фарфор подходит для СВЧ и ПММ (без золотой/серебряной отделки). Стальные блюда — для горячего и холодного.']));
DT('h_tumblers,h_wine,h_cocktail_glass', HORECA(
    ['ბროლის / მინის ჭიქა ბარისა და რესტორნისთვის.', 'Crystal / glass drinkware for bars and restaurants.', 'Бокалы и стаканы из хрусталя / стекла для баров и ресторанов.'],
    ['ღვინო, შამპანური, კოქტეილები, ვისკი, წყალი და წვენები — ყოველდღიური სერვისი და ღონისძიებები.', 'Wine, champagne, cocktails, whisky, water and juices — daily service and events.', 'Вино, шампанское, коктейли, виски, вода и соки.'],
    ['ჭიქის მოცულობა მითითებულია მლ-ში; ფეხიან ბოკალს დაიჭირეთ ფეხით, რომ სასმელი ხელით არ გათბეს.', 'Capacity is shown in ml; hold stemware by the stem so the drink does not warm up.', 'Объём указан в мл; бокал держите за ножку.'],
    ['ბროლის მინა გარეცხეთ ჭიქებისთვის განკუთვნილ პროგრამაზე ან ხელით, მოათავსეთ ისე, რომ ერთმანეთს არ შეეხოს; გაამშრალეთ მიკროფიბრით ლაქების თავიდან ასაცილებლად.', 'Wash crystal on a glass programme or by hand, without items touching; polish with microfibre to avoid spots.', 'Мойте хрусталь на деликатной программе или вручную, полируйте микрофиброй.']));
DT('h_jugs,h_ice,h_condiments', HORECA(
    ['სერვირების აქსესუარი: დოქი, დეკანტერი, სათლი, სანელებლის ჭურჭელი.', 'Serving accessories: jugs, decanters, ice buckets, condiment ware.', 'Аксессуары для подачи: кувшины, декантеры, ведёрки, ёмкости для специй.'],
    ['წყლის, ღვინისა და წვენის მიწოდება, შამპანურის და ყინულის გაგრილება, სოუსები და სანელებლები მაგიდაზე.', 'Serving water, wine and juice, chilling champagne and ice, sauces and condiments on the table.', 'Подача воды, вина, охлаждение шампанского, соусы и специи.'],
    ['დეკანტერში ღვინო ჩაასხით მიწოდებამდე 15–30 წუთით ადრე. სათლში ბოთლი გაცივდება წყლისა და ყინულის ნარევში 15–20 წუთში.', 'Decant wine 15–30 minutes before serving. A bottle chills in an ice-and-water bucket in 15–20 minutes.', 'Декантируйте за 15–30 минут. В ведёрке со льдом и водой бутылка охлаждается за 15–20 минут.']));
DT('h_cutlery,h_knives', HORECA(
    ['დანა-ჩანგალი / სამზარეულოს დანა პროფესიული გამოყენებისთვის.', 'Cutlery / kitchen knives for professional use.', 'Столовые приборы / кухонные ножи для профессионалов.'],
    ['რესტორნის სერვირება, სტეიკი, თევზი, დესერტი; სამზარეულოში ხორცის, თევზის, ბოსტნეულისა და პურის დაჭრა.', 'Restaurant table settings, steak, fish, dessert; cutting meat, fish, vegetables and bread in the kitchen.', 'Сервировка, стейк, рыба, десерт; нарезка мяса, рыбы, овощей и хлеба.'],
    ['დანა გამოიყენეთ ხის ან პლასტმასის დაფაზე (არა მინაზე/ქვაზე), რომ პირი არ დაბლაგვდეს. ალესეთ რეგულარულად.', 'Use knives on wood or plastic boards (not glass/stone) to keep the edge. Hone regularly.', 'Режьте на деревянной или пластиковой доске; регулярно правьте нож.'],
    ['სამზარეულოს დანა გარეცხეთ ხელით, მაშინვე გაამშრალეთ და შეინახეთ მაგნიტურ დამჭერზე ან ბუდეში. ' + C_STEEL[0], 'Hand-wash kitchen knives, dry at once and store on a magnetic strip or block. ' + C_STEEL[1], 'Ножи мойте вручную, сразу вытирайте и храните на магните. ' + C_STEEL[2]],
    ['დანა ბასრია — დაიჭირეთ სახელურით, ჭრისას თითები მოხარეთ. ' + S_KIDS[0], 'Knives are sharp — hold by the handle and curl your fingers when cutting. ' + S_KIDS[1], 'Нож острый — держите за рукоять. ' + S_KIDS[2]]));
DT('h_cookware,h_gn,h_pastry,h_tools', HORECA(
    ['პროფესიული სამზარეულოს ინვენტარი რესტორნისა და ქეითერინგისთვის.', 'Professional kitchen equipment for restaurants and catering.', 'Профессиональный кухонный инвентарь для ресторанов и кейтеринга.'],
    ['ხარშვა, შეწვა, ორთქლზე მომზადება, გამოცხობა, საკვების შენახვა და გადატანა (GN კონტეინერები), გაზომვა და მომზადება.', 'Boiling, frying, steaming, baking, storing and moving food (GN containers), measuring and prep.', 'Варка, жарка, готовка на пару, выпечка, хранение (GN-ёмкости), дозирование.'],
    ['უჟანგავი ფოლადის (AISI 304) ჭურჭელი გამოსადეგია გაზის, ელექტრო და ხშირად ინდუქციურ ქურაზე (ინდუქციისთვის შეამოწმეთ ფსკერი მაგნიტით). ფაიფურის ფორმა — ღუმელისთვის, ცივი ღუმელიდან გახურებით.', 'Stainless steel (AISI 304) cookware works on gas and electric hobs, often induction (check the base with a magnet). Porcelain bakeware goes in the oven, starting from cold.', 'Посуда из стали AISI 304 подходит для газовых и электрических плит, часто и для индукции. Фарфоровые формы ставьте в холодную духовку.'],
    C_STEEL,
    ['ცხელ ჭურჭელს შეეხეთ ქვაბის დამჭერით. ' + S_GLASS[0], 'Handle hot cookware with oven gloves. ' + S_GLASS[1], 'Горячую посуду берите прихваткой. ' + S_GLASS[2]]));
DT('h_bar_tools,h_barista,h_buffet', HORECA(
    ['ბარმენისა და ბარისტას პროფესიული ინსტრუმენტი / ბუფეტის აქსესუარი.', 'Professional bartender and barista tools / buffet accessories.', 'Профессиональный инвентарь бармена и бариста / для фуршета.'],
    ['კოქტეილების მომზადება (შეიკერი, ჯიგერი, სტრეინერი, კოვზი), ყავის მომზადება და ლატე-არტი, ბუფეტის მომსახურება (მაშა, კოვზი, ჩაფინგი).', 'Making cocktails (shaker, jigger, strainer, bar spoon), coffee and latte art, buffet service (tongs, ladles, chafing).', 'Коктейли (шейкер, джиггер, стрейнер), кофе и латте-арт, обслуживание фуршета.'],
    ['ჯიგერით ზუსტად გაზომეთ ინგრედიენტები; შეიკერი შეავსეთ ყინულით ⅔-მდე და შეანჯღრიეთ 10–15 წამი.', 'Measure precisely with a jigger; fill the shaker ⅔ with ice and shake 10–15 seconds.', 'Отмеряйте джиггером; наполните шейкер льдом на ⅔ и встряхивайте 10–15 секунд.'],
    C_STEEL,
    S_GLASS));

// ================= ახალი წელი =================
DT('ny_toys', {
    lead: ['ნაძვის ხის სათამაშო — საახალწლო განწყობისთვის.', 'Christmas tree ornament for a festive mood.', 'Ёлочная игрушка для новогоднего настроения.'],
    purpose: ['ნაძვის ხის, ფანჯრის, ოფისისა და მაღაზიის ვიტრინის მორთვა, სასაჩუქრე კალათები.', 'Decorating trees, windows, offices and shop windows, gift baskets.', 'Украшение ёлки, окон, офиса и витрин, подарочные корзины.'],
    usage: ['ჩამოკიდეთ თასმით ან მავთულის კაუჭით; მძიმე სათამაშო დაკიდეთ მყარ ტოტზე, ღეროსთან ახლოს.', 'Hang with the ribbon or a wire hook; put heavy ornaments on sturdy branches near the trunk.', 'Вешайте на ленту или крючок; тяжёлые игрушки — ближе к стволу.'],
    care: ['შეინახეთ ორიგინალ ყუთში ან რბილ ქაღალდში გახვეული, მშრალ ადგილას.', 'Store in the original box or wrapped in tissue paper in a dry place.', 'Храните в коробке или в мягкой бумаге в сухом месте.'],
    safety: S_SMALL
});
DT('ny_tree', {
    lead: ['ხელოვნური ნაძვის ხე — სახლისა და ოფისის საახალწლო მორთვისთვის.', 'Artificial Christmas tree for home and office.', 'Искусственная ёлка для дома и офиса.'],
    purpose: ['ბინა, ოფისი, მიმღები, მაღაზია, სასტუმროს ლობი — მრავალჯერადი გამოყენებით.', 'Homes, offices, reception areas, shops, hotel lobbies — reusable year after year.', 'Квартира, офис, магазин, лобби отеля — многоразово.'],
    usage: ['დადგით სადგამზე სწორ ზედაპირზე, აწყვეთ სექციები ქვემოდან ზემოთ და გაშალეთ ტოტები. სიმაღლე მითითებულია სახელში.', 'Place on its stand on a level surface, assemble sections bottom-up and fluff the branches. Height is shown in the name.', 'Установите на подставку, соберите секции снизу вверх и расправьте ветки.'],
    care: ['დაშალეთ და შეინახეთ ყუთში ან ჩანთაში, მშრალ, გრილ ადგილას.', 'Disassemble and store in a box or bag in a cool, dry place.', 'Храните разобранной в коробке в сухом месте.'],
    safety: ['დადგით გამათბობლებისა და ღია ცეცხლისგან მოშორებით.', 'Keep away from heaters and open flames.', 'Держите вдали от обогревателей и открытого огня.']
});
DT('ny_lights,ny_lamp', {
    lead: ['საახალწლო განათება / დეკორატიული სანათი.', 'Christmas lights / decorative lamp.', 'Новогодняя гирлянда / декоративный светильник.'],
    purpose: ['ნაძვის ხის, ფანჯრის, კედლის, ვიტრინისა და ინტერიერის მორთვა.', 'Decorating trees, windows, walls, shop windows and interiors.', 'Украшение ёлки, окон, стен, витрин и интерьера.'],
    usage: ['გაშალეთ მთლიანად ჩართვამდე. ელემენტზე მომუშავე სანათს ელემენტი იყიდება ცალკე, თუ სხვა არ არის მითითებული.', 'Unwind fully before switching on. Battery-powered lamps need batteries (sold separately unless stated).', 'Полностью размотайте перед включением. Батарейки — отдельно, если не указано иное.'],
    care: ['შეინახეთ დახვეული, მშრალ ადგილას; სადენი არ მოღუნოთ მკვეთრად.', 'Store coiled in a dry place; avoid sharp bends in the cable.', 'Храните смотанной в сухом месте.'],
    safety: S_NY_EL
});
DT('ny_santa,ny_nutcracker,ny_fireplace,ny_other', {
    lead: ['საახალწლო დეკორაცია — თოვლის ბაბუა, მაკნატუნა, დეკორატიული ბუხარი და სხვა.', 'New Year decoration — Santa, nutcracker, decorative fireplace and more.', 'Новогодний декор — Дед Мороз, щелкунчик, декоративный камин и др.'],
    purpose: ['სახლის, ოფისის, მაღაზიისა და სასტუმროს საახალწლო ინტერიერი, ფოტოზონა, საჩუქარი.', 'Festive décor for homes, offices, shops and hotels, photo zones, gifts.', 'Праздничный интерьер, фотозона, подарок.'],
    usage: ['განათავსეთ მყარ, სწორ ზედაპირზე. დეკორატიული ბუხარი არ არის გამათბობელი — ცეცხლი/სანთელი შიგნით არ აანთოთ (გამოიყენეთ LED სანათი).', 'Place on a firm, level surface. A decorative fireplace is not a heater — never light candles inside (use LED lights).', 'Ставьте на ровную поверхность. Декоративный камин не обогреватель — не зажигайте внутри свечи.'],
    care: ['მტვერი გადაწმინდეთ მშრალი რბილი ქსოვილით; შეინახეთ ყუთში, მშრალ ადგილას.', 'Dust with a dry soft cloth; store boxed in a dry place.', 'Протирайте сухой тканью; храните в коробке.'],
    safety: S_SMALL
});

// ================= სამედიცინო ინვენტარი =================
const MED = (lead, purpose, usage, care) => ({ lead, purpose, usage: usage || U_MANUAL, care: care || ['გაწმინდეთ რბილი ნესტიანი ქსოვილით და სადეზინფექციო საშუალებით; შეინახეთ მშრალ ადგილას.', 'Clean with a soft damp cloth and disinfectant; store in a dry place.', 'Протирайте влажной тканью с дезсредством; храните в сухом месте.'], safety: S_MED });
DT('med_wheelchair,med_walker,med_cane,med_lift', MED(
    ['გადაადგილების დამხმარე საშუალება — ეტლი, ვოლქერი, ხელჯოხი, გადასაადგილებელი სკამი.', 'Mobility aid — wheelchair, walker, cane, transfer chair.', 'Средство для передвижения — коляска, ходунки, трость, кресло-каталка.'],
    ['შეზღუდული მობილობის მქონე პირების, ხანდაზმულებისა და ოპერაციის შემდგომ რეაბილიტაციაზე მყოფთა დამოუკიდებელი და უსაფრთხო გადაადგილება.', 'Safe, independent movement for people with limited mobility, the elderly and those recovering from surgery.', 'Безопасное передвижение для людей с ограниченной подвижностью, пожилых, после операций.'],
    ['დაარეგულირეთ სიმაღლე ისე, რომ სახელური იყოს მაჯის დონეზე. ეტლში ჯდომისა და ადგომისას ჩაკეტეთ მუხრუჭები. არ გადააჭარბოთ მაქსიმალურ დატვირთვას.', 'Adjust height so handles are at wrist level. Lock the brakes when getting in or out. Do not exceed the maximum load.', 'Отрегулируйте высоту по запястью. Блокируйте тормоза при посадке. Не превышайте нагрузку.'],
    ['პერიოდულად შეამოწმეთ მუხრუჭები, ბორბლები და ხრახნები; გაწმინდეთ ნესტიანი ქსოვილით.', 'Check brakes, wheels and screws regularly; wipe with a damp cloth.', 'Регулярно проверяйте тормоза, колёса и винты.']));
DT('med_bed,med_furniture,med_bath', MED(
    ['სამედიცინო ავეჯი და მოვლის ინვენტარი სახლში და კლინიკაში.', 'Medical furniture and care equipment for home and clinic.', 'Медицинская мебель и инвентарь для ухода дома и в клинике.'],
    ['მწოლიარე და შეზღუდული მობილობის პაციენტის მოვლა: საწოლი, მაგიდა, კონტეინერები, სკამ-უნიტაზი, აბაზანის სკამი და სახელურები.', 'Caring for bed-bound and limited-mobility patients: beds, tables, containers, commode chairs, bath seats and grab bars.', 'Уход за лежачими пациентами: кровати, столики, кресла-туалеты, сиденья для ванны.'],
    ['აწყობა — თანდართული ინსტრუქციით. ფუნქციური საწოლის რეგულირებისას დარწმუნდით, რომ ხელი ან სადენი მექანიზმში არ მოხვდეს. აბაზანის ინვენტარი დადგით მოცურების საწინააღმდეგო ზედაპირზე.', 'Assemble per the instructions. When adjusting a profiling bed make sure no hands or cables are caught. Place bathroom aids on non-slip surfaces.', 'Собирайте по инструкции. При регулировке кровати следите за руками и проводами.']));
DT('med_ortho,med_rehab', MED(
    ['ორთოპედიული / სარეაბილიტაციო ნაწარმი.', 'Orthopaedic / rehabilitation product.', 'Ортопедическое / реабилитационное изделие.'],
    ['სახსრებისა და კუნთების ფიქსაცია და დატვირთვისგან დაცვა, კომპრესია, აღდგენითი ვარჯიში — ექიმის რეკომენდაციით.', 'Supporting and offloading joints and muscles, compression, recovery exercise — as recommended by a doctor.', 'Фиксация суставов, компрессия, восстановительные упражнения — по рекомендации врача.'],
    ['ზომა შეარჩიეთ მწარმოებლის ზომების ცხრილით (სხეულის გარშემოწერილობა / სიგრძე). ჩაიცვით სუფთა, მშრალ კანზე.', 'Choose size from the maker’s size chart (circumference / length). Put on clean, dry skin.', 'Подбирайте размер по таблице производителя. Надевайте на чистую сухую кожу.'],
    ['ქსოვილის ნაწარმი გარეცხეთ ხელით, 30–40°C-ზე, გააშრეთ გაშლილი, სითბოს წყაროს გარეშე.', 'Hand-wash fabric items at 30–40°C, dry flat away from heat.', 'Стирайте вручную при 30–40°C, сушите в расправленном виде.']));
DT('med_diag,med_thermo,med_hearing,med_neb,med_oxygen', MED(
    ['სამედიცინო ტექნიკა სახლში და კლინიკაში გამოსაყენებლად.', 'Medical device for home and clinical use.', 'Медицинский прибор для дома и клиники.'],
    ['ჯანმრთელობის მაჩვენებლების გაზომვა (წნევა, პულსი, ჟანგბადი, ტემპერატურა), ინჰალაცია, ჟანგბადის მიწოდება, სმენის გაძლიერება, სითბოთი / სიცივით დამუშავება.', 'Measuring vital signs (pressure, pulse, oxygen, temperature), inhalation, oxygen supply, hearing amplification, hot/cold therapy.', 'Измерение давления, пульса, кислорода, температуры; ингаляции; кислород; слуховые аппараты.'],
    ['ჩართვამდე გაეცანით ინსტრუქციას. გაზომვა ჩაატარეთ მოსვენებულ მდგომარეობაში. ნებულაიზერსა და ჟანგბადის კონცენტრატორში გამოიყენეთ მხოლოდ ექიმის მიერ დანიშნული პრეპარატი / ნაკადი.', 'Read the manual before use. Take measurements at rest. In nebulisers and oxygen concentrators use only the medication / flow prescribed by a doctor.', 'Прочтите инструкцию. Измеряйте в покое. В небулайзере и концентраторе — только назначенные препарат и поток.'],
    ['გაწმინდეთ ინსტრუქციის მიხედვით; ნებულაიზერის ნიღაბი და კამერა ჩარეცხეთ ყოველი გამოყენების შემდეგ. შეინახეთ მშრალ ადგილას, ბატარეა ამოიღეთ ხანგრძლივი შენახვისას.', 'Clean as instructed; rinse nebuliser masks and cups after each use. Keep dry and remove batteries for long storage.', 'Очищайте по инструкции; маску небулайзера промывайте после каждого использования.']));
DT('med_disposable,med_firstaid,med_instr,med_uro,med_baby', MED(
    ['სამედიცინო სახარჯი მასალა და მოვლის საშუალება.', 'Medical consumables and care supplies.', 'Медицинские расходные материалы и средства ухода.'],
    ['პირველადი დახმარება, ჰიგიენა და ინფექციის კონტროლი (ხელთათმანი, ნიღაბი, ბახილა), მოვლა სახლში, ბავშვის მოვლის აქსესუარები.', 'First aid, hygiene and infection control (gloves, masks, shoe covers), home care, baby care accessories.', 'Первая помощь, гигиена, инфекционный контроль, уход на дому, уход за ребёнком.'],
    ['ერთჯერადი ნაწარმი გამოიყენეთ მხოლოდ ერთხელ. ხელთათმანის ზომა შეარჩიეთ ხელის გარშემოწერილობით (S/M/L/XL). სტერილური შეფუთვა გახსენით უშუალოდ გამოყენების წინ.', 'Single-use items are for one use only. Choose glove size by hand circumference (S/M/L/XL). Open sterile packs right before use.', 'Одноразовые изделия — только однократно. Размер перчаток — по обхвату ладони. Стерильную упаковку вскрывайте перед применением.'],
    ['შეინახეთ მშრალ, სუფთა ადგილას, მზისგან მოშორებით, ორიგინალ შეფუთვაში. ვარგისიანობა — იხ. შეფუთვაზე.', 'Keep in a clean, dry place out of sunlight in the original packaging. Expiry — see packaging.', 'Храните в чистом сухом месте в упаковке. Срок годности — см. упаковку.']));

// კატეგორიის ზოგადი ტექსტი (თუ ქვეკატეგორიას საკუთარი არ აქვს)
DESC_TYPES['cat:horeca'] = DESC_TYPES.h_tools;
DESC_TYPES['cat:new_year'] = DESC_TYPES.ny_other;
DESC_TYPES['cat:household_goods'] = DESC_TYPES.cleaning;
DESC_TYPES['cat:medical_inventory'] = DESC_TYPES.med_disposable;
DESC_TYPES['cat:computers'] = DESC_TYPES.keyboard;
DESC_TYPES['cat:office_food'] = DESC_TYPES.tea;
