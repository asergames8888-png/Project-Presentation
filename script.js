// Project Data (Directly from Aser Adel Gamal Eldin's 4 PDFs)
const projectsData = {
  arabic: {
    dir: "rtl",
    pdf: "pdfs/Arabic Project.pdf",
    html: `
      <span class="modal-subtitle">مشروع اللغة العربية • العامية والفصحى في الإعلانات</span>
      <h2>أثر الاعتماد على الإعلانات العامية في زيادة الأخطاء اللغوية وتراجع استخدام الفصحى</h2>

      <h3>أولاً: المقدمة</h3>
      <p>أصبحت الإعلانات التجارية — سواء التلفزيونية أو الرقمية على منصات التواصل الاجتماعي — جزءاً أساسياً من الحياة اليومية للمجتمع المصري، وخاصة فئة الشباب. وفي سعي الشركات لجذب أكبر عدد من المستهلكين بأسلوب سهل وسريع ومألوف، بات الاعتماد المفرط على اللهجة العامية (وأحياناً خلطها بألفاظ أجنبية) هو السمة الغالبة على معظم الحملات الإعلانية في مصر.</p>
      <p>ورغم أن العامية قد تحقق انتشاراً سريعاً وجاذبية لحظية، فإن هذا التوسع يطرح إشكالية لغوية وثقافية خطيرة؛ حيث يؤدي تكرار الخطاب الإعلاني العامي إلى زيادة الأخطاء اللغوية الشائعة وتراجع استخدام اللغة العربية الفصحى في الحياة العامة والتعليمية.</p>

      <h3>ثانياً: صلب الموضوع</h3>
      <p><strong>1. كيف تساهم الإعلانات العامية في زيادة الأخطاء اللغوية؟</strong></p>
      <ul>
        <li><strong>ترسيخ عادات نطقية خاطئة:</strong> مثل ترقيق الحروف المفخمة أو العكس، وإبدال مخارج الحروف الصحيحة (كنطق الذال زاياً أو الثاء سيناً).</li>
        <li><strong>نشوء «لغة هجينة» مشوهة:</strong> كشفت دراسة مصرية (جامعة الأزهر، 2023) أن الاعتماد على العامية وخلطها بالألفاظ الإنجليزية أسهم في ولادة «لغة ثالثة هجين» تهمّش الفصحى.</li>
        <li><strong>إفساد الذوق اللغوي والأسلوبي:</strong> تعمد استخدام تراكيب غير سليمة أو عبارات سوقية لإثارة الضحك أو «التريند» يجعل الصواب اللغوي غريباً على أسماع النشء.</li>
      </ul>

      <p><strong>2. أثر ذلك في تراجع استخدام اللغة العربية الفصحى:</strong></p>
      <ul>
        <li><strong>قصر الفصحى على مجالات ضيقة:</strong> ترسيخ انطباع بأن الفصحى لغة جامدة لا تصلح إلا لعلوم الدين أو النشرات الرسمية، بينما العامية هي اللغة «الحية».</li>
        <li><strong>ضعف القدرة التعبيرية والكتابية:</strong> إضعاف الحصيلة اللغوية للشباب وصعوبة كتابة جملة عربية فصيحة خالية من الأخطاء الإملائية والنحوية.</li>
        <li><strong>غياب الرقابة اللغوية في الإعلان الرقمي:</strong> مع انتقال الإعلانات إلى منصات التواصل الاجتماعي، زادت الحرية المطلقة دون تدقيق أو مراجعة لغوية.</li>
      </ul>

      <p><strong>3. مقارنة بين أثر الإعلان بالعامية المفرطة والإعلان بالفصحى الميسرة:</strong></p>
      <table>
        <thead>
          <tr>
            <th>وجه المقارنة</th>
            <th>الإعلانات بالعامية المفرطة / الهجينة</th>
            <th>الإعلانات بالفصحى الميسرة / السليمة</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>الانتشار الفوري</strong></td>
            <td>سريع ومألوف لدى الجمهور المحلي</td>
            <td>يحتاج صياغة إبداعية ذكية ليكون جذاباً</td>
          </tr>
          <tr>
            <td><strong>الأثر على النطق والكتابة</strong></td>
            <td>يرسّخ أخطاء نطقية وإملائية وتراكيب ركيكة</td>
            <td>يحافظ على سلامة النطق ويثري الحصيلة اللغوية</td>
          </tr>
          <tr>
            <td><strong>الهوية اللغوية والثقافية</strong></td>
            <td>يضعف الانتماء للفصحى ويخلق لغة هجينة</td>
            <td>يعزز الهوية العربية ويحفظ وحدة اللغة</td>
          </tr>
          <tr>
            <td><strong>المدى الجغرافي للتأثير</strong></td>
            <td>محدود بالبيئة المحلية غالباً</td>
            <td>مفهوم ومقبول على نطاق عربي أوسع</td>
          </tr>
        </tbody>
      </table>

      <h3>ثالثاً: الخاتمة</h3>
      <p>يتضح أن الاعتماد المفرط على اللهجة العامية في الإعلانات يترك آثاراً سلبية عميقة على المستوى اللغوي والثقافي للشباب المصري. ولتحقيق التوازن بين نجاح الإعلان وحماية اللغة، يُوصى بالاعتماد على «الفصحى الميسرة» أو الدمج الذكي والراقي بين الفصحى السليمة والعامية المهذبة مع تفعيل المراجعة اللغوية.</p>

      <h3>رابعاً: المراجع والمصادر</h3>
      <ul>
        <li>ندوة «الإعلام واللغة العربية.. حدود الدور والمسؤولية» بالمجلس الأعلى للثقافة – المصري اليوم: <a href="https://www.almasryalyoum.com/news/details/4440210" target="_blank">almasryalyoum.com/news/details/4440210</a></li>
        <li>أثر اللهجات العامية في العربية الفصحى من خلال وسائل التواصل الاجتماعي – عواطف فرح البلوي (ResearchGate, Dec 2025): <a href="https://www.researchgate.net/publication/398414462" target="_blank">researchgate.net/publication/398414462</a></li>
      </ul>
    `
  },

  english: {
    dir: "ltr",
    pdf: "pdfs/English Project.pdf",
    html: `
      <span class="modal-subtitle">English Project • Sustainable School Design (Unit 5)</span>
      <h2>Costs and Upkeep of Trees vs. Shade Structures in Egyptian Schools</h2>

      <h3>Introduction</h3>
      <p>In Egypt, school courtyards are exposed to intense direct sunlight and high temperatures throughout much of the academic year. When choosing between <strong>natural shade (trees)</strong> and <strong>built shade (steel canopies, pergolas, or shade sails)</strong>, the decision cannot be based on the upfront purchase price alone—it must consider initial installation cost, ongoing water and maintenance expenses, long-term repair costs, and environmental savings.</p>

      <h3>1. Initial Installation Costs in Egypt</h3>
      <ul>
        <li><strong>Trees (Lower Upfront Cost, Delayed Benefit):</strong> Planting young saplings suited to Egypt's dry climate (such as <em>Cassia Nodosa</em> or <em>Ficus Nitida</em>), soil preparation, organic compost, drip irrigation, and tree guards is significantly cheaper initially. However, paved courtyards may require breaking concrete.</li>
        <li><strong>Shade Structures (Higher Upfront Cost, Immediate Benefit):</strong> Built structures (steel trusses, canopies, and standardized shelters <em>مظلات</em>) are driven by material costs (45–55%), labor (25–35%), and GAEB safety approvals. They deliver 100% shade from day one, whereas trees take 5–15 years to mature.</li>
      </ul>

      <h3>2. Side-by-Side Comparison: Cost, Upkeep &amp; Value</h3>
      <table>
        <thead>
          <tr>
            <th>Factor</th>
            <th>Trees (Natural Shade)</th>
            <th>Shade Structures (Built Shade)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Upfront Cost</strong></td>
            <td>Low to Moderate (saplings, soil, basic drip irrigation)</td>
            <td>High (engineering, steel/wood, foundations, GAEB compliance)</td>
          </tr>
          <tr>
            <td><strong>Time to Full Shade</strong></td>
            <td>Slow (5–15 years to reach mature canopy)</td>
            <td>Immediate (100% shade on day one)</td>
          </tr>
          <tr>
            <td><strong>Routine Upkeep</strong></td>
            <td>Regular watering, pruning, fertilizing, sweeping leaves</td>
            <td>Occasional washing, checking bolts and fabric tension</td>
          </tr>
          <tr>
            <td><strong>Major Repairs / Replacement</strong></td>
            <td>Replacing dead trees; fixing root damage to tiles</td>
            <td>Replacing UV fabric every 7–15 years; repainting steel</td>
          </tr>
          <tr>
            <td><strong>Lifespan</strong></td>
            <td>20–50+ years (with proper care)</td>
            <td>15–30+ years (steel frames); 7–15 years (fabric sails)</td>
          </tr>
          <tr>
            <td><strong>Cooling Efficiency</strong></td>
            <td>Actively lowers air temperature via evapotranspiration</td>
            <td>Blocks direct sunlight only</td>
          </tr>
        </tbody>
      </table>

      <h3>3. Environmental &amp; Financial ROI (Egyptian Case Studies)</h3>
      <ul>
        <li>Strategic courtyard tree coverage (40–60%) using <em>Ficus Nitida</em> or <em>Cassia Nodosa</em> can reduce peak afternoon air temperatures by over <strong>12°C</strong>.</li>
        <li>Green building designs in Egypt show annual energy and cost savings of up to <strong>35%</strong> compared to unshaded traditional designs.</li>
        <li>Initiatives like <strong>Shagara at School</strong> combine lightweight pergolas with low-water plants and recycled materials to turn unused rooftops and spaces into shaded learning areas.</li>
      </ul>

      <h3>Conclusion</h3>
      <p>The most financially and environmentally sustainable proposal for Egyptian schools is a <strong>combination of both</strong>: install durable shade structures over high-traffic paved zones for immediate protection, and plant native, low-water trees along courtyard borders and soft-ground areas for long-term cooling.</p>

      <h3>References</h3>
      <ul>
        <li>Khaled Galal Ahmed (2011) – <em>The Current Design Models of Public Schools in Egypt: How 'Green' Are They?</em> (<a href="https://www.researchgate.net/publication/341621753_The_Current_Design_Models_of_Public_Schools_In_Egypt_How_'Green'_Are_They" target="_blank">ResearchGate</a>)</li>
        <li>Shagara at School – Egypt (Infrahub.Africa)</li>
        <li>Egypt: Green Roof Classrooms Improve the Education Experience (World Bank)</li>
        <li>Hala M. Abdel Mageed et al. (2017) – <em>Comparison of Traditional and Green Building Designs in Egypt: Energy Saving</em></li>
        <li>Cost of Building a School Building in Egypt (2026) – Bilafundi</li>
      </ul>
    `
  },

  history: {
    dir: "rtl",
    pdf: "pdfs/History Project.pdf",
    html: `
      <span class="modal-subtitle">مشروع التاريخ • زاوية الطالب الثالث</span>
      <h2>أثر التوازنات الدولية في انسحاب العدوان الثلاثي (1956)</h2>

      <h3>أولاً: مقدمة للمشكلة</h3>
      <p>في أواخر أكتوبر عام 1956، تعرضت مصر لعدوان ثلاثي منسق شاركت فيه بريطانيا وفرنسا وإسرائيل عقب قرار تأميم قناة السويس. ورغم أن الصمود المصري والمقاومة الشعبية في مدن القناة شكّلا صدمة سياسية وعسكرية للمهاجمين، فإن انسحاب القوات المعتدية لم يُحسم في الميدان وحده، بل تداخلت فيه بقوة التوازنات الدولية في ذروة الحرب الباردة.</p>

      <h3>ثانياً: صلب الموضوع</h3>
      <p><strong>1. الموقف الأمريكي والضغط الاقتصادي والمالي:</strong></p>
      <ul>
        <li><strong>تراجع النفوذ البريطاني والفرنسي:</strong> لم تكن واشنطن راضية عن توقيت العدوان أو التنسيق السري بين لندن وباريس وتل أبيب.</li>
        <li><strong>سلاح الجنيه الإسترليني وصندوق النقد:</strong> مارست الإدارة الأمريكية ضغوطاً مالية قاسية على بريطانيا، شملت عرقلة دعم العملة والتمويل المرتبط بصندوق النقد الدولي.</li>
        <li><strong>حسابات الشرعية الدولية:</strong> خشيت الولايات المتحدة من خسارة التعاطف العربي والإسلامي وتوسيع رقعة الصراع.</li>
      </ul>

      <p><strong>2. الإنذار السوفيتي وتدويل الأزمة:</strong></p>
      <ul>
        <li><strong>التلويح بالتدخل والردع:</strong> وجّه الاتحاد السوفيتي رسائل وإنذارات حادة إلى الدول المعتدية، مما زاد القلق الاستراتيجي لدى العواصم الأوروبية.</li>
        <li><strong>الضغط داخل الأمم المتحدة:</strong> أصدرت الجمعية العامة قرارات تطالب بوقف إطلاق النار والانسحاب الفوري، وإرسال قوات الطوارئ الدولية.</li>
      </ul>

      <p><strong>3. مقارنة بين التوازنات الدولية والمقاومة الشعبية:</strong></p>
      <table>
        <thead>
          <tr>
            <th>وجه المقارنة</th>
            <th>التوازنات الدولية</th>
            <th>المقاومة الشعبية</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>الدور المباشر</strong></td>
            <td>فرض قيود مالية وسياسية وعسكرية حاسمة على المعتدين</td>
            <td>استنزاف القوات وإسقاط وهم «النصر السريع»</td>
          </tr>
          <tr>
            <td><strong>سرعة التأثير</strong></td>
            <td>حاسمة في توقيت الانسحاب الكامل والمنظم</td>
            <td>أسست للرفض الداخلي ومنعت التثبيت السهل</td>
          </tr>
          <tr>
            <td><strong>نقاط القوة</strong></td>
            <td>قدرة ردع وضغط لا تستطيع دولة واحدة مجابهتها</td>
            <td>شرعية أخلاقية وتلاحم وطني يرفع كلفة الاحتلال</td>
          </tr>
          <tr>
            <td><strong>الحدود</strong></td>
            <td>تحكمها مصالح القوى الكبرى لا مصلحة مصر وحدها</td>
            <td>محدودة التسليح أمام جيوش نظامية متقدمة</td>
          </tr>
        </tbody>
      </table>

      <h3>ثالثاً: الخاتمة</h3>
      <p>يُرجّح التحليل التاريخي أن التوازنات الدولية كانت العامل الأقوى والحاسم في إجبار المعتدين عملياً على الانسحاب تحت وطأة الضغط المالي الأمريكي والإنذار السوفيتي والشرعية الأممية، بالتكامل مع المقاومة الشعبية التي أفشلت المخطط السريع ومنعت حسم المعركة لصالح المعتدين.</p>

      <h3>رابعاً: المراجع والمصادر</h3>
      <ul>
        <li>المصري اليوم: <a href="https://www.almasryalyoum.com/news/details/3587271" target="_blank">«زي النهارده».. العدوان الثلاثي على مصر 29 أكتوبر 1956</a></li>
        <li>الجزيرة نت: <a href="https://www.ajnet.me/encyclopedia/2022/10/31/%D8%A7%D9%84%D8%B9%D8%AF%D9%88%D8%A7%D9%86-%D8%A7%D9%84%D8%AB%D9%84%D8%A7%D8%AB%D9%8A-%D8%B9%D9%84%D9%89-%D9%85%D8%B5%D8%B1-2" target="_blank">العدوان الثلاثي على مصر – موسوعة</a></li>
        <li>أرابيكا (معهد الدوحة): <a href="https://arabica.dohainstitute.org/pages/the-tripartite-aggression-against-egypt-(1956).aspx" target="_blank">العدوان الثلاثي على مصر</a></li>
        <li>ويكيبيديا العربية: <a href="https://ar.wikipedia.org/wiki/%D8%A7%D9%84%D8%B9%D8%AF%D9%88%D8%A7%D9%86_%D8%A7%D9%84%D8%AB%D9%84%D8%A7%D8%AB%D9%8A" target="_blank">العدوان الثلاثي</a></li>
      </ul>
    `
  },

  programming: {
    dir: "rtl",
    pdf: "pdfs/Programming Project.pdf",
    html: `
      <span class="modal-subtitle">مشروع البرمجة • الذكاء الاصطناعي وتخصيص الخوارزميات</span>
      <h2>مفهوم «فقاعة التصفية» (Filter Bubble) وتأثيرها على التنوع الفكري</h2>

      <h3>أولاً: مقدمة للمشكلة</h3>
      <p>أصبحت خوارزميات الذكاء الاصطناعي في منصات التواصل الاجتماعي ومحركات البحث هي التي تختار ما يظهر أمام المستخدم كل لحظة. وبينما تهدف ظاهرياً إلى تحسين التجربة وتقديم محتوى يطابق الاهتمامات، فإنها تخلق ظاهرة خطيرة تُعرف باسم «فقاعة التصفية» (Filter Bubble) تعزل المستخدم داخل نطاق ضيق من الأفكار المتشابهة.</p>

      <h3>ثانياً: صلب الموضوع</h3>
      <p><strong>1. ما مفهوم «فقاعة التصفية»؟</strong></p>
      <p>صاغ الكاتب الأمريكي إيلي باريسر (Eli Pariser) المصطلح عام 2011 لوصف العزلة الفكرية الناتجة عن التخصيص الخوارزمي، حيث تقوم الخوارزميات بجمع بيانات المستخدم (سجل البحث، الإعجابات، مدة المشاهدة) لإظهار ما يوافق ميوله السابقة وإخفاء الآراء المخالفة:</p>
      <ul>
        <li><strong>العزلة الفردية:</strong> يعيش كل مستخدم داخل نسخته الخاصة من الإنترنت.</li>
        <li><strong>عدم الوضوح:</strong> لا يدرك المستخدم غالباً ما قامت الخوارزمية بحجبه عنه.</li>
        <li><strong>الافتقار للاختيار الواعي:</strong> تُفرض تلقائياً عبر الخوارزميات دون قرار مباشر من المستخدم.</li>
      </ul>

      <p><strong>2. كيف تؤثر على التنوع الفكري؟</strong></p>
      <ul>
        <li><strong>تعزيز «الانحياز التأكيدي»:</strong> يزداد تمسك المستخدم بقناعاته المسبقة ويضعف تفكيره النقدي.</li>
        <li><strong>تراجع التعرض لوجهات النظر المخالفة:</strong> يضيق الأفق الفكري ويحد من الفضول المعرفي.</li>
        <li><strong>تعميق الاستقطاب الفكري:</strong> انقسام المستخدمين إلى «غرف صدى» منعزلة.</li>
        <li><strong>سهولة انتشار الشائعات:</strong> غياب الرأي المخالف والتصحيح يسهّل تصديق الأخبار غير الدقيقة.</li>
      </ul>

      <p><strong>3. مقارنة بين البيئة الرقمية المتنوعة وبيئة «فقاعة التصفية»:</strong></p>
      <table>
        <thead>
          <tr>
            <th>وجه المقارنة</th>
            <th>البيئة الرقمية المتنوعة</th>
            <th>بيئة «فقاعة التصفية»</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>مصدر المحتوى</strong></td>
            <td>متعدد المصادر والاتجاهات الفكرية</td>
            <td>مقتصر على مصادر متشابهة تؤكد الميول السابقة</td>
          </tr>
          <tr>
            <td><strong>التفكير النقدي</strong></td>
            <td>ينمو من خلال مقارنة الآراء وفحص الأدلة</td>
            <td>يضعف بسبب غياب الرأي المخالف</td>
          </tr>
          <tr>
            <td><strong>الوعي بالواقع</strong></td>
            <td>شامل ومتوازن يعكس تعدد وجهات النظر</td>
            <td>جزئي ومنحاز يوهم المستخدم بأن رأيه هو السائد</td>
          </tr>
          <tr>
            <td><strong>تقبّل الآخر</strong></td>
            <td>يعزز الحوار والتفاهم والمرونة الفكرية</td>
            <td>يزيد الاستقطاب ورفض الآراء المختلفة</td>
          </tr>
        </tbody>
      </table>

      <h3>ثالثاً: الخاتمة</h3>
      <p>يمثل الوعي بوجود «فقاعة التصفية» الخطوة الأولى لكسرها، وذلك من خلال تنويع مصادر المعرفة، والبحث النشط عن وجهات نظر مختلفة، وعدم الاكتفاء بما تقترحه الخوارزميات تلقائياً.</p>

      <h3>رابعاً: المراجع والمصادر</h3>
      <ul>
        <li>NIST SP 800-61r3: <a href="https://nvlpubs.nist.gov/nistpubs/specialpublications/nist.sp.800-61r3.pdf" target="_blank">nist.sp.800-61r3.pdf</a></li>
        <li>Complyance – NIST SP 800-61 Guide: <a href="https://www.complyance.com/resources/nist-sp-800-61-guide" target="_blank">complyance.com/resources/nist-sp-800-61-guide</a></li>
        <li>Netscout – What is NIST SP 800-61?: <a href="https://www.netscout.com/what-is/nist-sp-800-61" target="_blank">netscout.com/what-is/nist-sp-800-61</a></li>
      </ul>
    `
  }
};

