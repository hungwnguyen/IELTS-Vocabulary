# IELTS Vocabulary Database — 100 Words
<!-- format-version: 1 | words: 100 | topics: 10 | updated: 2026-07-29 -->

**Companion website:** `index.html` (same folder) renders this database as an interactive
learning app with flashcards, quizzes, search, and spaced-repetition review.

---

## How to edit this file (instructions for humans and future AI sessions)

This file is the single source of truth for the vocabulary data. `index.html` parses this
exact format, so follow the rules below and the website will pick up changes with **no code
edits needed**. Everything outside `## Topic:` blocks (including this whole section) is
ignored by the parser, as are `---` separator lines. The format examples below are indented
by four spaces so the parser skips them — real entries must start at the beginning of a line.

### Data format contract

A **topic** starts with a level-2 heading, followed by a meta comment:

    ## Topic: <Topic Display Name>
    <!-- meta: slug=<kebab-case-id> | icon=<one emoji> -->

A **word entry** is a level-3 heading followed by exactly six required fields, in this order:

    ### <word>
    - **IPA:** /<British English IPA, as in Cambridge Dictionary>/
    - **Part of speech:** noun | verb | adjective | adverb | phrasal verb | collocation
    - **Vietnamese:** <concise Vietnamese meaning, 1-6 words, correct diacritics>
    - **Level:** <B1|B2|C1|C2> · IELTS <band, e.g. 6.5+>
    - **Example:** <one sentence, 12-24 words, IELTS register, British spelling>
    - **Source:** [<dictionary name>](<real dictionary URL for this word>)

### Rules for adding vocabulary

1. Add new words at the END of an existing topic, or add a whole new `## Topic:` block at
   the end of the file. Never rename the `slug` of an existing topic and never rename an
   existing word — learning progress is stored per word, quiz best scores per slug.
2. **Word order in this file IS the learning order.** Every new example sentence must
   naturally reuse at least one word that appears EARLIER in this file (inflected forms
   count). This powers the yellow "reused word" highlighting and spaced review on the site.
3. Never duplicate a word that already exists anywhere in this file.
4. IPA is British English as given by Cambridge Dictionary. The Source link must be a real
   dictionary URL (Cambridge `dictionary.cambridge.org/dictionary/english/<word>` or Oxford
   `oxfordlearnersdictionaries.com/definition/english/<word>`) — check it resolves.
5. Keep one word per `###` heading; no blank fields; keep the six fields in the order shown.
6. **Keeping the website in sync:** `index.html` first tries `fetch('vocabulary.md')`, which
   works when the folder is served over HTTP (e.g. `python -m http.server`). When the page is
   opened directly from disk (`file://`), browsers block that fetch and the site falls back to
   the embedded copy of this file inside `index.html` — the
   `<script type="text/markdown" id="vocab-md">` block. After editing this file, paste the
   updated full content into that block too (it is a verbatim copy of everything below,
   header included).

### Sources consulted for word selection

- <https://www.ieltsbuddy.com/children-and-the-family-vocabulary.html>
- <https://ielts.idp.com/prepare/article-family-travel-work-vocabulary>
- <https://www.oxfordlearnersdictionaries.com/external/pdf/wordlists/oxford-3000-5000/The_Oxford_5000_by_CEFR_level.pdf>
- <https://ielts.idp.com/prepare/article-ielts-education-vocabulary>
- <https://ieltsliz.com/education-vocabulary-school-and-university/>
- <https://ielts.idp.com/canada/news/article-expand-your-ielts-vocabulary-health>
- <https://www.ieltsbuddy.com/health-vocabulary.html>
- <https://simplyielts.com/ielts-vocabulary-health-medicine-topic-words-band-7/>
- <https://www.ieltsbuddy.com/work-vocabulary.html>
- <https://ielts.idp.com/vietnam/about/news-and-articles/article-ielts-vocabulary-study-work/en-gb>
- <https://ieltskaro.com/ielts-work-employment-vocabulary/>
- <https://ielts.idp.com/argentina/prepare/article-expand-your-ielts-vocabulary-travel>
- <https://www.ieltsbuddy.com/travel-and-tourism-vocabulary-for-ielts.html>
- <https://ielts.idp.com/vietnam/about/news-and-articles/article-ielts-culture-speaking/en-gb>
- <https://simplyielts.com/50-essential-ielts-vocabulary-urban-development-and-city-life-to-boost-your-score/>
- <https://ieltsliz.com/ielts-topic-urban-planning-design/>
- <https://ielts.idp.com/prepare/article-expand-your-ielts-vocabulary-transportation>
- <https://ielts.idp.com/vietnam/about/news-and-articles/article-ielts-writing-task-2-technology/en-gb>
- <https://www.ieltsbuddy.com/information-technology-vocabulary.html>
- <https://ielts.idp.com/prepare/article-master-ai-vocabulary-for-ielts-essays-and-speaking-topics>
- <https://ieltsliz.com/advertising-vocabulary-and-pronunciation/>
- <https://ielts.idp.com/nepal/prepare/article-advertisment-vocabulary-for-ielts>
- <https://simplyielts.com/media-social-media-vocabulary-ielts-band-7-9-word-list/>
- <https://ieltsliz.com/world-environmental-problems-vocabulary>
- <https://ielts.idp.com/prepare/article-expand-your-ielts-vocabulary-environment>
- <https://www.ieltsbuddy.com/environment-vocabulary.html>
- <https://ielts.idp.com/prepare/article-common-topics-for-ielts-writing-task-2>
- <https://ieltsliz.com/government-vocabulary-word-lists/>
- <https://www.eapfoundation.com/vocab/academic/awllists/>

