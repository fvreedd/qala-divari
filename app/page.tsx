"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    // IntersectionObserver for fade-in animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  function toggleLang() {
    const html = document.documentElement;
    const current = html.dataset.lang;
    if (current === "ru") html.dataset.lang = "az";
    else if (current === "az") html.dataset.lang = "en";
    else html.dataset.lang = "ru";
  }

  function toggleMenu() {
    setMenuOpen((v) => !v);
  }

  return (
    <>
      {/* NAV */}
      <nav className="nav">
        <div className="nav-inner">
          <a href="#" className="nav-logo">Qala divarı</a>
          <ul className="nav-links">
            <li><a href="#about"><span className="en">About</span><span className="az">Haqqımızda</span><span className="ru">О нас</span></a></li>
            <li><a href="#menu"><span className="en">Menu</span><span className="az">Menyu</span><span className="ru">Меню</span></a></li>
            <li><a href="#reviews"><span className="en">Reviews</span><span className="az">Rəylər</span><span className="ru">Отзывы</span></a></li>
            <li><a href="#events"><span className="en">Events</span><span className="az">Tədbirlər</span><span className="ru">Мероприятия</span></a></li>
            <li><a href="#contact"><span className="en">Contact</span><span className="az">Əlaqə</span><span className="ru">Контакты</span></a></li>
            <li><button className="lang-toggle" onClick={toggleLang}>AZ / RU / EN</button></li>
          </ul>
          <button className="nav-hamburger" onClick={toggleMenu} aria-label="Menu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div className={`mobile-menu${menuOpen ? " open" : ""}`} id="mobileMenu">
        <a href="#about" onClick={toggleMenu}><span className="en">About</span><span className="az">Haqqımızda</span><span className="ru">О нас</span></a>
        <a href="#menu" onClick={toggleMenu}><span className="en">Menu</span><span className="az">Menyu</span><span className="ru">Меню</span></a>
        <a href="#reviews" onClick={toggleMenu}><span className="en">Reviews</span><span className="az">Rəylər</span><span className="ru">Отзывы</span></a>
        <a href="#events" onClick={toggleMenu}><span className="en">Events</span><span className="az">Tədbirlər</span><span className="ru">Мероприятия</span></a>
        <a href="#contact" onClick={toggleMenu}><span className="en">Contact</span><span className="az">Əlaqə</span><span className="ru">Контакты</span></a>
        <button className="lang-toggle" onClick={toggleLang}>AZ / RU / EN</button>
      </div>

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg"></div>
        <div className="hero-carpet"></div>
        <div className="hero-vignette"></div>
        <div className="hero-content">
          <div className="hero-badges">
            <span className="hero-badge">
              <span className="stars">★★★★★</span>
              <span>4.9 · 121+ <span className="en">reviews</span><span className="az">rəy</span><span className="ru">отзывов</span></span>
            </span>
            <span className="hero-badge">
              <span className="dot"></span>
              <span>7/24 <span className="en">Open</span><span className="az">Açıqdır</span><span className="ru">Открыто</span></span>
            </span>
          </div>
          <h1>Qala divarı</h1>
          <h2>
            <span className="en">Azerbaijani &amp; European cuisine in the heart of Icheri Sheher</span>
            <span className="az">Azərbaycan və avropa mətbəxi İçərişəhərin qəlbində</span>
            <span className="ru">Азербайджанская и европейская кухня в сердце Ичери Шехер</span>
          </h2>
          <div className="hero-cta-row">
            <a href="https://wa.me/994505555051" className="btn-primary">
              <span className="en">Book a Table</span><span className="az">Rezerv Et</span><span className="ru">Забронировать</span>
            </a>
            <a href="#menu" className="btn-secondary">
              <span className="en">View Menu</span><span className="az">Menyuya Bax</span><span className="ru">Меню</span>
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about" id="about">
        <div className="section-inner">
          <div className="about-grid">
            <div className="about-visual fade-in">
              <div className="about-visual-frame"></div>
              <div className="about-img">
                📷 <span className="en">Restaurant Interior</span><span className="az">Restoran Daxili</span><span className="ru">Интерьер ресторана</span>
              </div>
            </div>
            <div className="fade-in">
              <span className="section-label"><span className="en">Our Story</span><span className="az">Bizim Hekayəmiz</span><span className="ru">Наша история</span></span>
              <h2 className="section-title">
                <span className="en">Where tradition meets <em>the walls</em></span>
                <span className="ru">Где традиция встречает <em>стены</em></span>
                <span className="az">Ənənə <em>divarlar</em> ilə görüşür</span>
              </h2>
              <p className="section-desc">
                <span className="en">Nestled at Kiçik Qala 124 within the ancient fortress walls of Icheri Sheher — a UNESCO World Heritage Site — Qala Divarı serves authentic Azerbaijani and European cuisine in an atmosphere adorned with handwoven carpets and warm lantern light.</span>
                <span className="az">Kiçik Qala 124 ünvanında, UNESCO Dünya İrs siyahısına daxil olan İçərişəhərin qədim qala divarları arasında — Qala Divarı əsl Azərbaycan və avropa mətbəxi təqdim edir.</span>
                <span className="ru">Расположенный по адресу Кичик Гала 124 в древних крепостных стенах Ичери Шехер — объекта Всемирного наследия ЮНЕСКО — Qala Divarı предлагает аутентичную азербайджанскую и европейскую кухню в атмосфере с коврами ручной работы и теплым светом.</span>
              </p>
              <div className="about-features">
                <div className="about-feat">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M17 20h5v-2a3 3 0 00-5.356-1.857M9 20H4v-2a3 3 0 015.356-1.857M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                  <span className="en">Up to 50 guests</span><span className="az">50 nəfərədək</span><span className="ru">До 50 гостей</span>
                </div>
                <div className="about-feat">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                  <span className="en">Open 24/7</span><span className="az">24/7 açıqdır</span><span className="ru">Открыто 24/7</span>
                </div>
                <div className="about-feat">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM21 16c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z"/></svg>
                  <span className="en">Live music</span><span className="az">Canlı musiqi</span><span className="ru">Живая музыка</span>
                </div>
                <div className="about-feat">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01M2.05 12.05a10 10 0 0119.9 0M5.636 15.636a7 7 0 019.9-1.172"/></svg>
                  <span className="en">Free Wi-Fi</span><span className="az">Pulsuz Wi-Fi</span><span className="ru">Бесплатный Wi-Fi</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MENU */}
      <section className="menu section-center" id="menu">
        <div className="menu-pattern"></div>
        <div className="section-inner">
          <span className="section-label fade-in"><span className="en">Our Menu</span><span className="az">Menyumuz</span><span className="ru">Наше меню</span></span>
          <h2 className="section-title fade-in">
            <span className="en">A taste of <em>Azerbaijan</em></span>
            <span className="az"><em>Azərbaycanın</em> dadı</span>
            <span className="ru">Вкус <em>Азербайджана</em></span>
          </h2>
          <p className="section-desc fade-in">
            <span className="en">From sizzling shashlik to delicate dolma — every dish tells a story</span>
            <span className="az">Cızıldayan şaşlıqdan zərif dolmaya — hər yemək hekayə danışır</span>
            <span className="ru">От шипящего шашлыка до нежной долмы — каждое блюдо рассказывает историю</span>
          </p>
          <div className="ornament-row fade-in">
            <span className="line"></span>
            <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth={1.2}>
              <path d="M20 4 C28 4 32 12 30 22 C28 30 22 34 20 36 C18 34 12 30 10 22 C8 12 12 4 20 4 Z"/>
              <circle cx="20" cy="20" r="3"/>
            </svg>
            <span className="line"></span>
          </div>
          <div className="menu-grid" style={{ textAlign: "left" }}>
            <div className="menu-card fade-in">
              <div className="menu-card-img">
                <span className="category-tag"><span className="en">BBQ</span><span className="az">Kabab</span><span className="ru">Гриль</span></span>
                📷 <span className="en">Shashlik</span><span className="az">Şaşlıq</span>
              </div>
              <div className="menu-card-body">
                <h3><span className="en">Grilled &amp; BBQ</span><span className="az">Kabab &amp; Manqal</span><span className="ru">Гриль и шашлык</span></h3>
                <p><span className="en">Lamb shashlik, chicken tabaka, lula kebab over charcoal</span><span className="az">Quzu şaşlıq, toyuq tabaka, lülə kabab</span><span className="ru">Баранина шашлык, курица табака, люля-кебаб на углях</span></p>
              </div>
            </div>
            <div className="menu-card fade-in">
              <div className="menu-card-img">
                <span className="category-tag"><span className="en">Traditional</span><span className="az">Ənənəvi</span><span className="ru">Традиционное</span></span>
                📷 <span className="en">Dolma</span><span className="az">Dolma</span>
              </div>
              <div className="menu-card-body">
                <h3><span className="en">Azerbaijani Classics</span><span className="az">Azərbaycan Klassikası</span><span className="ru">Азербайджанская классика</span></h3>
                <p><span className="en">Dolma, saffron plov, qutab, lamb with pomegranate</span><span className="az">Dolma, zəfəran plov, qutab, nar sousu ilə quzu</span><span className="ru">Долма, плов с шафраном, кутабы, баранина с гранатом</span></p>
              </div>
            </div>
            <div className="menu-card fade-in">
              <div className="menu-card-img">
                <span className="category-tag"><span className="en">Georgian</span><span className="az">Gürcü</span><span className="ru">Грузинское</span></span>
                📷 <span className="en">Khinkali</span><span className="az">Xinkali</span>
              </div>
              <div className="menu-card-body">
                <h3><span className="en">Georgian Classics</span><span className="az">Gürcü Yeməkləri</span><span className="ru">Грузинская классика</span></h3>
                <p><span className="en">Handmade khinkali and Caucasian favorites</span><span className="az">Əl ilə hazırlanmış xinkali və Qafqaz yeməkləri</span><span className="ru">Хинкали ручной работы и кавказские блюда</span></p>
              </div>
            </div>
            <div className="menu-card fade-in">
              <div className="menu-card-img">
                <span className="category-tag"><span className="en">Breakfast</span><span className="az">Səhər</span><span className="ru">Завтрак</span></span>
                📷 <span className="en">Breakfast</span><span className="az">Səhər yeməyi</span>
              </div>
              <div className="menu-card-body">
                <h3><span className="en">Turkish Breakfast</span><span className="az">Türk Səhər Yeməyi</span><span className="ru">Турецкий завтрак</span></h3>
                <p><span className="en">Traditional breakfast spread, daily 08:00–13:00</span><span className="az">Ənənəvi səhər yeməyi, 08:00–13:00</span><span className="ru">Традиционный завтрак, ежедневно 08:00–13:00</span></p>
              </div>
            </div>
            <div className="menu-card fade-in">
              <div className="menu-card-img">
                <span className="category-tag"><span className="en">Starters</span><span className="az">Qəlyanaltı</span><span className="ru">Закуски</span></span>
                📷 <span className="en">Salads</span><span className="az">Salatlar</span>
              </div>
              <div className="menu-card-body">
                <h3><span className="en">Salads &amp; Starters</span><span className="az">Salatlar</span><span className="ru">Салаты и закуски</span></h3>
                <p><span className="en">Seasonal salads, crispy eggplant, ribs with cherry</span><span className="az">Mövsümi salatlar, badımcan, albalı ilə qabırğa</span><span className="ru">Сезонные салаты, хрустящие баклажаны, ребрышки с вишней</span></p>
              </div>
            </div>
            <div className="menu-card fade-in">
              <div className="menu-card-img">
                <span className="category-tag"><span className="en">Drinks</span><span className="az">İçkilər</span><span className="ru">Напитки</span></span>
                📷 <span className="en">Wine</span><span className="az">Şərab</span>
              </div>
              <div className="menu-card-body">
                <h3><span className="en">Wine &amp; Drinks</span><span className="az">Şərab &amp; İçkilər</span><span className="ru">Вино и напитки</span></h3>
                <p><span className="en">Local and international wines, fresh beverages</span><span className="az">Yerli və beynəlxalq şərablar, təzə içkilər</span><span className="ru">Местные и международные вина, свежие напитки</span></p>
              </div>
            </div>
          </div>
          <p className="menu-note fade-in">
            <span className="en"><strong>Average ~15 AZN</strong> per person · Kids menu available</span>
            <span className="az"><strong>Orta ~15 AZN</strong> adam başı · Uşaq menyusu var</span>
            <span className="ru"><strong>Средний чек ~15 AZN</strong> · Детское меню есть</span>
          </p>
          <div className="menu-cta-wrap fade-in">
            <a href="tel:+994505555051" className="btn-primary">
              <span className="en">Call to Order</span><span className="az">Sifariş</span><span className="ru">Заказать</span>
            </a>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="gallery section-center" id="gallery">
        <div className="section-inner">
          <span className="section-label fade-in"><span className="en">Gallery</span><span className="az">Qalereya</span><span className="ru">Галерея</span></span>
          <h2 className="section-title fade-in">
            <span className="en">Moments at <em>Qala Divarı</em></span>
            <span className="az"><em>Qala Divarında</em> anlar</span>
            <span className="ru">Моменты в <em>Qala Divarı</em></span>
          </h2>
          <div className="gallery-grid fade-in" style={{ textAlign: "left" }}>
            <div className="gallery-item tall">📷 Interior</div>
            <div className="gallery-item wide">📷 Food</div>
            <div className="gallery-item">📷 Dolma</div>
            <div className="gallery-item">📷 Shashlik</div>
            <div className="gallery-item wide">📷 View</div>
            <div className="gallery-item">📷 Decor</div>
            <div className="gallery-item">📷 Plov</div>
          </div>
          <p className="gallery-note fade-in">
            <span className="en">51 photos from our guests</span>
            <span className="az">51 şəkil qonaqlarımızdan</span>
            <span className="ru">51 фото от наших гостей</span>
          </p>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="reviews section-center" id="reviews">
        <div className="section-inner">
          <span className="section-label fade-in"><span className="en">Reviews</span><span className="az">Rəylər</span><span className="ru">Отзывы</span></span>
          <h2 className="section-title fade-in">
            <span className="en">What <em>guests</em> say</span>
            <span className="az"><em>Qonaqlar</em> nə deyir</span>
            <span className="ru">Что говорят <em>гости</em></span>
          </h2>
          <div className="reviews-grid" style={{ textAlign: "left" }}>
            <div className="review-card fade-in">
              <div className="review-quote-mark">&ldquo;</div>
              <div className="review-stars">★★★★★</div>
              <p className="review-text">
                <span className="en">We wandered in from the Old City — everything was delicious, real homestyle Azerbaijani. The dolma deserves special respect.</span>
                <span className="az">Köhnə Şəhərdən girdik — hər şey dadlı idi, əsl ev yeməyi. Dolma xüsusi hörmətə layiqdir.</span>
                <span className="ru">Зашли из Старого города — всё было вкусно, настоящая домашняя азербайджанская кухня. Долма заслуживает особого уважения.</span>
              </p>
              <div className="review-author">Aysel M.</div>
              <div className="review-date">2025</div>
            </div>
            <div className="review-card fade-in">
              <div className="review-quote-mark">&ldquo;</div>
              <div className="review-stars">★★★★★</div>
              <p className="review-text">
                <span className="en">5.0 rating and not inflated. Amazing food, great service, fast Wi-Fi. Fair prices for the quality.</span>
                <span className="az">5.0 reytinq, şişirdilmiş deyil. Əla yemək, xidmət, sürətli Wi-Fi. Qiymət münasibdir.</span>
                <span className="ru">Рейтинг 5.0 и не завышен. Отличная еда, хорошее обслуживание, быстрый Wi-Fi. Цены справедливые.</span>
              </p>
              <div className="review-author">Dmitry K.</div>
              <div className="review-date">2025</div>
            </div>
            <div className="review-card fade-in">
              <div className="review-quote-mark">&ldquo;</div>
              <div className="review-stars">★★★★★</div>
              <p className="review-text">
                <span className="en">Excellent place. Delicious food, live music, great service. Dined twice, loved both times.</span>
                <span className="az">Əla yer. Ləzzətli yemək, canlı musiqi, gözəl xidmət. İki dəfə yedik, hər ikisini bəyəndik.</span>
                <span className="ru">Отличное место. Вкусная еда, живая музыка, хорошее обслуживание. Были дважды, понравилось оба раза.</span>
              </p>
              <div className="review-author">Sarah T.</div>
              <div className="review-date">2024</div>
            </div>
            <div className="review-card fade-in">
              <div className="review-quote-mark">&ldquo;</div>
              <div className="review-stars">★★★★★</div>
              <p className="review-text">
                <span className="en">Wonderful cuisine. The shashlik and salads were incredible. Very welcoming — felt like family.</span>
                <span className="az">Möhtəşəm mətbəx. Şaşlıq və salatlar inanılmaz idi. Çox qonaqpərvər — ailə kimi hiss etdik.</span>
                <span className="ru">Прекрасная кухня. Шашлык и салаты — невероятно. Очень гостеприимно — чувствовали себя как дома.</span>
              </p>
              <div className="review-author">Elvin R.</div>
              <div className="review-date">2024</div>
            </div>
          </div>
          <div className="reviews-link fade-in">
            <a href="#"><span className="en">Read all reviews</span><span className="az">Bütün rəylər</span><span className="ru">Все отзывы</span></a>
          </div>
        </div>
      </section>

      {/* EVENTS */}
      <section className="events section-center" id="events">
        <div className="events-carpet"></div>
        <div className="section-inner">
          <span className="section-label fade-in"><span className="en">Events</span><span className="az">Tədbirlər</span><span className="ru">Мероприятия</span></span>
          <h2 className="section-title fade-in">
            <span className="en">Celebrate <em>with us</em></span>
            <span className="az"><em>Bizimlə</em> qeyd edin</span>
            <span className="ru">Отметьте <em>с нами</em></span>
          </h2>
          <p className="section-desc fade-in">
            <span className="en">From intimate dinners to unforgettable celebrations</span>
            <span className="az">Səmimi şam yeməklərindən unudulmaz bayramlara</span>
            <span className="ru">От уютных ужинов до незабываемых торжеств</span>
          </p>
          <div className="events-features" style={{ textAlign: "center" }}>
            <div className="event-feat fade-in">
              <div className="event-feat-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><path d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM21 16c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z"/></svg>
              </div>
              <h3><span className="en">Live Music</span><span className="az">Canlı Musiqi</span><span className="ru">Живая музыка</span></h3>
              <p><span className="en">Traditional Azerbaijani performances with dance floor</span><span className="az">Ənənəvi musiqi və rəqs meydançası</span><span className="ru">Традиционные азербайджанские выступления с танцполом</span></p>
            </div>
            <div className="event-feat fade-in">
              <div className="event-feat-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
              </div>
              <h3><span className="en">Private Banquets</span><span className="az">Ziyafətlər</span><span className="ru">Банкеты</span></h3>
              <p><span className="en">Up to 50 guests — birthdays, weddings, corporate</span><span className="az">50 nəfərədək — ad günü, toy, korporativ</span><span className="ru">До 50 гостей — дни рождения, свадьбы, корпоративы</span></p>
            </div>
            <div className="event-feat fade-in">
              <div className="event-feat-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
              </div>
              <h3><span className="en">Takeaway</span><span className="az">Evə Sifariş</span><span className="ru">Доставка</span></h3>
              <p><span className="en">Enjoy our dishes at home — call or WhatsApp</span><span className="az">Evdə dadın — zəng edin</span><span className="ru">Наслаждайтесь дома — звоните или пишите в WhatsApp</span></p>
            </div>
          </div>
          <div className="events-cta fade-in">
            <a href="https://wa.me/994505555051" className="btn-primary">
              <span className="en">Plan Event</span><span className="az">Tədbir</span><span className="ru">Мероприятие</span>
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact" id="contact">
        <div className="section-inner">
          <span className="section-label fade-in"><span className="en">Find Us</span><span className="az">Bizi Tapın</span><span className="ru">Как нас найти</span></span>
          <h2 className="section-title fade-in">
            <span className="en">Visit <em>Qala Divarı</em></span>
            <span className="az"><em>Qala Divarına</em> gəlin</span>
            <span className="ru">Приходите в <em>Qala Divarı</em></span>
          </h2>
          <div className="contact-grid">
            <div>
              <ul className="contact-info-list fade-in">
                <li>
                  <div className="contact-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  </div>
                  <div>
                    <div className="contact-label"><span className="en">Address</span><span className="az">Ünvan</span><span className="ru">Адрес</span></div>
                    <div className="contact-value">Kiçik Qala 124, İçərişəhər, Bakı</div>
                  </div>
                </li>
                <li>
                  <div className="contact-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                  </div>
                  <div>
                    <div className="contact-label"><span className="en">Hours</span><span className="az">Saat</span><span className="ru">Часы работы</span></div>
                    <div className="contact-value">
                      7/24 <span className="en">Open</span><span className="az">Açıqdır</span><span className="ru">Открыто</span><br/>
                      <span className="en">Breakfast: 08:00–13:00</span><span className="az">Səhər: 08:00–13:00</span><span className="ru">Завтрак: 08:00–13:00</span>
                    </div>
                  </div>
                </li>
                <li>
                  <div className="contact-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
                  </div>
                  <div>
                    <div className="contact-label"><span className="en">Phone</span><span className="az">Telefon</span><span className="ru">Телефон</span></div>
                    <div className="contact-value"><a href="tel:+994505555051">+994 50 555 50 51</a></div>
                  </div>
                </li>
                <li>
                  <div className="contact-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor"/></svg>
                  </div>
                  <div>
                    <div className="contact-label">Instagram</div>
                    <div className="contact-value"><a href="https://instagram.com/qala_divari" target="_blank" rel="noopener noreferrer">@qala_divari</a></div>
                  </div>
                </li>
              </ul>
            </div>
            <div className="map-wrap fade-in">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3039.4!2d49.8355!3d40.3664!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDIxJzU5LjAiTiA0OcKwNTAnMDcuOCJF!5e0!3m2!1sen!2saz!4v1"
                allowFullScreen
                loading="lazy"
                title="Qala Divari Map"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-logo">Qala divarı</div>
        <div className="footer-tagline">
          7/24 <span className="en">at your service</span><span className="az">xidmətinizdəyik</span><span className="ru">к вашим услугам</span> · Kiçik Qala 124, Bakı
        </div>
        <div className="footer-socials">
          <a href="https://instagram.com/qala_divari" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/></svg>
          </a>
          <a href="https://wa.me/994505555051" aria-label="WhatsApp">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.61.61l4.458-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/></svg>
          </a>
          <a href="tel:+994505555051" aria-label="Call">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
          </a>
        </div>
        <div className="footer-copy">© 2025 Qala Divarı</div>
        <div className="footer-credit">
          <span className="en">Site by</span><span className="az">Sayt</span><span className="ru">Сайт</span>{" "}
          <a href="https://theridolab.com">Rido.Lab</a>
        </div>
      </footer>

      {/* STICKY CTA */}
      <div className="sticky-cta">
        <div className="sticky-cta-inner">
          <a href="tel:+994505555051" className="sticky-btn sticky-call">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
            <span className="en">Call</span><span className="az">Zəng</span><span className="ru">Позвонить</span>
          </a>
          <a href="https://wa.me/994505555051" className="sticky-btn sticky-wa">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.61.61l4.458-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/></svg>
            WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