// Mobile Menu Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Filter Projects
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;

    projectCards.forEach(card => {
      if (filter === "all" || card.dataset.category === filter) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// Modal & PDF Viewer Logic
const modal = document.getElementById("projectModal");
const modalBody = document.getElementById("modalBody");
const modalPdfView = document.getElementById("modalPdfView");
const pdfFrame = document.getElementById("pdfFrame");
const pdfExternalLink = document.getElementById("pdfExternalLink");
const tabText = document.getElementById("tabText");
const tabPdf = document.getElementById("tabPdf");
const closeModal = document.getElementById("closeModal");
const openButtons = document.querySelectorAll(".open-modal");

function setModalTab(mode) {
  const showPdf = mode === "pdf";
  modalBody.hidden = showPdf;
  modalPdfView.hidden = !showPdf;
  tabText.classList.toggle("active", !showPdf);
  tabPdf.classList.toggle("active", showPdf);
}

tabText.addEventListener("click", () => setModalTab("text"));
tabPdf.addEventListener("click", () => setModalTab("pdf"));

openButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.project;
    const project = projectsData[key];
    if (!project) return;
    modalBody.setAttribute("dir", project.dir);
    modalBody.innerHTML = project.html;

    const encodedPdf = encodeURI(project.pdf);
    pdfFrame.src = encodedPdf;
    pdfExternalLink.href = encodedPdf;
    setModalTab("text");

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });
});

function hideModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  pdfFrame.src = "";
}

closeModal.addEventListener("click", hideModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) hideModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") hideModal();
});