---

## Topic: Family & Relationships
<!-- meta: slug=family-relationships | icon=👪 -->

### sibling
- **IPA:** /ˈsɪblɪŋ/
- **Part of speech:** noun
- **Vietnamese:** anh chị em ruột
- **Level:** B2 · IELTS 6.5+
- **Example:** Growing up with an older sibling teaches children how to share, compromise and resolve conflicts from a very early age.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/sibling)

### divorce
- **IPA:** /dɪˈvɔːs/
- **Part of speech:** noun
- **Vietnamese:** sự ly hôn
- **Level:** B2 · IELTS 6.5+
- **Example:** Divorce has become far more common in Vietnam over recent decades, partly because women are now more financially independent.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/divorce)

### household
- **IPA:** /ˈhaʊshəʊld/
- **Part of speech:** noun
- **Vietnamese:** hộ gia đình
- **Level:** B1 · IELTS 6.0+
- **Example:** The average household in most industrialised countries now contains far fewer people than it did fifty years ago.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/household)

### upbringing
- **IPA:** /ˈʌpˌbrɪŋɪŋ/
- **Part of speech:** noun
- **Vietnamese:** sự nuôi dạy
- **Level:** B2 · IELTS 6.5+
- **Example:** A child's upbringing within a stable household strongly influences their behaviour, values and emotional wellbeing later in life.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/upbringing)

### generation gap
- **IPA:** /dʒenəˈreɪʃən ˌɡæp/
- **Part of speech:** collocation
- **Vietnamese:** khoảng cách thế hệ
- **Level:** B2 · IELTS 6.5+
- **Example:** The generation gap often widens during arguments about technology, since parents and children had completely different upbringings.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/generation-gap)

### spouse
- **IPA:** /spaʊs/
- **Part of speech:** noun
- **Vietnamese:** vợ hoặc chồng
- **Level:** C1 · IELTS 7.0+
- **Example:** Choosing a spouse carefully matters enormously, as divorce can cause lasting emotional damage to both partners and their children.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/spouse)

### adolescence
- **IPA:** /ˌædəˈlesəns/
- **Part of speech:** noun
- **Vietnamese:** tuổi vị thành niên
- **Level:** C1 · IELTS 7.0+
- **Example:** During adolescence, many teenagers argue constantly with their parents, and this generation gap can strain even close families.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/adolescence)

### overprotective
- **IPA:** /ˌəʊvəprəˈtektɪv/
- **Part of speech:** adjective
- **Vietnamese:** bảo bọc quá mức
- **Level:** C1 · IELTS 7.0+
- **Example:** Overprotective parents who monitor every activity throughout adolescence may prevent their children from ever developing genuine independence.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/overprotective)

### nurture
- **IPA:** /ˈnɜːtʃər/
- **Part of speech:** verb
- **Vietnamese:** nuôi dưỡng
- **Level:** C1 · IELTS 7.0+
- **Example:** Parents should nurture each child's individual talents rather than constantly comparing one sibling with another.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/nurture)

### offspring
- **IPA:** /ˈɒfsprɪŋ/
- **Part of speech:** noun
- **Vietnamese:** con cái
- **Level:** C1 · IELTS 7.0+
- **Example:** Unlike most animals, humans nurture their offspring for nearly two decades before the young become fully independent.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/offspring)

---

## Topic: Education & Learning
<!-- meta: slug=education-learning | icon=🎓 -->

### scholarship
- **IPA:** /ˈskɒləʃɪp/
- **Part of speech:** noun
- **Vietnamese:** học bổng
- **Level:** B2 · IELTS 6.5+
- **Example:** Winning a scholarship enabled her to attend university without placing any financial strain on her low-income household.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/scholarship)

### tuition
- **IPA:** /tʃuːˈɪʃən/
- **Part of speech:** noun
- **Vietnamese:** học phí
- **Level:** B2 · IELTS 6.5+
- **Example:** University tuition has risen so sharply in Britain that many students cannot cope without a scholarship or part-time job.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/tuition)

