/*
 * ARC Social — all English and Marathi website text lives in this one file.
 *
 * Editing:
 *  - Change wording here only; pages refer to these keys and need no edits.
 *  - Keep both blocks (en / mr) in the same order with the same keys.
 *  - Marathi lines marked  // REVIEW  are drafts awaiting a native-speaker check:
 *    edit if needed, then delete the marker.
 *  - Values may contain <br> where a page shows a line break.
 *
 * Adding text to a page:
 *  1. Add the key and wording to BOTH blocks below.
 *  2. In the HTML, mark the element:
 *       data-i18n="key"            plain text
 *       data-i18n-html="key"       text containing <br>
 *       data-i18n-attr="alt:key"   attributes (placeholder, alt, aria-label, content)
 *  3. In JavaScript, use ARC.t("key").
 *
 * Key names: common.* = shared header/nav/footer, meta.* = browser tab title and
 * description, msg.* / reels.* = text created by JavaScript, otherwise page.*
 */
window.ARC_I18N = {
  en: {
    // ---- meta.home
    "meta.home.description": "ARC Social Library in Aundh, Pune: Marathi & English books, 1.25 lakh titles via Pune Marathi Granthalay, plus art, reading & craft activities.",
    "meta.home.title": "ARC Social Library in Pune (Aundh) | Marathi & English Books",

    // ---- meta.catalogue
    "meta.catalogue.description": "Search ARC Social's Marathi and English library catalogue by title, author, genre and age group. A community library in Aundh, Pune.",
    "meta.catalogue.title": "Search the Library Catalogue | ARC Social, Aundh Pune",

    // ---- meta.activities
    "meta.activities.description": "Art, reading and craft activities for children and adults at ARC Social, a community library in Aundh, Pune. See what's coming up.",
    "meta.activities.title": "Art, Reading & Craft Activities in Aundh, Pune | ARC Social",

    // ---- meta.gallery
    "meta.gallery.description": "Photos and Instagram reels from reading sessions, art and craft activities and events at ARC Social Library in Aundh, Pune.",
    "meta.gallery.title": "Gallery & Reels | ARC Social Library, Aundh",

    // ---- meta.about
    "meta.about.description": "ARC Social is a neighbourhood library in Aundh, Pune with Marathi and English books and a tie-up with Pune Marathi Granthalay for 1.25 lakh titles.",
    "meta.about.title": "About ARC Social, a Community Library in Aundh, Pune",

    // ---- meta.visit
    "meta.visit.description": "ARC Social Library, Chintamani Nagar, Sanewadi, Aundh, Pune 411007. Open Mon-Sat 10am-1pm & 5pm-8pm. Call +91 84689 19411.",
    "meta.visit.title": "Visit ARC Social Library: Address & Timings, Aundh Pune",

    // ---- meta.booklist
    "meta.booklist.description": "Genre-wise book lists from the Pune Marathi Granthalay collection of 1.25 lakh books, available to ARC Social members in Aundh, Pune.",
    "meta.booklist.title": "Pune Marathi Granthalay Book List by Genre | ARC Social",

    // ---- common.announcement
    "common.announcement.your-neighbourhood-library": "YOUR NEIGHBOURHOOD LIBRARY",
    "common.announcement.aundh-pune-mon-sat": "Aundh, Pune · Mon–Sat",

    // ---- common.nav
    "common.nav.home": "Home",
    "common.nav.the-library": "The library",
    "common.nav.activities": "Activities",
    "common.nav.our-moments": "Our moments",
    "common.nav.about": "About",
    "common.nav.visit": "Visit",

    // ---- common.header
    "common.header.explore-books": "Explore books ↗︎",

    // ---- common.footer
    "common.footer.a-neighbourhood-space-for-books": "A neighbourhood space for books, ideas and people.",
    "common.footer.arc-social-aundh-pune": "© ARC Social · Aundh, Pune",

    // ---- common.mobilenav
    "common.mobilenav.aria.quick-navigation": "Quick navigation",
    "common.mobilenav.home": "Home",
    "common.mobilenav.books": "Books",
    "common.mobilenav.activities": "Activities",
    "common.mobilenav.memories": "Memories",
    "common.mobilenav.visit": "Visit",

    // ---- home
    "home.a-community-library-in-aundh": "A COMMUNITY LIBRARY IN AUNDH",
    "home.a-little-space-a-world": "A little space.<br>A world of stories.",
    "home.come-for-the-books-stay": "Come for the books. Stay for the conversations, creativity and community. Discover Marathi and English reading, and activities for curious minds of every age.",
    "home.find-your-next-read": "Find your next read",
    "home.see-whats-happening": "See what's happening",
    "home.books-within-reach": "Books within reach",
    "home.through-our-association-with-pune": "Through our association with Pune Marathi Granthalay",
    "home.alt.warm-welcoming-library-shelves": "Warm, welcoming library shelves",
    "home.alt.hero-childrens-corner": "Colourful shelves in the children's book corner",
    "home.alt.hero-children-drawing": "Children drawing and colouring together on a rug",
    "home.alt.hero-library-shelves": "Rows of bookshelves and a display table at the library",
    "home.a-place-to-belong": "A place to belong",
    "home.read-learn-make-friends": "Read, learn, make friends.",
    "home.a-good-book-is-waiting": "A GOOD BOOK IS WAITING",
    "home.find-your-next-favourite-read": "Find your next<br>favourite read.",
    "home.explore-marathi-and-english-books": "Explore Marathi and English books for children, teens and adults. Search by title or author, and narrow it down by genre or age group.",
    "home.the-arc-social-book-catalogue": "THE ARC SOCIAL BOOK CATALOGUE",
    "home.marathi-english": "Marathi + English",
    "home.search-by-book-title-or": "Search by book title or author",
    "home.placeholder.search-by-book-title": "Search by book title or author…",
    "home.search": "Search",
    "home.start-with-a-title-or": "Type at least 3 characters of a title or author, or open the catalogue for all filters.",
    "home.search-full-catalogue": "Search full catalogue",
    "home.a-big-collection-easier-to": "A BIG COLLECTION, EASIER TO EXPLORE",
    "home.one-place-for-all-your": "A treasure trove of 1.25L books<br>from Pune Marathi Granthalay.",
    "home.find-books-by-author-genre": "Browse the book lists by genre: history, poetry, novels and more.",
    "home.browse-the-book-lists": "Browse the book lists",
    "home.explore-arc-social": "EXPLORE ARC SOCIAL",
    "home.a-place-for-every-kind": "A place for every kind of curiosity.",
    "home.activities": "Activities",
    "home.read-make-and-learn": "Read, make and learn",
    "home.our-moments": "Our moments",
    "home.photos-and-reels": "Photos and Reels",
    "home.about-us": "About us",
    "home.our-story-and-purpose": "Our story and purpose",
    "home.visit-us": "Visit us",
    "home.hours-and-directions": "Hours and directions",

    // ---- catalogue
    "catalogue.the-arc-social-collection": "THE ARC SOCIAL COLLECTION",
    "catalogue.find-a-book-to-get": "Find a book<br>to get lost in.",
    "catalogue.explore-our-marathi-and-english": "Explore our Marathi and English collection. Search by title or author, or narrow things down by genre and age group.",
    "catalogue.alt.library-bookshelves": "Library bookshelves",
    "catalogue.book-discovery": "BOOK DISCOVERY",
    "catalogue.what-would-you-like-to": "What would you like to read?",
    "catalogue.placeholder.search-by-title-or": "Search by title or author…",
    "catalogue.search": "Search →",
    "catalogue.filter.genre.label": "GENRE",
    "catalogue.filter.genre.all-genres": "All genres",
    "catalogue.filter.age.label": "AGE GROUP",
    "catalogue.filter.age.all-age-groups": "All age groups",
    "catalogue.clear-filters": "Clear filters",
    "catalogue.msg.prompt": "Type at least 3 characters of a title or author, or choose a genre or age group, then press Search.",
    "catalogue.msg.min-chars": "Type at least 3 characters of a title or author, or choose a genre or age group.",
    "catalogue.msg.searching": "Searching the catalogue…",
    "catalogue.msg.found-one": "1 book found",
    "catalogue.msg.found-many": "{n} books found",
    "catalogue.msg.no-results": "No books found. Try a different spelling or fewer filters.",
    "catalogue.msg.error": "Sorry, the catalogue could not be reached.",
    "catalogue.msg.try-again": "Try again",
    "catalogue.aria.jump-to-letter": "Jump to letter",
    "catalogue.pmg-badge": "From the Pune Marathi Granthalay collection",
    "catalogue.detail.author": "Author",
    "catalogue.detail.genre": "Genre",
    "catalogue.detail.age": "Age group",
    "catalogue.detail.number": "Book number",
    "catalogue.detail.close": "Close",
    "catalogue.detail.loading": "Loading details…",
    "catalogue.detail.no-info": "No further information available.",

    // ---- activities
    "activities.more-than-just-books": "MORE THAN JUST BOOKS",
    "activities.good-things-happen-here": "Good things<br>happen here.",
    "activities.reading-circles-art-craft-and": "Reading circles, art, craft and conversations. Our activities bring neighbours together and give ideas room to grow.",
    "activities.alt.community-gathering": "Community gathering",
    "activities.community": "COMMUNITY",
    "activities.make-time-for-good-company": "Make time for good company.",
    "activities.shared-moments-new-connections": "Shared moments, new connections.",
    "activities.alt.art-materials": "Art materials",
    "activities.create": "CREATE",
    "activities.make-something": "Make something",
    "activities.art-craft-creativity": "Art, craft & creativity",
    "activities.alt.learning-space": "Learning space",
    "activities.learn": "LEARN",
    "activities.grow-curious": "Grow curious",
    "activities.ideas-discovery-learning": "Ideas, discovery & learning",
    "activities.want-to-join-an-activity": "Want to join an activity?",
    "activities.follow-our-updates-or-get": "Follow our updates or get in touch with the library.",
    "activities.follow-arcsoocial": "Follow @arcsoocial ↗︎",

    // ---- gallery
    "gallery.photographs-from-our-community": "PHOTOGRAPHS FROM OUR COMMUNITY",
    "gallery.little-moments-together": "Little moments,<br>together.",
    "gallery.a-glimpse-of-the-people": "A glimpse of the people, pages, activities and friendships that make ARC Social what it is.",
    "gallery.alt.library-bookshelves": "Library bookshelves",
    "gallery.at-the-library": "AT THE LIBRARY",
    "gallery.alt.creative-writing": "Creative writing",
    "gallery.creative-moments": "CREATIVE MOMENTS",
    "gallery.alt.books-and-study": "Books and study",
    "gallery.book-love": "BOOK LOVE",
    "gallery.alt.reader-enjoying-a-book": "Reader enjoying a book",
    "gallery.slow-down-read": "SLOW DOWN & READ",
    "gallery.a-little-more-arc-social": "A LITTLE MORE ARC SOCIAL",
    "gallery.watch-what-were-up-to": "Watch what we're up to.",
    "gallery.aria.arc-social-instagram-reels": "ARC Social Instagram Reels",
    "gallery.loading-instagram-reels": "Loading Instagram Reels…",

    // ---- about
    "about.a-neighbourhood-space-in-aundh": "A NEIGHBOURHOOD SPACE IN AUNDH",
    "about.a-library-is-more-than": "A library is<br>more than books.",
    "about.arc-social-is-a-welcoming": "ARC Social is a welcoming community space to read, create, learn and connect.",
    "about.our-story": "OUR STORY",
    "about.rooted-in-books-growing-through": "Rooted in books. Growing through community.",
    "about.arc-social-brings-people-together": "ARC Social brings people together around the joy of reading and shared experiences. Our collection includes Marathi and English books, and our activities create opportunities for neighbours of every age to learn and participate.",
    "about.through-our-association-with-pune": "Through our association with Pune Marathi Granthalay, readers can access a wider network of more than 1.25 lakh books.",
    "about.explore-the-collection": "Explore the collection ↗︎",
    "about.what-matters-to-us": "WHAT MATTERS TO US",
    "about.read-create-connect": "Read. Create. Connect.",
    "about.read": "Read",
    "about.discover-stories-and-ideas-in": "Discover stories and ideas in Marathi and English.",
    "about.create": "Create",
    "about.make-room-for-art-craft": "Make room for art, craft, curiosity and expression.",
    "about.connect": "Connect",
    "about.build-friendships-and-a-stronger": "Build friendships and a stronger neighbourhood.",

    // ---- visit
    "visit.come-say-hello": "COME SAY HELLO",
    "visit.your-next-favourite-corner-is": "Your next favourite<br>corner is in Aundh.",
    "visit.drop-in-to-browse-borrow": "Drop in to browse, borrow, join an activity or simply find your next good read. We'd love to see you.",
    "visit.find-your-way-here": "FIND YOUR WAY HERE",
    "visit.well-keep-a-book-ready": "We'll keep a book ready for you.",
    "visit.get-directions": "Get directions ↗︎",
    "visit.find-us": "FIND US",
    "visit.chintamani-nagar-sanewadi-aundh-pune": "Chintamani Nagar, Sanewadi,<br>Aundh, Pune 411007",
    "visit.library-hours": "LIBRARY HOURS",
    "visit.monday-saturday-10-am-1": "Monday – Saturday<br>10 am – 1 pm · 5 pm – 8 pm",
    "visit.get-in-touch": "GET IN TOUCH",
    "visit.whatsapp": "Message us on WhatsApp",

    // ---- booklist
    "booklist.pune-marathi-granthalay": "PUNE MARATHI GRANTHALAY",
    "booklist.a-treasure-trove": "A treasure trove<br>of 1.25L books.",
    "booklist.browse-the-book-lists": "Browse the book lists by genre. Each list opens as a PDF in a new tab. Ask us at the library to borrow any book.",
    "booklist.aria.book-lists-by-genre": "Book lists by genre",
    "booklist.alt.shelves-of-marathi-books": "Shelves of Marathi books",
    "booklist.genre.spirituality": "Spirituality",
    "booklist.genre.biography": "Biography",
    "booklist.genre.history": "History",
    "booklist.genre.english": "English",
    "booklist.genre.poetry": "Poetry",
    "booklist.genre.essays": "Essays",
    "booklist.genre.drama": "Drama",
    "booklist.genre.travel": "Travel",
    "booklist.genre.mythology": "Mythology",
    "booklist.genre.stories": "Stories",
    "booklist.genre.novels": "Novels",

    // ---- msg
    "msg.catalogue.cleared": "Filters cleared.",

    // ---- reels
    "reels.reel-1": "Reading and books",
    "reels.reel-2": "Community moments",
    "reels.reel-3": "Creative activities",
    "reels.reel-4": "At ARC Social",
    "reels.default-title": "ARC Social on Instagram",
    "reels.view-on-instagram": "View this Reel on Instagram",
    "reels.empty": "New Reels will appear here soon.",
  },

  mr: {
    // ---- meta.home
    "meta.home.description": "औंध, पुणे येथील ARC Social वाचनालय: मराठी आणि इंग्रजी पुस्तके, पुणे मराठी ग्रंथालयाद्वारे १.२५ लाख पुस्तके, आणि कला, वाचन व हस्तकला उपक्रम.",  // REVIEW
    "meta.home.title": "पुणे (औंध) येथील ARC Social वाचनालय | मराठी आणि इंग्रजी पुस्तके",  // REVIEW

    // ---- meta.catalogue
    "meta.catalogue.description": "ARC Social च्या मराठी आणि इंग्रजी पुस्तकांचा संग्रह शीर्षक, लेखक, प्रकार आणि वयोगटानुसार शोधा. औंध, पुणे येथील सामुदायिक वाचनालय.",  // REVIEW
    "meta.catalogue.title": "वाचनालयाचा संग्रह शोधा | ARC Social, औंध पुणे",  // REVIEW

    // ---- meta.activities
    "meta.activities.description": "औंध, पुणे येथील ARC Social सामुदायिक वाचनालयात मुले आणि मोठ्यांसाठी कला, वाचन आणि हस्तकला उपक्रम.",  // REVIEW
    "meta.activities.title": "औंध, पुणे येथील कला, वाचन आणि हस्तकला उपक्रम | ARC Social",  // REVIEW

    // ---- meta.gallery
    "meta.gallery.description": "औंध, पुणे येथील ARC Social वाचनालयातील वाचन, कला, हस्तकला उपक्रम आणि कार्यक्रमांचे फोटो आणि इन्स्टाग्राम रील्स.",  // REVIEW
    "meta.gallery.title": "फोटो आणि रील्स | ARC Social वाचनालय, औंध",  // REVIEW

    // ---- meta.about
    "meta.about.description": "ARC Social हे औंध, पुणे येथील मराठी आणि इंग्रजी पुस्तकांचे वाचनालय आहे. पुणे मराठी ग्रंथालयाशी करारामुळे १.२५ लाख पुस्तके उपलब्ध.",  // REVIEW
    "meta.about.title": "ARC Social बद्दल: औंध, पुणे येथील सामुदायिक वाचनालय",  // REVIEW

    // ---- meta.visit
    "meta.visit.description": "ARC Social वाचनालय, चिंतामणी नगर, सानेवाडी, औंध, पुणे ४११००७. सोम–शनि सकाळी १०–१ आणि सायं ५–८. फोन +91 84689 19411.",  // REVIEW
    "meta.visit.title": "ARC Social वाचनालयाला भेट द्या: पत्ता आणि वेळ, औंध पुणे",  // REVIEW

    // ---- meta.booklist
    "meta.booklist.description": "पुणे मराठी ग्रंथालयाच्या १.२५ लाख पुस्तकांच्या संग्रहातील प्रकारानुसार याद्या, औंध येथील ARC Social सदस्यांसाठी उपलब्ध.",  // REVIEW
    "meta.booklist.title": "पुणे मराठी ग्रंथालय पुस्तक यादी प्रकारानुसार | ARC Social",  // REVIEW

    // ---- common.announcement
    "common.announcement.your-neighbourhood-library": "तुमची हक्काची वाचनजागा",
    "common.announcement.aundh-pune-mon-sat": "औंध, पुणे · सोम–शनि",  // REVIEW

    // ---- common.nav
    "common.nav.home": "मुख्यपृष्ठ",
    "common.nav.the-library": "पुस्तक संग्रह",
    "common.nav.activities": "उपक्रम",
    "common.nav.our-moments": "आठवणी",
    "common.nav.about": "आमच्याबद्दल",
    "common.nav.visit": "भेट द्या",

    // ---- common.header
    "common.header.explore-books": "पुस्तके पाहा ↗︎",

    // ---- common.footer
    "common.footer.a-neighbourhood-space-for-books": "पुस्तके, कल्पना आणि माणसांसाठी आपली हक्काची जागा.",
    "common.footer.arc-social-aundh-pune": "© ARC Social · औंध, पुणे",  // REVIEW

    // ---- common.mobilenav
    "common.mobilenav.aria.quick-navigation": "झटपट मार्गदर्शन",  // REVIEW
    "common.mobilenav.home": "मुख्य",
    "common.mobilenav.books": "पुस्तके",
    "common.mobilenav.activities": "उपक्रम",
    "common.mobilenav.memories": "आठवणी",
    "common.mobilenav.visit": "भेट",

    // ---- home
    "home.a-community-library-in-aundh": "औंधमधील सामुदायिक वाचनालय",  // REVIEW
    "home.a-little-space-a-world": "छोटीशी जागा.<br>गोष्टींचं मोठं विश्व.",
    "home.come-for-the-books-stay": "पुस्तकांसाठी या. गप्पा, सर्जनशीलता आणि आपलेपणासाठी थांबा. मराठी आणि इंग्रजी पुस्तकं, तसेच सर्व वयोगटांसाठी उपक्रम अनुभवायला या.",
    "home.find-your-next-read": "तुमचं पुढचं पुस्तक शोधा",
    "home.see-whats-happening": "आगामी उपक्रम पाहा",
    "home.books-within-reach": "पुस्तके तुमच्या आवाक्यात",  // REVIEW
    "home.through-our-association-with-pune": "पुणे मराठी ग्रंथालयाच्या सहकार्याने",  // REVIEW
    "home.alt.warm-welcoming-library-shelves": "आपुलकीने स्वागत करणारी वाचनालयातील पुस्तकांची कपाटे",  // REVIEW
    "home.alt.hero-childrens-corner": "मुलांच्या पुस्तक कोपऱ्यातील रंगीबेरंगी कपाटे",  // REVIEW
    "home.alt.hero-children-drawing": "सतरंजीवर एकत्र चित्र काढणारी व रंगवणारी मुले",  // REVIEW
    "home.alt.hero-library-shelves": "वाचनालयातील पुस्तकांच्या रांगा आणि प्रदर्शन टेबल",  // REVIEW
    "home.a-place-to-belong": "आपलीशी वाटणारी जागा",  // REVIEW
    "home.read-learn-make-friends": "वाचा, शिका, मित्र जोडा.",  // REVIEW
    "home.a-good-book-is-waiting": "एक छान पुस्तक तुमची वाट पाहत आहे",  // REVIEW
    "home.find-your-next-favourite-read": "तुमचे पुढचे<br>आवडते पुस्तक शोधा.",  // REVIEW
    "home.explore-marathi-and-english-books": "मुले, किशोरवयीन आणि प्रौढांसाठी मराठी व इंग्रजी पुस्तके पाहा. शीर्षक, लेखक, प्रकार किंवा वयोगटानुसार पुस्तक संग्रहात शोधा.",  // REVIEW
    "home.the-arc-social-book-catalogue": "ARC SOCIAL पुस्तक सूची",  // REVIEW
    "home.marathi-english": "मराठी + इंग्रजी",  // REVIEW
    "home.search-by-book-title-or": "पुस्तकाचे नाव किंवा लेखक शोधा",  // REVIEW
    "home.placeholder.search-by-book-title": "पुस्तकाचे नाव किंवा लेखक शोधा…",
    "home.search": "शोधा",  // REVIEW
    "home.start-with-a-title-or": "पुस्तकाचे नाव किंवा लेखकाची किमान ३ अक्षरे लिहा, किंवा सर्व फिल्टरसाठी पुस्तक संग्रह उघडा.",  // REVIEW
    "home.search-full-catalogue": "संपूर्ण पुस्तक संग्रहात शोधा",  // REVIEW
    "home.a-big-collection-easier-to": "मोठा संग्रह, शोधायला सोपा",  // REVIEW
    "home.one-place-for-all-your": "पुणे मराठी ग्रंथालयाच्या<br>१.२५ लाख पुस्तकांचा खजिना.",  // REVIEW
    "home.find-books-by-author-genre": "प्रकारानुसार पुस्तकांच्या याद्या पाहा: इतिहास, कविता, कादंबरी आणि बरेच काही.",  // REVIEW
    "home.browse-the-book-lists": "पुस्तकांच्या याद्या पाहा",  // REVIEW
    "home.explore-arc-social": "ARC SOCIAL अनुभव",
    "home.a-place-for-every-kind": "प्रत्येक जिज्ञासेसाठी एक खास जागा.",
    "home.activities": "उपक्रम",
    "home.read-make-and-learn": "वाचा, घडवा आणि शिका",
    "home.our-moments": "आमच्या आठवणी",
    "home.photos-and-reels": "फोटो आणि रील्स",
    "home.about-us": "आमच्याबद्दल",
    "home.our-story-and-purpose": "आमची गोष्ट आणि उद्देश",
    "home.visit-us": "भेट द्या",
    "home.hours-and-directions": "वेळा आणि पत्ता",

    // ---- catalogue
    "catalogue.the-arc-social-collection": "ARC SOCIAL पुस्तक संग्रह",
    "catalogue.find-a-book-to-get": "पुस्तकांच्या विश्वात<br>हरवून जा.",
    "catalogue.explore-our-marathi-and-english": "आमच्या मराठी आणि इंग्रजी पुस्तक संग्रहातून तुमचे आवडते पुस्तक शोधा. शीर्षक किंवा लेखकानुसार शोधा, किंवा प्रकार आणि वयोगट निवडा.",  // REVIEW
    "catalogue.alt.library-bookshelves": "वाचनालयातील पुस्तकांची कपाटे",  // REVIEW
    "catalogue.book-discovery": "पुस्तकांचा शोध",  // REVIEW
    "catalogue.what-would-you-like-to": "आज काय वाचायला आवडेल?",
    "catalogue.placeholder.search-by-title-or": "पुस्तकाचे नाव किंवा लेखक शोधा…",
    "catalogue.search": "शोधा →",
    "catalogue.filter.genre.label": "प्रकार",
    "catalogue.filter.genre.all-genres": "सर्व प्रकार",  // REVIEW
    "catalogue.filter.age.label": "वयोगट",
    "catalogue.filter.age.all-age-groups": "कोणताही वयोगट",  // REVIEW
    "catalogue.clear-filters": "फिल्टर काढा",
    "catalogue.msg.prompt": "पुस्तकाचे नाव किंवा लेखकाची किमान ३ अक्षरे लिहा, किंवा प्रकार अथवा वयोगट निवडा, आणि शोधा दाबा.",  // REVIEW
    "catalogue.msg.min-chars": "पुस्तकाचे नाव किंवा लेखकाची किमान ३ अक्षरे लिहा, किंवा प्रकार अथवा वयोगट निवडा.",  // REVIEW
    "catalogue.msg.searching": "पुस्तके शोधत आहोत…",  // REVIEW
    "catalogue.msg.found-one": "१ पुस्तक सापडले",  // REVIEW
    "catalogue.msg.found-many": "{n} पुस्तके सापडली",  // REVIEW
    "catalogue.msg.no-results": "पुस्तक सापडले नाही. वेगळे शब्दलेखन किंवा कमी फिल्टर वापरून पाहा.",  // REVIEW
    "catalogue.msg.error": "क्षमस्व, पुस्तक संग्रहाशी जोडणी होऊ शकली नाही.",  // REVIEW
    "catalogue.msg.try-again": "पुन्हा प्रयत्न करा",  // REVIEW
    "catalogue.aria.jump-to-letter": "अक्षरावर जा",  // REVIEW
    "catalogue.pmg-badge": "पुणे मराठी ग्रंथालयाच्या संग्रहातील पुस्तक",  // REVIEW
    "catalogue.detail.author": "लेखक",  // REVIEW
    "catalogue.detail.genre": "प्रकार",  // REVIEW
    "catalogue.detail.age": "वयोगट",  // REVIEW
    "catalogue.detail.number": "पुस्तक क्रमांक",  // REVIEW
    "catalogue.detail.close": "बंद करा",  // REVIEW
    "catalogue.detail.loading": "माहिती आणत आहोत…",  // REVIEW
    "catalogue.detail.no-info": "अधिक माहिती उपलब्ध नाही.",  // REVIEW

    // ---- activities
    "activities.more-than-just-books": "पुस्तकांपलीकडचे विश्व",
    "activities.good-things-happen-here": "इथे घडतात<br>छान छान गोष्टी.",
    "activities.reading-circles-art-craft-and": "वाचनकट्टा, कला, हस्तकला आणि गप्पा. आमचे उपक्रम शेजाऱ्यांना एकत्र आणतात आणि कल्पनांना नवी दिशा देतात.",
    "activities.alt.community-gathering": "सामुदायिक मेळावा",  // REVIEW
    "activities.community": "समुदाय",  // REVIEW
    "activities.make-time-for-good-company": "एकत्र येऊया, आनंद वाटूया.",
    "activities.shared-moments-new-connections": "सामायिक क्षण, नवी नाती.",
    "activities.alt.art-materials": "कला साहित्य",  // REVIEW
    "activities.create": "निर्मिती",  // REVIEW
    "activities.make-something": "काहीतरी सुंदर घडवा",
    "activities.art-craft-creativity": "कला, हस्तकला आणि सर्जनशीलता",
    "activities.alt.learning-space": "शिकण्याची जागा",  // REVIEW
    "activities.learn": "शिक्षण",  // REVIEW
    "activities.grow-curious": "जिज्ञासा वाढवा",
    "activities.ideas-discovery-learning": "कल्पना, शोध आणि शिक्षण",
    "activities.want-to-join-an-activity": "उपक्रमात सहभागी व्हायचे आहे?",
    "activities.follow-our-updates-or-get": "आमच्या अपडेट्स पाहा किंवा ग्रंथालयाशी संपर्क साधा.",
    "activities.follow-arcsoocial": "@arcsoocial ला फॉलो करा ↗︎",  // REVIEW

    // ---- gallery
    "gallery.photographs-from-our-community": "आपल्या समुदायातील क्षण",
    "gallery.little-moments-together": "एकत्र अनुभवलेले<br>छोटे छोटे क्षण.",
    "gallery.a-glimpse-of-the-people": "ARC Social घडवणारी माणसे, पुस्तके, उपक्रम आणि मैत्री यांची एक छोटीशी झलक.",
    "gallery.alt.library-bookshelves": "वाचनालयातील पुस्तकांची कपाटे",  // REVIEW
    "gallery.at-the-library": "वाचनालयात",  // REVIEW
    "gallery.alt.creative-writing": "सर्जनशील लेखन",  // REVIEW
    "gallery.creative-moments": "सर्जनशील क्षण",  // REVIEW
    "gallery.alt.books-and-study": "पुस्तके आणि अभ्यास",  // REVIEW
    "gallery.book-love": "पुस्तकप्रेम",  // REVIEW
    "gallery.alt.reader-enjoying-a-book": "पुस्तक वाचनाचा आनंद घेणारा वाचक",  // REVIEW
    "gallery.slow-down-read": "निवांत वाचा",  // REVIEW
    "gallery.a-little-more-arc-social": "ARC Social ची आणखी एक झलक",  // REVIEW
    "gallery.watch-what-were-up-to": "आमचे उपक्रम पाहा.",
    "gallery.aria.arc-social-instagram-reels": "ARC Social इन्स्टाग्राम रील्स",  // REVIEW
    "gallery.loading-instagram-reels": "इन्स्टाग्राम रील्स लोड होत आहेत…",  // REVIEW

    // ---- about
    "about.a-neighbourhood-space-in-aundh": "औंधमधील आपली हक्काची जागा",
    "about.a-library-is-more-than": "ग्रंथालय म्हणजे<br>केवळ पुस्तके नाहीत.",
    "about.arc-social-is-a-welcoming": "ARC Social ही वाचन, सर्जनशीलता, शिक्षण आणि मैत्रीसाठीची आपुलकीची सामुदायिक जागा आहे.",
    "about.our-story": "आमची गोष्ट",
    "about.rooted-in-books-growing-through": "पुस्तकांमधून रुजलेले. समुदायासोबत वाढणारे.",
    "about.arc-social-brings-people-together": "वाचनाचा आनंद आणि सामायिक अनुभव यांच्या माध्यमातून ARC Social लोकांना एकत्र आणते. आमच्या संग्रहात मराठी आणि इंग्रजी पुस्तके आहेत. विविध वयोगटांतील नागरिकांना शिकता यावे, सहभागी होता यावे यासाठी आम्ही उपक्रम आयोजित करतो.",
    "about.through-our-association-with-pune": "पुणे मराठी ग्रंथालयाच्या सहकार्यामुळे वाचकांना १.२५ लाखांहून अधिक पुस्तकांच्या विस्तृत संग्रहाचा लाभ मिळू शकतो.",
    "about.explore-the-collection": "पुस्तक संग्रह पाहा ↗︎",
    "about.what-matters-to-us": "आमच्यासाठी महत्त्वाचे",
    "about.read-create-connect": "वाचा. घडवा. जोडले जा.",
    "about.read": "वाचन",
    "about.discover-stories-and-ideas-in": "मराठी आणि इंग्रजीतील गोष्टी आणि कल्पना शोधा.",
    "about.create": "सर्जनशीलता",
    "about.make-room-for-art-craft": "कला, हस्तकला, जिज्ञासा आणि अभिव्यक्तीसाठी जागा निर्माण करा.",
    "about.connect": "जोडणी",
    "about.build-friendships-and-a-stronger": "मैत्री आणि अधिक सशक्त परिसर घडवा.",

    // ---- visit
    "visit.come-say-hello": "भेटायला नक्की या",
    "visit.your-next-favourite-corner-is": "तुमचा आवडता कोपरा<br>औंधमध्येच आहे.",
    "visit.drop-in-to-browse-borrow": "पुस्तके पाहण्यासाठी, वाचण्यासाठी, उपक्रमात सहभागी होण्यासाठी किंवा निवांत वेळ घालवण्यासाठी भेट द्या. आम्हाला तुम्हाला भेटायला आवडेल.",
    "visit.find-your-way-here": "आमच्यापर्यंत पोहोचा",
    "visit.well-keep-a-book-ready": "तुमच्यासाठी पुस्तक तयार ठेवू.",
    "visit.get-directions": "मार्ग शोधा ↗︎",
    "visit.find-us": "पत्ता",
    "visit.chintamani-nagar-sanewadi-aundh-pune": "चिंतामणी नगर, सानेवाडी,<br>औंध, पुणे ४११००७",  // REVIEW
    "visit.library-hours": "वेळा",
    "visit.monday-saturday-10-am-1": "सोमवार – शनिवार<br>सकाळी १० – १ · संध्याकाळी ५ – ८",
    "visit.get-in-touch": "संपर्क",
    "visit.whatsapp": "WhatsApp वर संदेश पाठवा",  // REVIEW

    // ---- booklist
    "booklist.pune-marathi-granthalay": "पुणे मराठी ग्रंथालय",  // REVIEW
    "booklist.a-treasure-trove": "१.२५ लाख पुस्तकांचा<br>खजिना.",  // REVIEW
    "booklist.browse-the-book-lists": "प्रकारानुसार पुस्तकांच्या याद्या पाहा. प्रत्येक यादी नवीन टॅबमध्ये PDF म्हणून उघडते. कोणतेही पुस्तक हवे असल्यास वाचनालयात विचारा.",  // REVIEW
    "booklist.aria.book-lists-by-genre": "प्रकारानुसार पुस्तकांच्या याद्या",  // REVIEW
    "booklist.alt.shelves-of-marathi-books": "मराठी पुस्तकांची कपाटे",  // REVIEW
    "booklist.genre.spirituality": "पुस्तक यादी (PDF)",  // REVIEW
    "booklist.genre.biography": "पुस्तक यादी (PDF)",  // REVIEW
    "booklist.genre.history": "पुस्तक यादी (PDF)",  // REVIEW
    "booklist.genre.english": "पुस्तक यादी (PDF)",  // REVIEW
    "booklist.genre.poetry": "पुस्तक यादी (PDF)",  // REVIEW
    "booklist.genre.essays": "पुस्तक यादी (PDF)",  // REVIEW
    "booklist.genre.drama": "पुस्तक यादी (PDF)",  // REVIEW
    "booklist.genre.travel": "पुस्तक यादी (PDF)",  // REVIEW
    "booklist.genre.mythology": "पुस्तक यादी (PDF)",  // REVIEW
    "booklist.genre.stories": "पुस्तक यादी (PDF)",  // REVIEW
    "booklist.genre.novels": "पुस्तक यादी (PDF)",  // REVIEW

    // ---- msg
    "msg.catalogue.cleared": "फिल्टर काढले.",

    // ---- reels
    "reels.reel-1": "वाचन आणि पुस्तके",  // REVIEW
    "reels.reel-2": "समुदायातील क्षण",  // REVIEW
    "reels.reel-3": "सर्जनशील उपक्रम",  // REVIEW
    "reels.reel-4": "ARC Social मध्ये",  // REVIEW
    "reels.default-title": "इन्स्टाग्रामवर ARC Social",  // REVIEW
    "reels.view-on-instagram": "ही रील इन्स्टाग्रामवर पाहा",  // REVIEW
    "reels.empty": "नवीन रील्स लवकरच येथे दिसतील.",  // REVIEW
  }
};
