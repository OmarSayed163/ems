// ===== data.js - بيانات المنهج الافتراضية وإدارة التخزين =====

const DEFAULT_STAFF = {
    schoolName: "مدرسة الإمام محمد متولي الشعراوي للتكنولوجيا التطبيقية",
    principal: "الدكتور وائل حريز",
    principalTitle: "المدير الأكاديمي",
    deptHead: "الأستاذ رجب عبدالجواد",
    deptHeadTitle: "رئيس قسم الكهرباء",
    developer: "Omar Sayed Abdelkader"
};

const DEFAULT_CURRICULUM = [
    {
        id: "ch1",
        title: "الباب الأول: أساسيات الكهرباء",
        icon: "fa-solid fa-atom",
        chapters: [
            {
                id: "ch1-1",
                title: "الفصل الأول: مفاهيم كهربائية أساسية",
                content: `
                    <h4>⚡ الجهد الكهربائي (Voltage)</h4>
                    <p>هو القوة الدافعة التي تدفع الإلكترونات للتحرك في الموصل. يُقاس بوحدة <strong>الفولت (V)</strong> ويُرمز له بالرمز <strong>U</strong> أو <strong>V</strong>.</p>
                    <div class="diagram-box">
                        <svg viewBox="0 0 300 120" class="circuit-svg">
                            <rect x="10" y="30" width="60" height="60" rx="5" fill="#e3f2fd" stroke="#1565c0" stroke-width="2"/>
                            <text x="40" y="65" text-anchor="middle" font-size="12" fill="#1565c0" font-weight="bold">بطارية</text>
                            <line x1="70" y1="60" x2="130" y2="60" stroke="#333" stroke-width="2"/>
                            <rect x="130" y="40" width="50" height="40" rx="5" fill="#fff3e0" stroke="#e65100" stroke-width="2"/>
                            <text x="155" y="65" text-anchor="middle" font-size="11" fill="#e65100" font-weight="bold">حِمل</text>
                            <line x1="180" y1="60" x2="240" y2="60" stroke="#333" stroke-width="2"/>
                            <rect x="240" y="30" width="50" height="60" rx="5" fill="#e8f5e9" stroke="#2e7d32" stroke-width="2"/>
                            <text x="265" y="55" text-anchor="middle" font-size="10" fill="#2e7d32" font-weight="bold">فولت</text>
                            <text x="265" y="72" text-anchor="middle" font-size="16" fill="#2e7d32" font-weight="bold">V</text>
                            <text x="150" y="25" text-anchor="middle" font-size="11" fill="#555">اتجاه التيار ←</text>
                        </svg>
                    </div>
                    <h4>🔌 التيار الكهربائي (Current)</h4>
                    <p>هو سريان (تدفق) الإلكترونات عبر الموصل. يُقاس بوحدة <strong>الأمبير (A)</strong> ويُرمز له بالرمز <strong>I</strong>.</p>
                    <h4>🧱 المقاومة الكهربائية (Resistance)</h4>
                    <p>هي ممانعة الموصل لمرور التيار الكهربائي. تُقاس بوحدة <strong>الأوم (Ω)</strong> وتُرمز بالرمز <strong>R</strong>.</p>
                    <div class="formula-box">
                        <strong>قانون أوم:</strong> V = I × R &nbsp;&nbsp;|&nbsp;&nbsp; الجهد = التيار × المقاومة
                    </div>
                    <h4>⚡ القدرة الكهربائية (Power)</h4>
                    <p>هي معدل الشغل الكهربائي المبذول في وحدة الزمن. تُقاس بوحدة <strong>الوات (W)</strong>.</p>
                    <div class="formula-box">
                        <strong>قانون القدرة:</strong> P = V × I &nbsp;&nbsp;|&nbsp;&nbsp; القدرة = الجهد × التيار
                    </div>
                `
            },
            {
                id: "ch1-2",
                title: "الفصل الثاني: أنواع التيار الكهربائي",
                content: `
                    <h4>🔄 التيار المستمر (DC - Direct Current)</h4>
                    <p>تيار يسري في اتجاه واحد ثابت ولا يتغير مع الزمن. يُستخدم في <strong>البطاريات، الشواحن، والأجهزة الإلكترونية</strong>.</p>
                    <div class="diagram-box">
                        <svg viewBox="0 0 300 100" class="circuit-svg wave-dc">
                            <line x1="20" y1="80" x2="280" y2="80" stroke="#ccc" stroke-width="1"/>
                            <line x1="20" y1="20" x2="20" y2="80" stroke="#ccc" stroke-width="1"/>
                            <text x="10" y="15" font-size="10" fill="#666">+</text>
                            <text x="10" y="85" font-size="10" fill="#666">0</text>
                            <line x1="20" y1="35" x2="280" y2="35" stroke="#1565c0" stroke-width="3"/>
                            <text x="150" y="28" text-anchor="middle" font-size="12" fill="#1565c0" font-weight="bold">DC ثابت</text>
                        </svg>
                    </div>
                    <h4>〰️ التيار المتردد (AC - Alternating Current)</h4>
                    <p>تيار يتغير في الاتجاه والشدة بشكل دوري (موجة جيبية). يُستخدم في <strong>شبكات الكهرباء المنزلية والصناعية</strong>. في مصر: <strong>220 فولت / 50 هرتز</strong>.</p>
                    <div class="diagram-box">
                        <svg viewBox="0 0 300 100" class="circuit-svg wave-ac">
                            <line x1="20" y1="50" x2="280" y2="50" stroke="#ccc" stroke-width="1"/>
                            <line x1="20" y1="10" x2="20" y2="90" stroke="#ccc" stroke-width="1"/>
                            <text x="8" y="15" font-size="10" fill="#666">+</text>
                            <text x="8" y="55" font-size="10" fill="#666">0</text>
                            <text x="8" y="92" font-size="10" fill="#666">-</text>
                            <path d="M20,50 Q55,10 90,50 Q125,90 160,50 Q195,10 230,50 Q265,90 280,60" fill="none" stroke="#d32f2f" stroke-width="3" class="ac-wave"/>
                            <text x="150" y="15" text-anchor="middle" font-size="12" fill="#d32f2f" font-weight="bold">AC موجة جيبية</text>
                        </svg>
                    </div>
                `
            },
            {
                id: "ch1-3",
                title: "الفصل الثالث: الموصلات والعوازل",
                content: `
                    <h4>🔗 الموصلات الكهربائية</h4>
                    <p>مواد تسمح بمرور التيار الكهربائي من خلالها بسهولة لأن إلكتروناتها الحرة كثيرة. أمثلة: <strong>النحاس، الألومنيوم، الذهب، الفضة</strong>.</p>
                    <p>النحاس هو الأكثر استخداماً في الأسلاك الكهربائية بسبب <strong>موصليته العالية وتكلفته المعقولة</strong>.</p>
                    <h4>🛡️ العوازل الكهربائية</h4>
                    <p>مواد تمنع مرور التيار الكهربائي. تُستخدم لحماية الإنسان والأجهزة. أمثلة: <strong>البلاستيك (PVC)، المطاط، السيراميك، الزجاج</strong>.</p>
                    <div class="info-callout">
                        <i class="fa-solid fa-lightbulb"></i>
                        <div>
                            <strong>معلومة مهمة:</strong> أسلاك المنازل مصنوعة من نحاس محاط بعازل PVC. الألوان المعتمدة: <strong>أحمر/بني (فاز)</strong>، <strong>أزرق (نيوترال)</strong>، <strong>أخضر-أصفر (أرضي)</strong>.
                        </div>
                    </div>
                `
            }
        ]
    },
    {
        id: "ch2",
        title: "الباب الثاني: أنواع التوصيلات الكهربائية",
        icon: "fa-solid fa-diagram-project",
        chapters: [
            {
                id: "ch2-1",
                title: "الفصل الأول: التوصيل على التوالي (Series)",
                content: `
                    <p>يتم توصيل المكونات واحداً تلو الآخر في مسار واحد للتيار. إذا تعطل أحد المكونات، تنقطع الدائرة بالكامل.</p>
                    <div class="diagram-box">
                        <svg viewBox="0 0 400 120" class="circuit-svg">
                            <rect x="10" y="35" width="50" height="50" rx="5" fill="#e3f2fd" stroke="#1565c0" stroke-width="2"/>
                            <text x="35" y="65" text-anchor="middle" font-size="11" fill="#1565c0" font-weight="bold">مصدر</text>
                            <line x1="60" y1="60" x2="100" y2="60" stroke="#333" stroke-width="2" marker-end="url(#arrow)"/>
                            <rect x="100" y="40" width="60" height="40" rx="5" fill="#fff3e0" stroke="#e65100" stroke-width="2"/>
                            <text x="130" y="52" text-anchor="middle" font-size="10" fill="#e65100">مقاومة</text>
                            <text x="130" y="68" text-anchor="middle" font-size="14" fill="#e65100" font-weight="bold">R1</text>
                            <line x1="160" y1="60" x2="200" y2="60" stroke="#333" stroke-width="2"/>
                            <rect x="200" y="40" width="60" height="40" rx="5" fill="#fff3e0" stroke="#e65100" stroke-width="2"/>
                            <text x="230" y="52" text-anchor="middle" font-size="10" fill="#e65100">مقاومة</text>
                            <text x="230" y="68" text-anchor="middle" font-size="14" fill="#e65100" font-weight="bold">R2</text>
                            <line x1="260" y1="60" x2="300" y2="60" stroke="#333" stroke-width="2"/>
                            <rect x="300" y="40" width="60" height="40" rx="5" fill="#fff3e0" stroke="#e65100" stroke-width="2"/>
                            <text x="330" y="52" text-anchor="middle" font-size="10" fill="#e65100">مقاومة</text>
                            <text x="330" y="68" text-anchor="middle" font-size="14" fill="#e65100" font-weight="bold">R3</text>
                            <line x1="360" y1="60" x2="390" y2="60" stroke="#333" stroke-width="2"/>
                            <line x1="390" y1="60" x2="390" y2="110" stroke="#333" stroke-width="2"/>
                            <line x1="10" y1="110" x2="390" y2="110" stroke="#333" stroke-width="2"/>
                            <line x1="10" y1="85" x2="10" y2="110" stroke="#333" stroke-width="2"/>
                        </svg>
                    </div>
                    <div class="formula-box">
                        <strong>المقاومة الكلية:</strong> Rt = R1 + R2 + R3 &nbsp; (تُجمع)<br>
                        <strong>التيار:</strong> ثابت في جميع الأجزاء &nbsp; | &nbsp; <strong>الجهد:</strong> يتجزأ على المقاومات
                    </div>
                `
            },
            {
                id: "ch2-2",
                title: "الفصل الثاني: التوصيل على التوازي (Parallel)",
                content: `
                    <p>يتم توصيل المكونات في مسارات متعددة بحيث يكون لكل مكون مساره الخاص. <strong>هذه هي الطريقة المعتمدة في المنازل.</strong></p>
                    <div class="diagram-box">
                        <svg viewBox="0 0 350 180" class="circuit-svg">
                            <rect x="10" y="60" width="50" height="60" rx="5" fill="#e3f2fd" stroke="#1565c0" stroke-width="2"/>
                            <text x="35" y="95" text-anchor="middle" font-size="11" fill="#1565c0" font-weight="bold">مصدر</text>
                            <line x1="60" y1="90" x2="100" y2="90" stroke="#333" stroke-width="2"/>
                            <!-- Branch point -->
                            <line x1="100" y1="30" x2="100" y2="150" stroke="#333" stroke-width="2"/>
                            <!-- R1 -->
                            <line x1="100" y1="30" x2="140" y2="30" stroke="#333" stroke-width="2"/>
                            <rect x="140" y="15" width="70" height="30" rx="5" fill="#e8f5e9" stroke="#2e7d32" stroke-width="2"/>
                            <text x="175" y="35" text-anchor="middle" font-size="12" fill="#2e7d32" font-weight="bold">R1</text>
                            <line x1="210" y1="30" x2="260" y2="30" stroke="#333" stroke-width="2"/>
                            <!-- R2 -->
                            <line x1="100" y1="90" x2="140" y2="90" stroke="#333" stroke-width="2"/>
                            <rect x="140" y="75" width="70" height="30" rx="5" fill="#fff3e0" stroke="#e65100" stroke-width="2"/>
                            <text x="175" y="95" text-anchor="middle" font-size="12" fill="#e65100" font-weight="bold">R2</text>
                            <line x1="210" y1="90" x2="260" y2="90" stroke="#333" stroke-width="2"/>
                            <!-- R3 -->
                            <line x1="100" y1="150" x2="140" y2="150" stroke="#333" stroke-width="2"/>
                            <rect x="140" y="135" width="70" height="30" rx="5" fill="#fce4ec" stroke="#c62828" stroke-width="2"/>
                            <text x="175" y="155" text-anchor="middle" font-size="12" fill="#c62828" font-weight="bold">R3</text>
                            <line x1="210" y1="150" x2="260" y2="150" stroke="#333" stroke-width="2"/>
                            <!-- Join -->
                            <line x1="260" y1="30" x2="260" y2="150" stroke="#333" stroke-width="2"/>
                            <line x1="260" y1="90" x2="310" y2="90" stroke="#333" stroke-width="2"/>
                            <line x1="310" y1="90" x2="310" y2="160" stroke="#333" stroke-width="2"/>
                            <line x1="10" y1="160" x2="310" y2="160" stroke="#333" stroke-width="2"/>
                            <line x1="10" y1="120" x2="10" y2="160" stroke="#333" stroke-width="2"/>
                        </svg>
                    </div>
                    <div class="formula-box">
                        <strong>المقاومة الكلية:</strong> 1/Rt = 1/R1 + 1/R2 + 1/R3<br>
                        <strong>الجهد:</strong> ثابت ومتساوي &nbsp; | &nbsp; <strong>التيار:</strong> يتجزأ في الفروع
                    </div>
                `
            }
        ]
    },
    {
        id: "ch3",
        title: "الباب الثالث: القواطع الكهربائية ووسائل الحماية",
        icon: "fa-solid fa-shield-halved",
        chapters: [
            {
                id: "ch3-1",
                title: "الفصل الأول: القاطع المصغر (MCB)",
                content: `
                    <div class="diagram-box"><img src="images/mcb_breaker.png" alt="القاطع الآلي المصغر MCB" style="max-width:100%;max-height:250px;border-radius:8px;"></div>
                    <p>القاطع الآلي المصغر (Miniature Circuit Breaker) هو أكثر أجهزة الحماية استخداماً في الشبكات المنزلية والتجارية. يتم تركيبه على قضيب DIN داخل لوحة التوزيع.</p>
                    <h4>🛡️ وظائف الحماية</h4>
                    <ul><li><strong>زيادة الحِمل (Overload):</strong> عند توصيل أجهزة أكثر من طاقة الدائرة — يفصل بعد فترة زمنية تتناسب عكسياً مع شدة الحمل الزائد</li>
                    <li><strong>قصر الدائرة (Short Circuit):</strong> عند تلامس الفاز مع النيوترال مباشرة — يفصل فوراً خلال أجزاء من الثانية</li></ul>
                    <h4>📐 مواصفات الاختيار</h4>
                    <p>يتم اختيار سعة القاطع بناءً على مقطع السلك والحمل المتوقع:</p>
                    <ul><li><strong>6A - 10A:</strong> دوائر الإنارة (أسلاك 1.5 مم²)</li>
                    <li><strong>16A - 20A:</strong> دوائر البرايز العادية (أسلاك 2.5 مم²)</li>
                    <li><strong>25A - 32A:</strong> دوائر التكييف والسخانات (أسلاك 4-6 مم²)</li></ul>
                    <h4>⚙️ مبدأ العمل الداخلي</h4>
                    <p>يحتوي القاطع على آليتين للفصل:</p>
                    <div class="step-animation">
                        <div class="step-item"><span class="step-num">1</span> <strong>الآلية الحرارية (Bimetallic Strip):</strong> شريحة ثنائية المعدن تنحني بالحرارة عند زيادة الحمل — فصل بطيء</div>
                        <div class="step-item"><span class="step-num">2</span> <strong>الآلية المغناطيسية (Solenoid):</strong> ملف كهربائي يجذب نواة حديدية عند تيار القصر — فصل فوري</div>
                    </div>
                    <div class="info-callout warning">
                        <i class="fa-solid fa-triangle-exclamation"></i>
                        <div><strong>تحذير أمان:</strong> لا تقم أبداً بتوصيل سلك نحاسي (فيوز يدوي) بدلاً من القاطع — فهذا يُلغي الحماية ويسبب حرائق. ولا تقم بتركيب قاطع بسعة أكبر من مقطع السلك.</div>
                    </div>
                `
            },
            {
                id: "ch3-2",
                title: "الفصل الثاني: القاطع المقولب (MCCB)",
                content: `
                    <p>القاطع المقولب (Molded Case Circuit Breaker) يُستخدم في اللوحات الرئيسية والتطبيقات الصناعية. يتميز بسعة قطع تيار عالية وإمكانية ضبط تيار الفصل.</p>
                    <p><strong>الاستخدامات:</strong> لوحات التوزيع الرئيسية، المصانع، المولدات الكهربائية.</p>
                    <p><strong>السعات:</strong> من 100A وحتى 2500A.</p>
                `
            },
            {
                id: "ch3-3",
                title: "الفصل الثالث: قاطع التسرب الأرضي (RCD/ELCB)",
                content: `
                    <p>قاطع التسرب الأرضي (Residual Current Device) يحمي <strong>الأشخاص</strong> من خطر الصعق الكهربائي. يعمل عن طريق مقارنة التيار الداخل والخارج من الدائرة.</p>
                    <div class="info-callout">
                        <i class="fa-solid fa-heart-pulse"></i>
                        <div><strong>مبدأ العمل:</strong> إذا حدث فرق بين تيار الفاز وتيار النيوترال (بسبب تسرب عبر إنسان مثلاً)، يفصل القاطع الدائرة فوراً خلال أجزاء من الثانية (30 ملي أمبير).</div>
                    </div>
                    <div class="step-animation">
                        <div class="step-item"><span class="step-num">1</span> تدفق تيار طبيعي (الفاز = النيوترال)</div>
                        <div class="step-item"><span class="step-num">2</span> حدوث تسرب (لمس شخص لسلك مكشوف)</div>
                        <div class="step-item"><span class="step-num">3</span> استشعار الفرق في التيار</div>
                        <div class="step-item active"><span class="step-num">4</span> فصل فوري للدائرة ← حماية الإنسان ✅</div>
                    </div>
                `
            }
        ]
    },
    {
        id: "ch4",
        title: "الباب الرابع: مفاتيح الإنارة والتشغيل",
        icon: "fa-solid fa-power-off",
        chapters: [
            {
                id: "ch4-1",
                title: "الفصل الأول: المفتاح المفرد (Simple Switch)",
                content: `
                    <p>أبسط أنواع المفاتيح. يتحكم في مصباح أو مجموعة مصابيح من <strong>مكان واحد فقط</strong>.</p>
                    <div class="diagram-box">
                        <svg viewBox="0 0 350 100" class="circuit-svg">
                            <text x="15" y="20" font-size="11" fill="#1565c0" font-weight="bold">L (فاز)</text>
                            <line x1="50" y1="50" x2="110" y2="50" stroke="#d32f2f" stroke-width="3"/>
                            <circle cx="115" cy="50" r="5" fill="#d32f2f"/>
                            <line x1="120" y1="48" x2="180" y2="30" stroke="#333" stroke-width="3" stroke-linecap="round"/>
                            <circle cx="185" cy="50" r="5" fill="#d32f2f"/>
                            <line x1="190" y1="50" x2="240" y2="50" stroke="#d32f2f" stroke-width="3"/>
                            <circle cx="265" cy="50" r="22" fill="none" stroke="#ff9800" stroke-width="2"/>
                            <text x="265" y="55" text-anchor="middle" font-size="16">💡</text>
                            <line x1="287" y1="50" x2="340" y2="50" stroke="#0277bd" stroke-width="3"/>
                            <text x="300" y="20" font-size="11" fill="#0277bd" font-weight="bold">N (رجوع)</text>
                        </svg>
                    </div>
                    <p><strong>التوصيل:</strong> الفاز يدخل للمفتاح → يخرج للمصباح → النيوترال يرجع مباشرة.</p>
                `
            },
            {
                id: "ch4-2",
                title: "الفصل الثاني: مفتاح الديفياتير (Two-Way Switch)",
                content: `
                    <p>يُستخدم للتحكم في الإضاءة من <strong>مكانين مختلفين</strong>. مثال: إشعال الضوء من أسفل السلم وإطفائه من أعلاه.</p>
                    <p>يحتوي على <strong>3 أطراف</strong>: طرف مشترك (COM) + طرفان تحويليان (L1, L2).</p>
                    <div class="diagram-box">
                        <svg viewBox="0 0 400 120" class="circuit-svg">
                            <text x="10" y="15" font-size="10" fill="#d32f2f" font-weight="bold">فاز L</text>
                            <line x1="10" y1="60" x2="60" y2="60" stroke="#d32f2f" stroke-width="2"/>
                            <!-- Switch 1 -->
                            <rect x="60" y="25" width="80" height="70" rx="8" fill="#f3e5f5" stroke="#7b1fa2" stroke-width="2"/>
                            <text x="100" y="20" text-anchor="middle" font-size="10" fill="#7b1fa2" font-weight="bold">مفتاح 1</text>
                            <circle cx="75" cy="60" r="4" fill="#7b1fa2"/>
                            <line x1="79" y1="58" x2="130" y2="40" stroke="#333" stroke-width="2"/>
                            <circle cx="133" cy="40" r="3" fill="#7b1fa2"/>
                            <circle cx="133" cy="75" r="3" fill="#7b1fa2"/>
                            <!-- Connecting wires -->
                            <line x1="136" y1="40" x2="230" y2="40" stroke="#ff9800" stroke-width="2" stroke-dasharray="5,3"/>
                            <line x1="136" y1="75" x2="230" y2="75" stroke="#4caf50" stroke-width="2" stroke-dasharray="5,3"/>
                            <!-- Switch 2 -->
                            <rect x="230" y="25" width="80" height="70" rx="8" fill="#e8f5e9" stroke="#2e7d32" stroke-width="2"/>
                            <text x="270" y="20" text-anchor="middle" font-size="10" fill="#2e7d32" font-weight="bold">مفتاح 2</text>
                            <circle cx="237" cy="40" r="3" fill="#2e7d32"/>
                            <circle cx="237" cy="75" r="3" fill="#2e7d32"/>
                            <line x1="240" y1="42" x2="298" y2="58" stroke="#333" stroke-width="2"/>
                            <circle cx="302" cy="60" r="4" fill="#2e7d32"/>
                            <line x1="306" y1="60" x2="340" y2="60" stroke="#d32f2f" stroke-width="2"/>
                            <!-- Lamp -->
                            <circle cx="358" cy="60" r="16" fill="none" stroke="#ff9800" stroke-width="2"/>
                            <text x="358" y="65" text-anchor="middle" font-size="14">💡</text>
                        </svg>
                    </div>
                `
            },
            {
                id: "ch4-3",
                title: "الفصل الثالث: مفتاح وسط السلم (Cross/Intermediate Switch)",
                content: `
                    <p>يُستخدم مع مفتاحي ديفياتير للتحكم في الإضاءة من <strong>3 أماكن فأكثر</strong>. يوضع بين مفتاحي الديفياتير.</p>
                    <p>يحتوي على <strong>4 أطراف</strong> ويقوم بتبديل المسارات بينهما.</p>
                    <div class="info-callout">
                        <i class="fa-solid fa-circle-info"></i>
                        <div><strong>الاستخدام العملي:</strong> الممرات الطويلة في الفنادق والمستشفيات، والقاعات متعددة الأبواب.</div>
                    </div>
                `
            },
            {
                id: "ch4-4",
                title: "الفصل الرابع: المفتاح الضاغط (Push Button)",
                content: `
                    <p>مفتاح يغلق الدائرة فقط أثناء الضغط عليه ويفتحها عند رفع اليد بفضل وجود <strong>زنبرك (ياي) داخلي</strong>.</p>
                    <p><strong>الاستخدامات:</strong></p>
                    <ul>
                        <li>جرس الباب (الأكثر شيوعاً)</li>
                        <li>ماكينة السلم (التايمر) — للإضاءة المؤقتة في الأدوار</li>
                        <li>أزرار التشغيل/الإيقاف في اللوحات الصناعية</li>
                    </ul>
                `
            }
        ]
    },
    {
        id: "ch5",
        title: "الباب الخامس: أدوات التأسيس الكهربائي",
        icon: "fa-solid fa-toolbox",
        chapters: [
            {
                id: "ch5-1",
                title: "الفصل الأول: أدوات القطع والتقشير",
                content: `
                    <div class="diagram-box"><img src="images/electrical_tools.png" alt="أدوات التأسيس الكهربائي" style="max-width:100%;max-height:280px;border-radius:8px;"></div>
                    <h4>✂️ الزرادية (البنسة) والقصافة</h4>
                    <p>الزرادية (Combination Pliers) أداة متعددة الاستخدامات: قطع ولفّ الأسلاك ومسك العناصر الصغيرة. القصافة الجانبية (Side Cutters) مخصصة لقطع الأسلاك بدقة في الأماكن الضيقة.</p>
                    <p><strong>⚠️ يجب أن تكون المقابض معزولة بجهد 1000 فولت (مكتوب عليها VDE 1000V).</strong></p>
                    <h4>🔧 قشارة (عراية) الأسلاك — Wire Stripper</h4>
                    <p>لإزالة العازل البلاستيكي عن النحاس دون إتلاف الشعيرات الداخلية. أنواعها:</p>
                    <ul><li><strong>اليدوية:</strong> تحتاج ضبط المقاس يدوياً — أرخص ثمناً</li>
                    <li><strong>الأوتوماتيكية:</strong> تضبط المقاس تلقائياً — أسرع وأدق</li></ul>
                    <div class="step-animation">
                        <div class="step-item"><span class="step-num">1</span> ضبط القشارة على مقاس السلك (1.5 / 2.5 / 4 / 6 مم²)</div>
                        <div class="step-item"><span class="step-num">2</span> إدخال السلك في الفتحة المناسبة بطول 15-20 مم</div>
                        <div class="step-item"><span class="step-num">3</span> الضغط وسحب العازل للخارج بحركة ثابتة</div>
                        <div class="step-item active"><span class="step-num">4</span> فحص النحاس — تأكد من عدم قطع أي شعيرات ✅</div>
                    </div>
                    <h4>🔨 أدوات أخرى أساسية</h4>
                    <ul><li><strong>المفكات المعزولة:</strong> فلات (مسطح) وفيليبس (صليبة) — لفك وتركيب البرايز والمفاتيح</li>
                    <li><strong>الكماشة (Long Nose Pliers):</strong> أنف طويل للعمل في الأماكن الضيقة ولفّ الأسلاك على الطرف اللولبي</li>
                    <li><strong>شنيور / دريل:</strong> لعمل ثقوب التثبيت في الجدران واللوحات</li></ul>
                `
            },
            {
                id: "ch5-2",
                title: "الفصل الثاني: أدوات الفحص والقياس",
                content: `
                    <h4>🔍 مفك التيست (مفك الفحص)</h4>
                    <p>أهم أداة لتحديد سلك الفاز (الحي). عند لمس السلك الحي، تضيء لمبة النيون الصغيرة داخل المفك.</p>
                    <div class="info-callout warning">
                        <i class="fa-solid fa-triangle-exclamation"></i>
                        <div><strong>تحذير:</strong> لا تستخدم مفك فحص تالف أو بدون غطاء عازل. تأكد من ملامسة إصبعك للطرف المعدني العلوي أثناء الفحص.</div>
                    </div>
                    <h4>📏 الآفوميتر / الملتيميتر (Multimeter)</h4>
                    <p>جهاز يقيس: <strong>الجهد (V)</strong> و<strong>التيار (A)</strong> و<strong>المقاومة (Ω)</strong>. ويمكنه فحص استمرارية الأسلاك (Continuity).</p>
                `
            },
            {
                id: "ch5-3",
                title: "الفصل الثالث: أدوات التمديد والتركيب",
                content: `
                    <h4>🐍 السوستة (شريط سحب الأسلاك - Fish Tape)</h4>
                    <p>شريط بلاستيكي صلب أو معدني مرن يُستخدم كدليل لسحب الأسلاك داخل المواسير البلاستيكية الممددة في الجدران أو الأسقف.</p>
                    <h4>📐 شريط القياس وميزان الماء</h4>
                    <p>لأخذ المقاسات وضبط استقامة العلب السحرية واللوحات قبل التثبيت النهائي.</p>
                    <h4>🔌 شريط اللحام العازل (الشيكرتون)</h4>
                    <p>لعزل مناطق توصيل وتشريب الأسلاك لمنع التكهرب وحدوث دائرة قصر.</p>
                `
            }
        ]
    },
    {
        id: "ch6",
        title: "الباب السادس: التأسيس الكهربائي العملي",
        icon: "fa-solid fa-helmet-safety",
        chapters: [
            {
                id: "ch6-1",
                title: "الفصل الأول: مراحل التأسيس الكهربائي للمباني",
                content: `
                    <div class="diagram-box"><img src="images/wiring_installation.png" alt="مراحل التأسيس الكهربائي" style="max-width:100%;max-height:280px;border-radius:8px;"></div>
                    <p>يمر التأسيس الكهربائي بمراحل متتابعة، لكل مرحلة أدواتها ومتطلباتها. الالتزام بالترتيب ضروري لضمان جودة العمل:</p>
                    <div class="step-animation">
                        <div class="step-item"><span class="step-num">1</span> <strong>قراءة المخطط (اللوحة):</strong> دراسة الرسم الهندسي لتحديد مواقع البرايز والمفاتيح واللوحة ونقاط الإنارة</div>
                        <div class="step-item"><span class="step-num">2</span> <strong>تحفير (تكسير) المسارات:</strong> تحديد وتكسير مسارات المواسير في الجدران والأسقف بالهيلتي — المسارات الرأسية فقط (لا مائلة)</div>
                        <div class="step-item"><span class="step-num">3</span> <strong>تركيب العلب (البوتات):</strong> تثبيت علب المفاتيح (ارتفاع 120 سم) والبرايز (ارتفاع 30 سم) بالجبس</div>
                        <div class="step-item"><span class="step-num">4</span> <strong>تمديد المواسير:</strong> توصيل خراطيم PVC قطر 20 أو 25 مم بين العلب واللوحة بمسارات أقصر ما يمكن</div>
                        <div class="step-item"><span class="step-num">5</span> <strong>سحب الأسلاك:</strong> إدخال الأسلاك النحاسية داخل المواسير بالسوستة — إنارة 1.5 مم² / برايز 2.5 مم² / تكييف 4 مم²</div>
                        <div class="step-item"><span class="step-num">6</span> <strong>تركيب اللوحة:</strong> تجهيز لوحة التوزيع وتركيب القاطع الرئيسي وقاطع التسرب والقواطع الفرعية</div>
                        <div class="step-item active"><span class="step-num">7</span> <strong>الاختبار والتشغيل:</strong> فحص العزل والاستمرارية بالميجر والملتيميتر قبل التوصيل بالعداد ✅</div>
                    </div>
                    <div class="info-callout"><i class="fa-solid fa-lightbulb"></i><div><strong>نصيحة عملية:</strong> صوّر كل مرحلة بالهاتف قبل التغطية بالمحارة — ستحتاج هذه الصور مستقبلاً لمعرفة أماكن المواسير عند الصيانة.</div></div>
                `
            },
            {
                id: "ch6-2",
                title: "الفصل الثاني: لوحة التوزيع المنزلية",
                content: `
                    <div class="diagram-box"><img src="images/distribution_board.png" alt="لوحة التوزيع الكهربائية" style="max-width:100%;max-height:280px;border-radius:8px;"></div>
                    <p>لوحة التوزيع هي قلب الشبكة الكهربائية في أي مبنى. تُوزع الكهرباء من المصدر الرئيسي (العداد) إلى الدوائر الفرعية عبر القواطع.</p>
                    <h4>🏗️ مكونات اللوحة القياسية</h4>
                    <ul><li><strong>القاطع الرئيسي (Main Breaker):</strong> أول نقطة فصل — يتحكم بكل الكهرباء داخل الشقة/المبنى</li>
                    <li><strong>قاطع التسرب الأرضي (RCD 30mA):</strong> حماية الأشخاص من الصعق — إلزامي في الكود المصري</li>
                    <li><strong>القواطع الفرعية (MCBs):</strong> كل دائرة لها قاطع مستقل (إنارة / برايز / تكييف / سخان)</li>
                    <li><strong>بارة التوزيع (Busbar):</strong> شريحة نحاسية توزع التيار من القاطع الرئيسي للقواطع الفرعية</li>
                    <li><strong>بارة النيوترال وبارة الأرضي:</strong> شرائح تجميع أسلاك النيوترال والأرضي</li></ul>
                    <div class="diagram-box">
                        <svg viewBox="0 0 400 200" class="circuit-svg">
                            <rect x="130" y="10" width="140" height="180" rx="10" fill="#eceff1" stroke="#37474f" stroke-width="3"/>
                            <text x="200" y="30" text-anchor="middle" font-size="12" fill="#37474f" font-weight="bold">لوحة التوزيع</text>
                            <!-- Main breaker -->
                            <rect x="160" y="40" width="80" height="25" rx="4" fill="#c62828" stroke="#b71c1c" stroke-width="1"/>
                            <text x="200" y="57" text-anchor="middle" font-size="10" fill="white" font-weight="bold">قاطع رئيسي</text>
                            <!-- RCD -->
                            <rect x="160" y="72" width="80" height="20" rx="4" fill="#1565c0" stroke="#0d47a1" stroke-width="1"/>
                            <text x="200" y="86" text-anchor="middle" font-size="9" fill="white" font-weight="bold">قاطع تسرب RCD</text>
                            <!-- Sub breakers -->
                            <rect x="145" y="100" width="35" height="20" rx="3" fill="#2e7d32" stroke="#1b5e20" stroke-width="1"/>
                            <text x="162" y="114" text-anchor="middle" font-size="8" fill="white">إنارة</text>
                            <rect x="183" y="100" width="35" height="20" rx="3" fill="#e65100" stroke="#bf360c" stroke-width="1"/>
                            <text x="200" y="114" text-anchor="middle" font-size="8" fill="white">بوارز</text>
                            <rect x="221" y="100" width="35" height="20" rx="3" fill="#4a148c" stroke="#311b92" stroke-width="1"/>
                            <text x="238" y="114" text-anchor="middle" font-size="8" fill="white">تكييف</text>
                            <!-- Labels -->
                            <line x1="162" y1="120" x2="162" y2="150" stroke="#2e7d32" stroke-width="1"/>
                            <text x="162" y="163" text-anchor="middle" font-size="8" fill="#2e7d32">16A</text>
                            <line x1="200" y1="120" x2="200" y2="150" stroke="#e65100" stroke-width="1"/>
                            <text x="200" y="163" text-anchor="middle" font-size="8" fill="#e65100">20A</text>
                            <line x1="238" y1="120" x2="238" y2="150" stroke="#4a148c" stroke-width="1"/>
                            <text x="238" y="163" text-anchor="middle" font-size="8" fill="#4a148c">32A</text>
                            <!-- Main incoming -->
                            <line x1="60" y1="52" x2="160" y2="52" stroke="#c62828" stroke-width="3"/>
                            <text x="50" y="47" text-anchor="middle" font-size="9" fill="#c62828">من العداد</text>
                        </svg>
                    </div>
                `
            },
            {
                id: "ch6-3",
                title: "الفصل الثالث: قواعد السلامة المهنية",
                content: `
                    <h4>🦺 قواعد السلامة أثناء العمل الكهربائي</h4>
                    <div class="safety-grid">
                        <div class="safety-item safe"><i class="fa-solid fa-check-circle"></i> إفصل الكهرباء دائماً قبل العمل</div>
                        <div class="safety-item safe"><i class="fa-solid fa-check-circle"></i> استخدم أدوات معزولة بجهد 1000V</div>
                        <div class="safety-item safe"><i class="fa-solid fa-check-circle"></i> ارتدِ حذاء عازل (كاوتش)</div>
                        <div class="safety-item safe"><i class="fa-solid fa-check-circle"></i> تأكد من التوصيل الأرضي</div>
                        <div class="safety-item danger"><i class="fa-solid fa-times-circle"></i> لا تعمل بيد مبللة</div>
                        <div class="safety-item danger"><i class="fa-solid fa-times-circle"></i> لا تُحمّل الدائرة أكثر من طاقتها</div>
                        <div class="safety-item danger"><i class="fa-solid fa-times-circle"></i> لا تستخدم أسلاك تالفة أو مكشوفة</div>
                        <div class="safety-item danger"><i class="fa-solid fa-times-circle"></i> لا تلمس لوحة التوزيع بدون حماية</div>
                    </div>
                `
            }
        ]
    },
    {
        id: "ch7",
        title: "الباب السابع: تنفيذ تركيبات كهرباء لوحدة سكنية (عملي)",
        icon: "fa-solid fa-house-chimney",
        chapters: [
            {
                id: "ch7-1",
                title: "الفصل الأول: قراءة المخطط الكهربائي للشقة",
                content: `
                    <div class="diagram-box"><img src="images/residential_floor_plan.png" alt="المخطط الكهربائي لشقة سكنية" style="max-width:100%;max-height:350px;border-radius:8px;"></div>
                    <p>قبل البدء في أي أعمال كهربائية، يجب <strong>قراءة وفهم المخطط الكهربائي</strong> (اللوحة الهندسية) للوحدة السكنية. المخطط يوضح مواقع كل العناصر الكهربائية ومساراتها.</p>
                    <h4>📐 عناصر المخطط الكهربائي</h4>
                    <ul>
                        <li><strong>نقاط الإنارة (💡):</strong> أماكن الأسقف التي سيتم تركيب اللمبات/الإسبوتات فيها</li>
                        <li><strong>البرايز (🔌):</strong> مواقع مخارج الكهرباء في الحوائط — ارتفاع 30 سم من الأرض</li>
                        <li><strong>المفاتيح:</strong> أماكن مفاتيح الإنارة — ارتفاع 120 سم من الأرض</li>
                        <li><strong>لوحة التوزيع:</strong> مكان تركيب اللوحة الرئيسية — عادةً بجوار باب الشقة</li>
                        <li><strong>نقاط القوى الخاصة:</strong> تكييف (4 مم²) — سخان (4 مم²) — فرن كهربائي (6 مم²)</li>
                    </ul>
                    <h4>📋 جدول الدوائر الكهربائية لشقة نموذجية (3 غرف)</h4>
                    <div class="diagram-box">
                        <table style="width:100%;border-collapse:collapse;text-align:center;font-size:0.95rem;">
                            <tr style="background:var(--primary);color:white;">
                                <th style="padding:10px;border:1px solid #ddd;">الدائرة</th>
                                <th style="padding:10px;border:1px solid #ddd;">مقطع السلك</th>
                                <th style="padding:10px;border:1px solid #ddd;">القاطع</th>
                                <th style="padding:10px;border:1px solid #ddd;">عدد النقاط</th>
                            </tr>
                            <tr style="background:#e8f5e9;">
                                <td style="padding:8px;border:1px solid #ddd;">إنارة 1 (فرعي)</td>
                                <td style="padding:8px;border:1px solid #ddd;">1.5 مم²</td>
                                <td style="padding:8px;border:1px solid #ddd;">10A</td>
                                <td style="padding:8px;border:1px solid #ddd;">8 نقاط</td>
                            </tr>
                            <tr>
                                <td style="padding:8px;border:1px solid #ddd;">إنارة 2 (فرعي)</td>
                                <td style="padding:8px;border:1px solid #ddd;">1.5 مم²</td>
                                <td style="padding:8px;border:1px solid #ddd;">10A</td>
                                <td style="padding:8px;border:1px solid #ddd;">8 نقاط</td>
                            </tr>
                            <tr style="background:#fff3e0;">
                                <td style="padding:8px;border:1px solid #ddd;">برايز عادية</td>
                                <td style="padding:8px;border:1px solid #ddd;">2.5 مم²</td>
                                <td style="padding:8px;border:1px solid #ddd;">16A</td>
                                <td style="padding:8px;border:1px solid #ddd;">10 نقاط</td>
                            </tr>
                            <tr>
                                <td style="padding:8px;border:1px solid #ddd;">تكييف غرفة 1</td>
                                <td style="padding:8px;border:1px solid #ddd;">4 مم²</td>
                                <td style="padding:8px;border:1px solid #ddd;">25A</td>
                                <td style="padding:8px;border:1px solid #ddd;">1 نقطة</td>
                            </tr>
                            <tr style="background:#fce4ec;">
                                <td style="padding:8px;border:1px solid #ddd;">سخان كهربائي</td>
                                <td style="padding:8px;border:1px solid #ddd;">4 مم²</td>
                                <td style="padding:8px;border:1px solid #ddd;">25A</td>
                                <td style="padding:8px;border:1px solid #ddd;">1 نقطة</td>
                            </tr>
                        </table>
                    </div>
                    <div class="info-callout">
                        <i class="fa-solid fa-lightbulb"></i>
                        <div><strong>قاعدة ذهبية:</strong> عدد نقاط الإنارة في الدائرة الواحدة لا يزيد عن 8 نقاط، وعدد البرايز لا يزيد عن 10 نقاط، وكل جهاز قوى (تكييف/سخان) له دائرة مستقلة.</div>
                    </div>
                `
            },
            {
                id: "ch7-2",
                title: "الفصل الثاني: تحفير وتمديد المواسير",
                content: `
                    <div class="diagram-box"><img src="images/conduit_installation.png" alt="تحفير وتمديد المواسير في الحوائط" style="max-width:100%;max-height:350px;border-radius:8px;"></div>
                    <p>بعد دراسة المخطط، تبدأ المرحلة العملية الأولى: <strong>شق المسارات في الحوائط والأسقف</strong> لتمديد المواسير البلاستيكية (PVC) التي ستمر بداخلها الأسلاك.</p>
                    <h4>🔨 خطوات التحفير والتمديد</h4>
                    <div class="step-animation">
                        <div class="step-item"><span class="step-num">1</span> <strong>الشنبرة (التخطيط):</strong> باستخدام ميزان الماء والقلم الرصاص، حدد مسارات المواسير على الحوائط — <strong>المسارات الرأسية فقط</strong> (ممنوع المائلة)</div>
                        <div class="step-item"><span class="step-num">2</span> <strong>التكسير:</strong> باستخدام الهيلتي (الشنيور الدقاق) بشنيور بنطة مقاس 22 مم أو صاروخ بقرص قطع — عمق 2-3 سم في الحائط</div>
                        <div class="step-item"><span class="step-num">3</span> <strong>تركيب البوتات (العلب):</strong> تثبيت علب المفاتيح على ارتفاع 120 سم وعلب البرايز على ارتفاع 30 سم بالجبس</div>
                        <div class="step-item"><span class="step-num">4</span> <strong>تمديد المواسير:</strong> توصيل مواسير PVC قطر 20 مم (إنارة) أو 25 مم (قوى) بين العلب واللوحة</div>
                        <div class="step-item"><span class="step-num">5</span> <strong>الربط والتثبيت:</strong> استخدام كلبسات التثبيت والجبس لتثبيت المواسير داخل المسارات</div>
                        <div class="step-item active"><span class="step-num">6</span> <strong>التسليم للمحارة:</strong> التأكد من سلامة جميع المواسير قبل التغطية بطبقة المحارة ✅</div>
                    </div>
                    <div class="info-callout warning">
                        <i class="fa-solid fa-triangle-exclamation"></i>
                        <div><strong>تحذير مهم:</strong> لا تمدد مواسير بشكل مائل أبداً — فقط رأسي وأفقي. ولا تنسَ تصوير المسارات قبل المحارة لتوثيق الأماكن.</div>
                    </div>
                    <h4>📏 ارتفاعات قياسية مهمة</h4>
                    <ul>
                        <li><strong>المفاتيح:</strong> 120 سم من سطح البلاط</li>
                        <li><strong>البرايز العادية:</strong> 30 سم من سطح البلاط</li>
                        <li><strong>برايز المطبخ (فوق الرخامة):</strong> 110 سم</li>
                        <li><strong>بريزة السخان:</strong> 150 سم</li>
                        <li><strong>نقطة التكييف:</strong> 220 سم (بجوار مكان الوحدة الداخلية)</li>
                        <li><strong>لوحة التوزيع:</strong> 180 سم (حافة اللوحة العلوية)</li>
                    </ul>
                `
            },
            {
                id: "ch7-3",
                title: "الفصل الثالث: سحب الأسلاك والتوصيلات",
                content: `
                    <div class="diagram-box"><img src="images/wire_pulling.png" alt="سحب الأسلاك وتوصيلها" style="max-width:100%;max-height:350px;border-radius:8px;"></div>
                    <p>بعد الانتهاء من المحارة وجفافها، تأتي مرحلة <strong>سحب الأسلاك النحاسية</strong> داخل المواسير وتوصيلها في العلب الكهربائية.</p>
                    <h4>🔌 خطوات سحب الأسلاك</h4>
                    <div class="step-animation">
                        <div class="step-item"><span class="step-num">1</span> <strong>إدخال السوستة:</strong> أدخل شريط السحب (السوستة) من جهة اللوحة حتى يصل للعلبة الطرفية</div>
                        <div class="step-item"><span class="step-num">2</span> <strong>ربط الأسلاك:</strong> اربط الأسلاك المطلوبة في طرف السوستة بإحكام — لفّ النحاس وغطّيه بشريط لاصق</div>
                        <div class="step-item"><span class="step-num">3</span> <strong>السحب:</strong> اسحب السوستة من الطرف الآخر بهدوء — لا تعنّف حتى لا تقطع الأسلاك</div>
                        <div class="step-item"><span class="step-num">4</span> <strong>ترك أطراف:</strong> اترك على الأقل 25-30 سم أطراف زيادة في كل علبة للتوصيل</div>
                        <div class="step-item active"><span class="step-num">5</span> <strong>التعريف:</strong> علّم كل سلك بشريط ملون أو بلاستر لمعرفة الدائرة التابع لها ✅</div>
                    </div>
                    <h4>🎨 ألوان الأسلاك القياسية (الكود المصري)</h4>
                    <div class="diagram-box">
                        <svg viewBox="0 0 400 100" class="circuit-svg" style="max-height:100px;">
                            <rect x="10" y="20" width="110" height="60" rx="10" fill="#d32f2f" opacity="0.15" stroke="#d32f2f" stroke-width="2"/>
                            <line x1="30" y1="50" x2="100" y2="50" stroke="#d32f2f" stroke-width="6" stroke-linecap="round"/>
                            <text x="65" y="72" text-anchor="middle" font-size="10" fill="#d32f2f" font-weight="bold">أحمر/بني = فاز (L)</text>
                            <rect x="145" y="20" width="110" height="60" rx="10" fill="#1565c0" opacity="0.15" stroke="#1565c0" stroke-width="2"/>
                            <line x1="165" y1="50" x2="235" y2="50" stroke="#1565c0" stroke-width="6" stroke-linecap="round"/>
                            <text x="200" y="72" text-anchor="middle" font-size="10" fill="#1565c0" font-weight="bold">أزرق = نيوترال (N)</text>
                            <rect x="280" y="20" width="110" height="60" rx="10" fill="#2e7d32" opacity="0.15" stroke="#2e7d32" stroke-width="2"/>
                            <line x1="300" y1="50" x2="370" y2="50" stroke="#2e7d32" stroke-width="4" stroke-linecap="round" stroke-dasharray="12,4"/>
                            <text x="335" y="72" text-anchor="middle" font-size="9" fill="#2e7d32" font-weight="bold">أخضر-أصفر = أرضي (E)</text>
                        </svg>
                    </div>
                    <h4>🔗 طرق التوصيل في العلب</h4>
                    <ul>
                        <li><strong>توصيلة البريزة:</strong> 3 أسلاك — الفاز (L) + النيوترال (N) + الأرضي (E) — كل سلك في طرفه المخصص</li>
                        <li><strong>توصيلة المفتاح المفرد:</strong> دخول الفاز للمفتاح → خروج سلك الرجوع للمصباح → النيوترال مباشر للمصباح</li>
                        <li><strong>توصيلة الديفياتير:</strong> فاز يدخل لـ COM في المفتاح الأول → سلكين تحويل بين المفتاحين → COM في المفتاح الثاني يخرج للمصباح</li>
                    </ul>
                    <div class="info-callout">
                        <i class="fa-solid fa-lightbulb"></i>
                        <div><strong>نصيحة عملية:</strong> دائماً وصّل سلك الأرضي (الأخضر-أصفر) حتى لو البريزة لا تحتوي على طرف أرضي ظاهر — تأكد من ربطه بمسمار التأريض في العلبة.</div>
                    </div>
                `
            },
            {
                id: "ch7-4",
                title: "الفصل الرابع: الاختبار والتشغيل النهائي",
                content: `
                    <div class="diagram-box"><img src="images/final_testing.png" alt="اختبار وتشغيل التركيبات الكهربائية" style="max-width:100%;max-height:350px;border-radius:8px;"></div>
                    <p>المرحلة الأخيرة والأهم: <strong>فحص واختبار جميع الدوائر</strong> قبل التوصيل بالعداد والتشغيل الفعلي. هذه المرحلة تضمن سلامة التركيب وحياة السكان.</p>
                    <h4>🔍 اختبارات ما قبل التشغيل</h4>
                    <div class="step-animation">
                        <div class="step-item"><span class="step-num">1</span> <strong>اختبار الاستمرارية (Continuity):</strong> باستخدام الملتيميتر على وضع Ω — تأكد من توصيل كل سلك من طرفه في العلبة لحد طرفه في اللوحة بدون انقطاع</div>
                        <div class="step-item"><span class="step-num">2</span> <strong>اختبار العزل (Insulation):</strong> باستخدام الميجر (Megger) — قِس مقاومة العزل بين الفاز والنيوترال وبين كل منهما والأرضي — يجب أن تكون <strong>أكبر من 1 ميجا أوم</strong></div>
                        <div class="step-item"><span class="step-num">3</span> <strong>اختبار القطبية (Polarity):</strong> تأكد أن الفاز موصل في المكان الصحيح في كل بريزة ومفتاح — باستخدام مفك الفحص</div>
                        <div class="step-item"><span class="step-num">4</span> <strong>اختبار التأريض:</strong> تأكد من توصيل سلك الأرضي من كل نقطة لبارة الأرضي في اللوحة — المقاومة يجب أن تكون <strong>أقل من 1 أوم</strong></div>
                        <div class="step-item"><span class="step-num">5</span> <strong>اختبار قاطع التسرب (RCD):</strong> اضغط زر Test على القاطع — يجب أن يفصل فوراً. إذا لم يفصل، لا تُشغّل الكهرباء!</div>
                        <div class="step-item active"><span class="step-num">6</span> <strong>التشغيل التجريبي:</strong> وصّل الكهرباء وافحص كل دائرة على حدة — إنارة ثم برايز ثم قوى ✅</div>
                    </div>
                    <h4>📝 نموذج تقرير الفحص</h4>
                    <div class="diagram-box">
                        <table style="width:100%;border-collapse:collapse;text-align:center;font-size:0.95rem;">
                            <tr style="background:var(--primary);color:white;">
                                <th style="padding:10px;border:1px solid #ddd;">البند</th>
                                <th style="padding:10px;border:1px solid #ddd;">القيمة المطلوبة</th>
                                <th style="padding:10px;border:1px solid #ddd;">النتيجة</th>
                            </tr>
                            <tr style="background:#e8f5e9;">
                                <td style="padding:8px;border:1px solid #ddd;">مقاومة العزل</td>
                                <td style="padding:8px;border:1px solid #ddd;">أكبر من 1 MΩ</td>
                                <td style="padding:8px;border:1px solid #ddd;">✅ / ❌</td>
                            </tr>
                            <tr>
                                <td style="padding:8px;border:1px solid #ddd;">مقاومة التأريض</td>
                                <td style="padding:8px;border:1px solid #ddd;">أقل من 1 Ω</td>
                                <td style="padding:8px;border:1px solid #ddd;">✅ / ❌</td>
                            </tr>
                            <tr style="background:#e8f5e9;">
                                <td style="padding:8px;border:1px solid #ddd;">اختبار RCD</td>
                                <td style="padding:8px;border:1px solid #ddd;">يفصل خلال 30ms</td>
                                <td style="padding:8px;border:1px solid #ddd;">✅ / ❌</td>
                            </tr>
                            <tr>
                                <td style="padding:8px;border:1px solid #ddd;">اختبار القطبية</td>
                                <td style="padding:8px;border:1px solid #ddd;">صحيحة في كل النقاط</td>
                                <td style="padding:8px;border:1px solid #ddd;">✅ / ❌</td>
                            </tr>
                        </table>
                    </div>
                    <div class="safety-grid">
                        <div class="safety-item safe"><i class="fa-solid fa-check-circle"></i> افحص كل دائرة على حدة قبل التشغيل الكامل</div>
                        <div class="safety-item safe"><i class="fa-solid fa-check-circle"></i> وثّق نتائج الفحص في تقرير مكتوب</div>
                        <div class="safety-item safe"><i class="fa-solid fa-check-circle"></i> ألصق ملصق بيانات الدوائر داخل اللوحة</div>
                        <div class="safety-item safe"><i class="fa-solid fa-check-circle"></i> سلّم العميل نسخة من المخطط الكهربائي</div>
                        <div class="safety-item danger"><i class="fa-solid fa-times-circle"></i> لا تُشغّل بدون اختبار العزل</div>
                        <div class="safety-item danger"><i class="fa-solid fa-times-circle"></i> لا تتجاوز اختبار قاطع التسرب</div>
                        <div class="safety-item danger"><i class="fa-solid fa-times-circle"></i> لا توصّل العداد بنفسك — هذا اختصاص الشركة</div>
                        <div class="safety-item danger"><i class="fa-solid fa-times-circle"></i> لا تترك أسلاك مكشوفة في أي علبة</div>
                    </div>
                `
            }
        ]
    }
];