### compulsory
- **IPA:** /kəmˈpʌlsəri/
- **Part of speech:** adjective
- **Vietnamese:** bắt buộc
- **Level:** B2 · IELTS 6.5+
- **Example:** Education is compulsory and largely free of tuition fees in most developed countries until pupils turn sixteen.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/compulsory)

### curriculum
- **IPA:** /kəˈrɪkjələm/
- **Part of speech:** noun
- **Vietnamese:** chương trình giảng dạy
- **Level:** B2 · IELTS 6.5+
- **Example:** Many educators argue that practical life skills should become a compulsory part of the national curriculum.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/curriculum)

### enrol
- **IPA:** /ɪnˈrəʊl/
- **Part of speech:** verb
- **Vietnamese:** đăng ký học
- **Level:** B2 · IELTS 6.5+
- **Example:** Ambitious parents often enrol their offspring in extra evening classes, hoping to give them an academic advantage.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/enrol)

### undergraduate
- **IPA:** /ˌʌndəˈɡrædʒuət/
- **Part of speech:** noun
- **Vietnamese:** sinh viên đại học
- **Level:** B2 · IELTS 6.5+
- **Example:** Most undergraduates in Britain enrol on three-year degree courses immediately after they leave secondary school.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/undergraduate)

### pursue
- **IPA:** /pəˈsjuː/
- **Part of speech:** verb
- **Vietnamese:** theo đuổi
- **Level:** B2 · IELTS 6.5+
- **Example:** She decided to pursue a career in medicine after completing her undergraduate degree in biology.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/pursue)

### extracurricular
- **IPA:** /ˌekstrəkəˈrɪkjələr/
- **Part of speech:** adjective
- **Vietnamese:** ngoại khóa
- **Level:** C1 · IELTS 7.0+
- **Example:** Extracurricular activities such as debating develop valuable skills that the formal curriculum alone cannot provide.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/extracurricular)

### vocational
- **IPA:** /vəʊˈkeɪʃənəl/
- **Part of speech:** adjective
- **Vietnamese:** dạy nghề, hướng nghiệp
- **Level:** C1 · IELTS 7.0+
- **Example:** Rather than pursuing academic degrees, many school leavers now choose vocational training in areas such as plumbing or engineering.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/vocational)

### literacy
- **IPA:** /ˈlɪtərəsi/
- **Part of speech:** noun
- **Vietnamese:** khả năng đọc viết
- **Level:** C1 · IELTS 7.0+
- **Example:** Levels of adult literacy depend partly on upbringing, particularly whether parents read to their children at home.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/literacy)

---

## Topic: Health & Lifestyle
<!-- meta: slug=health-lifestyle | icon=🏥 -->

### hygiene
- **IPA:** /ˈhaɪdʒiːn/
- **Part of speech:** noun
- **Vietnamese:** vệ sinh
- **Level:** B2 · IELTS 6.5+
- **Example:** Many schools now make hand hygiene lessons a compulsory part of the primary curriculum to prevent illness.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/hygiene)

### addiction
- **IPA:** /əˈdɪkʃən/
- **Part of speech:** noun
- **Vietnamese:** chứng nghiện
- **Level:** B2 · IELTS 6.5+
- **Example:** Smartphone addiction often develops during adolescence, when young people are especially vulnerable to peer pressure.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/addiction)

### nutritious
- **IPA:** /njuːˈtrɪʃəs/
- **Part of speech:** adjective
- **Vietnamese:** bổ dưỡng, giàu dinh dưỡng
- **Level:** C1 · IELTS 7.0+
- **Example:** Parents who nurture healthy habits early tend to raise children who prefer nutritious meals to fast food.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/nutritious)

### vaccination
- **IPA:** /ˌvæksɪˈneɪʃən/
- **Part of speech:** noun
- **Vietnamese:** việc tiêm chủng
- **Level:** B2 · IELTS 6.5+
- **Example:** Most parents want their offspring to receive every recommended vaccination before they start primary school.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/vaccination)

### obesity
- **IPA:** /əʊˈbiːsəti/
- **Part of speech:** noun
- **Vietnamese:** bệnh béo phì
- **Level:** C1 · IELTS 7.0+
- **Example:** Childhood obesity is rising because many households replace nutritious home-cooked meals with cheap processed food.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/obesity)

### diagnose
- **IPA:** /ˈdaɪəɡnəʊz/
- **Part of speech:** verb
- **Vietnamese:** chẩn đoán
- **Level:** C1 · IELTS 7.0+
- **Example:** Doctors can now formally diagnose gaming addiction, which is increasingly common among teenagers who play online every night.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/diagnose)

### chronic
- **IPA:** /ˈkrɒnɪk/
- **Part of speech:** adjective
- **Vietnamese:** mãn tính
- **Level:** C1 · IELTS 7.0+
- **Example:** If obesity is not addressed early, patients may develop chronic conditions such as diabetes and heart disease.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/chronic)

### immunity
- **IPA:** /ɪˈmjuːnəti/
- **Part of speech:** noun
- **Vietnamese:** khả năng miễn dịch
- **Level:** C1 · IELTS 7.0+
- **Example:** Widespread vaccination strengthens community immunity, protecting vulnerable groups who cannot be immunised themselves.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/immunity)

### epidemic
- **IPA:** /ˌepɪˈdemɪk/
- **Part of speech:** noun
- **Vietnamese:** dịch bệnh
- **Level:** C1 · IELTS 7.0+
- **Example:** During the last flu epidemic, hospitals reminded the public that basic hygiene measures save lives.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/epidemic)

### sedentary
- **IPA:** /ˈsedəntəri/
- **Part of speech:** adjective
- **Vietnamese:** ít vận động
- **Level:** C2 · IELTS 7.5+
- **Example:** A sedentary lifestyle spent sitting at desks or screens can lead to chronic back pain and heart problems.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/sedentary)

---

## Topic: Work & Careers
<!-- meta: slug=work-careers | icon=💼 -->

### promotion
- **IPA:** /prəˈməʊʃən/
- **Part of speech:** noun
- **Vietnamese:** sự thăng chức
- **Level:** B2 · IELTS 6.5+
- **Example:** Employees who pursue further training are usually the first to be considered for promotion.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/promotion)

### workload
- **IPA:** /ˈwɜːkləʊd/
- **Part of speech:** noun
- **Vietnamese:** khối lượng công việc
- **Level:** C1 · IELTS 7.0+
- **Example:** Teachers frequently complain that an excessive workload leaves them exhausted and causes chronic stress.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/workload)

### resign
- **IPA:** /rɪˈzaɪn/
- **Part of speech:** verb
- **Vietnamese:** xin nghỉ việc, từ chức
- **Level:** B2 · IELTS 6.5+
- **Example:** She decided to resign because her workload had become impossible to manage alongside family commitments.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/resign)

### qualification
- **IPA:** /ˌkwɒlɪfɪˈkeɪʃən/
- **Part of speech:** noun
- **Vietnamese:** bằng cấp, chứng chỉ
- **Level:** B1 · IELTS 6.0+
- **Example:** In many trades, a vocational qualification is worth more to employers than an academic degree.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/qualification)

### internship
- **IPA:** /ˈɪntɜːnʃɪp/
- **Part of speech:** noun
- **Vietnamese:** kỳ thực tập
- **Level:** B2 · IELTS 6.5+
- **Example:** Completing an internship during your undergraduate years gives you practical experience that employers genuinely value.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/internship)

### demanding
- **IPA:** /dɪˈmɑːndɪŋ/
- **Part of speech:** adjective
- **Vietnamese:** đòi hỏi cao, vất vả
- **Level:** B2 · IELTS 6.5+
- **Example:** Her internship at the hospital was demanding, but it confirmed her decision to study medicine.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/demanding)

### negotiate
- **IPA:** /nəˈɡəʊʃieɪt/
- **Part of speech:** verb
- **Vietnamese:** đàm phán, thương lượng
- **Level:** B2 · IELTS 6.5+
- **Example:** After receiving a promotion offer, he tried to negotiate a higher salary and more flexible working hours.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/negotiate)

### work-life balance
- **IPA:** /ˌwɜːklaɪf ˈbæləns/
- **Part of speech:** collocation
- **Vietnamese:** cân bằng công việc và cuộc sống
- **Level:** C1 · IELTS 7.0+
- **Example:** Achieving a healthy work-life balance is difficult when both spouses in a household work full-time.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/work-life-balance)

### entrepreneur
- **IPA:** /ˌɒntrəprəˈnɜːr/
- **Part of speech:** noun
- **Vietnamese:** doanh nhân khởi nghiệp
- **Level:** C1 · IELTS 7.0+
- **Example:** Tired of the corporate world, she resigned from her job to become an entrepreneur selling handmade cosmetics.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/entrepreneur)

### monotonous
- **IPA:** /məˈnɒtənəs/
- **Part of speech:** adjective
- **Vietnamese:** đơn điệu, tẻ nhạt
- **Level:** C2 · IELTS 7.5+
- **Example:** Factory work can feel monotonous and sedentary, which is why many young people prefer more creative careers.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/monotonous)

---

## Topic: Travel & Culture
<!-- meta: slug=travel-culture | icon=✈️ -->

### souvenir
- **IPA:** /ˌsuːvənˈɪər/
- **Part of speech:** noun
- **Vietnamese:** quà lưu niệm
- **Level:** B1 · IELTS 6.0+
- **Example:** Whenever I travel abroad, I buy small souvenirs for my siblings and colleagues at work.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/souvenir)

### destination
- **IPA:** /ˌdestɪˈneɪʃən/
- **Part of speech:** noun
- **Vietnamese:** điểm đến
- **Level:** B1 · IELTS 6.0+
- **Example:** Coastal cities such as Da Nang have become popular destinations for young entrepreneurs seeking both work and leisure.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/destination)