// ===== Data Manager =====
const DataManager = {
    STAFF_KEY: 'elec_staff',
    CURRICULUM_KEY: 'elec_curriculum',

    getStaff() {
        const stored = localStorage.getItem(this.STAFF_KEY);
        return stored ? JSON.parse(stored) : { ...DEFAULT_STAFF };
    },
    saveStaff(staff) {
        localStorage.setItem(this.STAFF_KEY, JSON.stringify(staff));
    },
    getCurriculum() {
        const stored = localStorage.getItem(this.CURRICULUM_KEY);
        return stored ? JSON.parse(stored) : JSON.parse(JSON.stringify(DEFAULT_CURRICULUM));
    },
    saveCurriculum(data) {
        localStorage.setItem(this.CURRICULUM_KEY, JSON.stringify(data));
    },
    resetAll() {
        localStorage.removeItem(this.STAFF_KEY);
        localStorage.removeItem(this.CURRICULUM_KEY);
    },
    exportData() {
        return JSON.stringify({ staff: this.getStaff(), curriculum: this.getCurriculum() }, null, 2);
    },
    importData(jsonString) {
        const data = JSON.parse(jsonString);
        if (data.staff) this.saveStaff(data.staff);
        if (data.curriculum) this.saveCurriculum(data.curriculum);
    }
};