### accommodation
- **IPA:** /əˌkɒməˈdeɪʃən/
- **Part of speech:** noun
- **Vietnamese:** chỗ ở
- **Level:** B1 · IELTS 6.0+
- **Example:** Her scholarship covered tuition fees as well as accommodation in the university halls of residence.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/accommodation)

### cuisine
- **IPA:** /kwɪˈziːn/
- **Part of speech:** noun
- **Vietnamese:** ẩm thực
- **Level:** B2 · IELTS 6.5+
- **Example:** Vietnamese cuisine is admired worldwide because most dishes are fresh, nutritious and relatively inexpensive to prepare.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/cuisine)

### landmark
- **IPA:** /ˈlændmɑːk/
- **Part of speech:** noun
- **Vietnamese:** địa danh nổi tiếng
- **Level:** C1 · IELTS 7.0+
- **Example:** The capital's most famous landmark attracts millions of tourists, whose spending supports countless souvenir stalls nearby.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/landmark)

### custom
- **IPA:** /ˈkʌstəm/
- **Part of speech:** noun
- **Vietnamese:** phong tục
- **Level:** B1 · IELTS 6.0+
- **Example:** During my upbringing, my grandparents taught me local customs like preparing offerings for our ancestors at Tet.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/custom)

### breathtaking
- **IPA:** /ˈbreθˌteɪkɪŋ/
- **Part of speech:** adjective
- **Vietnamese:** đẹp ngoạn mục
- **Level:** B2 · IELTS 6.5+
- **Example:** Ha Long Bay offers breathtaking scenery, which explains why it remains the country's most visited destination.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/breathtaking)

### preserve
- **IPA:** /prɪˈzɜːv/
- **Part of speech:** verb
- **Vietnamese:** bảo tồn
- **Level:** B2 · IELTS 6.5+
- **Example:** Local authorities should preserve traditional customs and crafts before rapid modernisation causes them to disappear entirely.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/preserve)

### authentic
- **IPA:** /ɔːˈθentɪk/
- **Part of speech:** adjective
- **Vietnamese:** chuẩn vị, đích thực
- **Level:** C1 · IELTS 7.0+
- **Example:** Travellers often prefer small family restaurants because they serve authentic local cuisine rather than standardised tourist menus.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/authentic)

### heritage
- **IPA:** /ˈherɪtɪdʒ/
- **Part of speech:** noun
- **Vietnamese:** di sản
- **Level:** C1 · IELTS 7.0+
- **Example:** Governments spend millions preserving cultural heritage sites, yet mass tourism still threatens many ancient monuments.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/heritage)

---

## Topic: Cities & Urban Life
<!-- meta: slug=cities-urban-life | icon=🏙️ -->

### suburb
- **IPA:** /ˈsʌbɜːb/
- **Part of speech:** noun
- **Vietnamese:** vùng ngoại ô
- **Level:** B2 · IELTS 6.5+
- **Example:** Many young households move to the suburbs, where housing is cheaper and streets are quieter.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/suburb)

### commute
- **IPA:** /kəˈmjuːt/
- **Part of speech:** verb
- **Vietnamese:** đi lại hằng ngày đến nơi làm
- **Level:** B1 · IELTS 6.0+
- **Example:** Thousands of office workers commute from the suburbs every morning, spending over an hour on crowded buses.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/commute)

### pedestrian
- **IPA:** /pəˈdestriən/
- **Part of speech:** noun
- **Vietnamese:** người đi bộ
- **Level:** B1 · IELTS 6.0+
- **Example:** If pavements were safer, more pedestrians would walk to work instead of commuting by motorbike.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/pedestrian)

### overcrowded
- **IPA:** /ˌəʊvəˈkraʊdɪd/
- **Part of speech:** adjective
- **Vietnamese:** quá đông đúc
- **Level:** C1 · IELTS 7.0+
- **Example:** Overcrowded hospitals struggled to cope during the recent epidemic, as thousands of patients arrived each day.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/overcrowded)

### inhabitant
- **IPA:** /ɪnˈhæbɪtənt/
- **Part of speech:** noun
- **Vietnamese:** cư dân
- **Level:** B2 · IELTS 6.5+
- **Example:** The city's inhabitants increasingly complain that overcrowded trains make travelling to work stressful and unpleasant.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/inhabitant)

### congestion
- **IPA:** /kənˈdʒestʃən/
- **Part of speech:** noun
- **Vietnamese:** ùn tắc giao thông
- **Level:** C1 · IELTS 7.0+
- **Example:** Traffic congestion during rush hour means my daily commute now takes almost twice as long as before.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/congestion)

### infrastructure
- **IPA:** /ˈɪnfrəˌstrʌktʃər/
- **Part of speech:** noun
- **Vietnamese:** cơ sở hạ tầng
- **Level:** B2 · IELTS 6.5+
- **Example:** Investing in public transport infrastructure is the most effective way for governments to reduce urban congestion.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/infrastructure)

### amenities
- **IPA:** /əˈmiːnətiz/
- **Part of speech:** noun
- **Vietnamese:** tiện ích công cộng
- **Level:** C1 · IELTS 7.0+
- **Example:** New housing estates on the edge of the city often lack amenities, forcing inhabitants to travel far for shopping.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/amenity)

### urban sprawl
- **IPA:** /ˌɜːbən ˈsprɔːl/
- **Part of speech:** collocation
- **Vietnamese:** sự mở rộng đô thị tràn lan
- **Level:** C1 · IELTS 7.0+
- **Example:** Unchecked urban sprawl forces councils to build costly infrastructure across areas that were once farmland.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/urban-sprawl)

### urbanisation
- **IPA:** /ˌɜːbənaɪˈzeɪʃən/
- **Part of speech:** noun
- **Vietnamese:** quá trình đô thị hóa
- **Level:** C1 · IELTS 7.0+
- **Example:** Rapid urbanisation has transformed quiet suburbs into overcrowded districts within a single generation.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/urbanization)

---

## Topic: Technology & Innovation
<!-- meta: slug=technology-innovation | icon=💻 -->

### virtual
- **IPA:** /ˈvɜːtʃuəl/
- **Part of speech:** adjective
- **Vietnamese:** ảo
- **Level:** B2 · IELTS 6.5+
- **Example:** Many undergraduates now attend virtual lectures instead of commuting to overcrowded campuses every day.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/virtual)

### innovation
- **IPA:** /ˌɪnəˈveɪʃən/
- **Part of speech:** noun
- **Vietnamese:** sự đổi mới
- **Level:** B2 · IELTS 6.5+
- **Example:** Technological innovation has transformed urban infrastructure, allowing cities to manage traffic congestion far more efficiently.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/innovation)

### breakthrough
- **IPA:** /ˈbreɪkθruː/
- **Part of speech:** noun
- **Vietnamese:** bước đột phá
- **Level:** B2 · IELTS 6.5+
- **Example:** A recent medical breakthrough could strengthen immunity in patients who suffer from chronic illnesses.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/breakthrough)

### automate
- **IPA:** /ˈɔːtəmeɪt/
- **Part of speech:** verb
- **Vietnamese:** tự động hoá
- **Level:** C1 · IELTS 7.0+
- **Example:** Factories that automate monotonous tasks free their employees to pursue more creative and rewarding work.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/automate)

### cybersecurity
- **IPA:** /ˌsaɪbəsɪˈkjʊərəti/
- **Part of speech:** noun
- **Vietnamese:** an ninh mạng
- **Level:** C1 · IELTS 7.0+
- **Example:** Companies now treat cybersecurity as a priority, offering internships to graduates with strong technical qualifications.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/cybersecurity)

### algorithm
- **IPA:** /ˈælɡərɪðəm/
- **Part of speech:** noun
- **Vietnamese:** thuật toán
- **Level:** C1 · IELTS 7.0+
- **Example:** Social media algorithms can deepen internet addiction by constantly recommending videos that users find irresistible.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/algorithm)

### cutting-edge
- **IPA:** /ˌkʌtɪŋˈedʒ/
- **Part of speech:** adjective
- **Vietnamese:** tối tân, tiên tiến nhất
- **Level:** C1 · IELTS 7.0+
- **Example:** Hospitals equipped with cutting-edge scanners can diagnose serious conditions far earlier than before.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/cutting-edge)

### digital divide
- **IPA:** /ˌdɪdʒɪtəl dɪˈvaɪd/
- **Part of speech:** collocation
- **Vietnamese:** khoảng cách số
- **Level:** C1 · IELTS 7.0+
- **Example:** Governments must address the digital divide, as children from poorer households often lack reliable internet access for study.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/digital-divide)

### surveillance
- **IPA:** /səˈveɪləns/
- **Part of speech:** noun
- **Vietnamese:** sự giám sát
- **Level:** C1 · IELTS 7.0+
- **Example:** Although surveillance cameras help police monitor busy streets, some pedestrians worry that their privacy is being eroded.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/surveillance)

### obsolete
- **IPA:** /ˌɒbsəlˈiːt/
- **Part of speech:** adjective
- **Vietnamese:** lỗi thời
- **Level:** C2 · IELTS 7.5+
- **Example:** Rapid innovation means that expensive devices can become obsolete within a few years of purchase.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/obsolete)

---

## Topic: Media & Advertising
<!-- meta: slug=media-advertising | icon=📢 -->

### campaign
- **IPA:** /kæmˈpeɪn/
- **Part of speech:** noun
- **Vietnamese:** chiến dịch
- **Level:** B1 · IELTS 6.0+
- **Example:** The government launched a nationwide campaign to promote vaccination and improve public hygiene in rural areas.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/campaign)

### slogan
- **IPA:** /ˈsləʊɡən/
- **Part of speech:** noun
- **Vietnamese:** khẩu hiệu
- **Level:** B2 · IELTS 6.5+
- **Example:** Advertisers spent months crafting a catchy slogan for the campaign promoting nutritious breakfast cereals.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/slogan)

### viral
- **IPA:** /ˈvaɪərəl/
- **Part of speech:** adjective
- **Vietnamese:** lan truyền nhanh trên mạng
- **Level:** B2 · IELTS 6.5+
- **Example:** Videos of the breathtaking destination went viral, attracting thousands of tourists within weeks.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/viral)

### persuasive
- **IPA:** /pəˈsweɪsɪv/
- **Part of speech:** adjective
- **Vietnamese:** có sức thuyết phục
- **Level:** B2 · IELTS 6.5+
- **Example:** Skilled entrepreneurs often use persuasive language when they negotiate funding deals with cautious investors.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/persuasive)

### misleading
- **IPA:** /ˌmɪsˈliːdɪŋ/
- **Part of speech:** adjective
- **Vietnamese:** gây hiểu lầm
- **Level:** B2 · IELTS 6.5+
- **Example:** Consumers frequently complain that advertisements promising rapid weight loss are misleading, particularly for those struggling with obesity.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/misleading)

### publicity
- **IPA:** /pʌbˈlɪsəti/
- **Part of speech:** noun
- **Vietnamese:** sự chú ý của công chúng
- **Level:** B2 · IELTS 6.5+
- **Example:** Positive publicity from travel bloggers helped the town preserve its heritage buildings by attracting government funding.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/publicity)

### manipulate
- **IPA:** /məˈnɪpjəleɪt/
- **Part of speech:** verb
- **Vietnamese:** thao túng
- **Level:** C1 · IELTS 7.0+
- **Example:** Critics argue that advertisers manipulate consumers through algorithms that track their online behaviour.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/manipulate)

### censorship
- **IPA:** /ˈsensəʃɪp/
- **Part of speech:** noun
- **Vietnamese:** sự kiểm duyệt
- **Level:** C1 · IELTS 7.0+
- **Example:** Strict censorship of online media raises difficult questions about surveillance and personal freedom in the digital age.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/censorship)

### endorsement
- **IPA:** /ɪnˈdɔːsmənt/
- **Part of speech:** noun
- **Vietnamese:** sự chứng thực, quảng bá (sản phẩm)
- **Level:** C1 · IELTS 7.0+
- **Example:** A celebrity endorsement can transform an unknown brand, though such publicity rarely comes cheap.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/endorsement)

### consumerism
- **IPA:** /kənˈsjuːmərɪzəm/
- **Part of speech:** noun
- **Vietnamese:** chủ nghĩa tiêu dùng
- **Level:** C1 · IELTS 7.0+
- **Example:** Rising consumerism in modern cities encourages inhabitants to replace perfectly functional goods long before they become obsolete.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/consumerism)

---

## Topic: Environment & Sustainability
<!-- meta: slug=environment-sustainability | icon=🌱 -->

### habitat
- **IPA:** /ˈhæbɪtæt/
- **Part of speech:** noun
- **Vietnamese:** môi trường sống
- **Level:** B2 · IELTS 6.5+
- **Example:** Rapid urbanisation has destroyed the natural habitat of many species that once lived on the city's outskirts.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/habitat)

### drought
- **IPA:** /draʊt/
- **Part of speech:** noun
- **Vietnamese:** hạn hán
- **Level:** B2 · IELTS 6.5+
- **Example:** After three years of severe drought, the inhabitants of rural villages struggled to find enough clean water.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/drought)

### renewable
- **IPA:** /rɪˈnjuːəbəl/
- **Part of speech:** adjective
- **Vietnamese:** tái tạo được
- **Level:** B2 · IELTS 6.5+
- **Example:** Recent breakthroughs in battery technology have made renewable energy far more reliable than it was a decade ago.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/renewable)

### ecosystem
- **IPA:** /ˈiːkəʊˌsɪstəm/
- **Part of speech:** noun
- **Vietnamese:** hệ sinh thái
- **Level:** B2 · IELTS 6.5+
- **Example:** Coral reefs are among the most fragile ecosystems on Earth, and urgent action is needed to preserve them.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/ecosystem)

### emission
- **IPA:** /ɪˈmɪʃən/
- **Part of speech:** noun
- **Vietnamese:** khí thải
- **Level:** B2 · IELTS 6.5+
- **Example:** One effective way to cut carbon emissions is to reduce traffic congestion by improving public transport.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/emission)

### sustainable
- **IPA:** /səˈsteɪnəbəl/
- **Part of speech:** adjective
- **Vietnamese:** bền vững
- **Level:** B2 · IELTS 6.5+
- **Example:** A truly sustainable economy cannot be built without large-scale investment in renewable energy sources.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/sustainable)

### contaminate
- **IPA:** /kənˈtæmɪneɪt/
- **Part of speech:** verb
- **Vietnamese:** làm ô nhiễm
- **Level:** C1 · IELTS 7.0+
- **Example:** Factories that dump untreated waste into rivers can contaminate the water supply and cause serious epidemics.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/contaminate)

### deforestation
- **IPA:** /diːˌfɒrɪˈsteɪʃən/
- **Part of speech:** noun
- **Vietnamese:** nạn phá rừng
- **Level:** C1 · IELTS 7.0+
- **Example:** Widespread deforestation in the Amazon has destroyed the habitats of countless species and accelerated climate change.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/deforestation)

### carbon footprint
- **IPA:** /ˌkɑːbən ˈfʊtprɪnt/
- **Part of speech:** collocation
- **Vietnamese:** dấu chân carbon
- **Level:** B2 · IELTS 6.5+
- **Example:** Cycling to work instead of commuting by car is a simple way to reduce your personal carbon footprint.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/carbon-footprint)

### biodiversity
- **IPA:** /ˌbaɪəʊdaɪˈvɜːsəti/
- **Part of speech:** noun
- **Vietnamese:** đa dạng sinh học
- **Level:** C1 · IELTS 7.0+
- **Example:** Scientists warn that declining biodiversity threatens the stability of every ecosystem on which humans depend.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/biodiversity)

---

## Topic: Society & Global Issues
<!-- meta: slug=society-global-issues | icon=🌍 -->

### policy
- **IPA:** /ˈpɒləsi/
- **Part of speech:** noun
- **Vietnamese:** chính sách
- **Level:** B1 · IELTS 6.0+
- **Example:** The government's new education policy will make English compulsory from the first year of primary school.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/policy)

### refugee
- **IPA:** /ˌrefjuˈdʒiː/
- **Part of speech:** noun
- **Vietnamese:** người tị nạn
- **Level:** B2 · IELTS 6.5+
- **Example:** Thousands of refugees fleeing the conflict were given temporary accommodation in neighbouring countries.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/refugee)

### diversity
- **IPA:** /daɪˈvɜːsəti/
- **Part of speech:** noun
- **Vietnamese:** sự đa dạng
- **Level:** B2 · IELTS 6.5+
- **Example:** Cities with great cultural diversity often offer a wide range of cuisines, festivals and traditions.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/diversity)

### welfare
- **IPA:** /ˈwelfeər/
- **Part of speech:** noun
- **Vietnamese:** phúc lợi
- **Level:** B2 · IELTS 6.5+
- **Example:** Many argue that welfare policies should focus on helping unemployed people gain qualifications rather than simply providing money.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/welfare)

### inequality
- **IPA:** /ˌɪnɪˈkwɒləti/
- **Part of speech:** noun
- **Vietnamese:** sự bất bình đẳng
- **Level:** B2 · IELTS 6.5+
- **Example:** Offering scholarships to students from poorer families is one practical way of reducing educational inequality.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/inequality)

### globalisation
- **IPA:** /ˌɡləʊbəlaɪˈzeɪʃən/
- **Part of speech:** noun
- **Vietnamese:** toàn cầu hoá
- **Level:** B2 · IELTS 6.5+
- **Example:** Globalisation has brought cutting-edge technology to developing countries, but it has also encouraged excessive consumerism.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/globalisation)

### implement
- **IPA:** /ˈɪmplɪment/
- **Part of speech:** verb
- **Vietnamese:** thực hiện, thi hành
- **Level:** B2 · IELTS 6.5+
- **Example:** Health officials implemented a nationwide vaccination programme to protect young children against the outbreak of disease.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/implement)

### legislation
- **IPA:** /ˌledʒɪˈsleɪʃən/
- **Part of speech:** noun
- **Vietnamese:** luật pháp
- **Level:** C1 · IELTS 7.0+
- **Example:** Strict legislation is needed to prevent companies from making misleading claims in their advertisements.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/legislation)

### humanitarian
- **IPA:** /hjuːˌmænɪˈteəriən/
- **Part of speech:** adjective
- **Vietnamese:** nhân đạo
- **Level:** C1 · IELTS 7.0+
- **Example:** International humanitarian organisations delivered food and medicine to refugees affected by the prolonged drought.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/humanitarian)

### subsidy
- **IPA:** /ˈsʌbsɪdi/
- **Part of speech:** noun
- **Vietnamese:** khoản trợ cấp
- **Level:** C1 · IELTS 7.0+
- **Example:** Government subsidies for solar panels have encouraged more households to switch to sustainable energy sources.
- **Source:** [Cambridge Dictionary](https://dictionary.cambridge.org/dictionary/english/subsidy)

---
