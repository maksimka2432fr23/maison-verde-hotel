"use client";

import { useMemo, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown, ArrowLeft, ArrowRight, Bath, BedDouble, Camera, Car, Check,
  ChevronLeft, ChevronRight, Coffee, Dumbbell, MessageCircle,
  Luggage, Mail, MapPin, Menu, Phone, Quote, Send,
  Sparkles, Star, UtensilsCrossed, Waves, Wifi, Wine, X,
} from "lucide-react";

type RoomKey = "standard" | "deluxe" | "suite";

const rooms: Array<{
  key: RoomKey; label: string; kicker: string; price: number; size: string;
  description: string; amenities: Array<{ icon: typeof Wifi; text: string }>; images: string[];
}> = [
  {
    key: "standard", label: "Standard", kicker: "Тишина и уют", price: 12900, size: "28 м²",
    description: "Светлый номер с натуральным текстилем, авторской мебелью и видом во внутренний сад.",
    amenities: [{ icon: BedDouble, text: "King size" }, { icon: Wifi, text: "Wi-Fi" }, { icon: Coffee, text: "Кофе" }],
    images: [
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=88",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=88",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=88",
    ],
  },
  {
    key: "deluxe", label: "Deluxe", kicker: "Больше пространства", price: 18900, size: "42 м²",
    description: "Просторная комната с мягкой гостиной зоной, ванной у окна и продуманным освещением.",
    amenities: [{ icon: Bath, text: "Ванна" }, { icon: Wine, text: "Мини-бар" }, { icon: Coffee, text: "Завтрак" }],
    images: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=88",
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1200&q=88",
      "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=88",
    ],
  },
  {
    key: "suite", label: "Maison Suite", kicker: "Особенный случай", price: 27900, size: "68 м²",
    description: "Личная гостиная, спальня с панорамными окнами и терраса для долгих неспешных завтраков.",
    amenities: [{ icon: Sparkles, text: "Терраса" }, { icon: Luggage, text: "Butler" }, { icon: Wine, text: "Бар" }],
    images: [
      "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=1200&q=88",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=88",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=88",
    ],
  },
];

const hotelAmenities = [
  { icon: Waves, title: "Подогреваемый бассейн", text: "Открыт круглый год" },
  { icon: Sparkles, title: "Maison Spa", text: "Ритуалы и массажи" },
  { icon: UtensilsCrossed, title: "Ресторан Verdant", text: "Local fine dining" },
  { icon: Wifi, title: "Высокоскоростной Wi-Fi", text: "На всей территории" },
  { icon: Car, title: "Приватная парковка", text: "С услугой valet" },
  { icon: Dumbbell, title: "Фитнес-студия", text: "24 часа" },
];

const reviews = [
  { text: "Maison Verde — именно тот редкий отель, куда хочется возвращаться. Тишина, безупречный сервис и завтрак, ради которого стоит проснуться пораньше.", name: "Анна и Михаил", city: "Москва" },
  { text: "Каждая деталь здесь выглядит продуманной, но ничто не кажется нарочитым. Невероятно красивый номер и очень тёплая команда.", name: "Елена С.", city: "Санкт-Петербург" },
  { text: "Провели выходные в Maison Suite. Терраса на закате, ужин от шефа и спа сделали поездку по-настоящему особенной.", name: "Дарья и Алексей", city: "Казань" },
];

const formatPrice = (value: number) => new Intl.NumberFormat("ru-RU").format(value) + " ₽";

function RoomCard({ room, onBook }: { room: (typeof rooms)[number]; onBook: (key: RoomKey) => void }) {
  const [slide, setSlide] = useState(0);
  const changeSlide = (direction: number) => setSlide((current) => (current + direction + room.images.length) % room.images.length);

  return (
    <motion.article className="room-card" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .18 }} transition={{ duration: .7 }}>
      <div className="room-visual">
        <motion.img key={room.images[slide]} src={room.images[slide]} alt={`Номер ${room.label}`} initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .5 }} drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={.15} onDragEnd={(_, info) => Math.abs(info.offset.x) > 45 && changeSlide(info.offset.x < 0 ? 1 : -1)} />
        <span className="room-size">{room.size}</span>
        <div className="slider-controls">
          <button onClick={() => changeSlide(-1)} aria-label="Предыдущее фото"><ChevronLeft size={18} /></button>
          <span>{String(slide + 1).padStart(2, "0")} / {String(room.images.length).padStart(2, "0")}</span>
          <button onClick={() => changeSlide(1)} aria-label="Следующее фото"><ChevronRight size={18} /></button>
        </div>
      </div>
      <div className="room-body">
        <p className="eyebrow">{room.kicker}</p>
        <div className="room-title-row"><h3>{room.label}</h3><p><strong>{formatPrice(room.price)}</strong><span>/ ночь</span></p></div>
        <p className="room-copy">{room.description}</p>
        <div className="amenity-row">{room.amenities.map((item) => <span key={item.text}><item.icon size={17} />{item.text}</span>)}</div>
        <button className="text-link" onClick={() => onBook(room.key)}>Выбрать номер <ArrowRight size={17} /></button>
      </div>
    </motion.article>
  );
}

export default function HotelExperience() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [roomType, setRoomType] = useState<RoomKey>("deluxe");
  const [guests, setGuests] = useState(2);
  const [arrival, setArrival] = useState("2026-08-10");
  const [departure, setDeparture] = useState("2026-08-13");
  const [review, setReview] = useState(0);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, .22], [0, 150]);
  const collageY = useTransform(scrollYProgress, [.35, .75], [-40, 70]);

  const calculation = useMemo(() => {
    const start = new Date(arrival).getTime();
    const end = new Date(departure).getTime();
    const nights = Number.isFinite(start) && Number.isFinite(end) ? Math.max(1, Math.ceil((end - start) / 86400000)) : 1;
    const room = rooms.find((item) => item.key === roomType) ?? rooms[1];
    const extraGuests = Math.max(0, guests - 2) * 1500 * nights;
    return { nights, room, extraGuests, total: room.price * nights + extraGuests };
  }, [arrival, departure, guests, roomType]);

  const selectRoom = (key: RoomKey) => {
    setRoomType(key);
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Maison Verde, на главную"><span>MV</span><strong>Maison Verde</strong></a>
        <nav className={menuOpen ? "nav-open" : ""} aria-label="Основная навигация">
          <a href="#rooms" onClick={() => setMenuOpen(false)}>Номера</a><a href="#about" onClick={() => setMenuOpen(false)}>Об отеле</a><a href="#amenities" onClick={() => setMenuOpen(false)}>Удобства</a><a href="#location" onClick={() => setMenuOpen(false)}>Локация</a>
          <a href="#booking" className="nav-book" onClick={() => setMenuOpen(false)}>Забронировать</a>
        </nav>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}>{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <section className="hero" id="top">
        <motion.div className="hero-bg" style={{ y: heroY }} />
        <div className="hero-overlay" />
        <motion.div className="hero-content" initial={{ opacity: 0, y: 45 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: .25 }}>
          <p className="hero-kicker"><span /> Бутик-отель в сердце старого города <span /></p>
          <h1>Искусство<br /><em>неспешной жизни</em></h1>
          <p className="hero-intro">Камерное пространство, где европейская элегантность встречается с искренним гостеприимством.</p>
          <a className="primary-button" href="#rooms">Выбрать номер <ArrowRight size={18} /></a>
        </motion.div>
        <a className="scroll-cue" href="#rooms"><span>Исследовать</span><ArrowDown size={18} /></a>
      </section>

      <section className="intro-strip">
        <div><span>12</span><p>уникальных<br />номеров</p></div><i /><div><span>4.9</span><p>оценка<br />гостей</p></div><i /><div><span>24/7</span><p>персональный<br />сервис</p></div>
      </section>

      <section className="section rooms-section" id="rooms">
        <div className="section-heading">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}><p className="eyebrow">Ваше личное пространство</p><h2>Номера, в которых<br /><em>хочется остаться</em></h2></motion.div>
          <p>Каждый номер — неповторимая история, созданная из натуральных материалов, винтажных деталей и мягкого света.</p>
        </div>
        <div className="rooms-grid">{rooms.map((room) => <RoomCard key={room.key} room={room} onBook={selectRoom} />)}</div>
      </section>

      <section className="booking-section" id="booking">
        <div className="booking-copy"><p className="eyebrow light">Прямое бронирование</p><h2>Ваше путешествие<br /><em>начинается здесь</em></h2><p>Гарантия лучшей цены, ранний заезд при наличии и комплимент от отеля.</p></div>
        <motion.form className="booking-card" onSubmit={(e) => e.preventDefault()} initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="booking-fields">
            <label><span>Заезд</span><input type="date" value={arrival} onChange={(e) => setArrival(e.target.value)} /></label>
            <label><span>Выезд</span><input type="date" min={arrival} value={departure} onChange={(e) => setDeparture(e.target.value)} /></label>
            <label><span>Гости</span><select value={guests} onChange={(e) => setGuests(Number(e.target.value))}><option value={1}>1 гость</option><option value={2}>2 гостя</option><option value={3}>3 гостя</option><option value={4}>4 гостя</option></select></label>
            <label><span>Категория</span><select value={roomType} onChange={(e) => setRoomType(e.target.value as RoomKey)}>{rooms.map((room) => <option key={room.key} value={room.key}>{room.label}</option>)}</select></label>
          </div>
          <div className="booking-summary">
            <div><p>{calculation.room.label} × {calculation.nights} {calculation.nights === 1 ? "ночь" : "ночи"}</p><strong>{formatPrice(calculation.total)}</strong></div>
            <p>Все налоги включены · Бесплатная отмена за 48 часов</p>
            <button className="gold-button" type="submit">Проверить доступность <ArrowRight size={18} /></button>
          </div>
        </motion.form>
      </section>

      <section className="section amenities-section" id="amenities">
        <div className="center-heading"><p className="eyebrow">Всё для вашего комфорта</p><h2>Здесь легко <em>замедлиться</em></h2></div>
        <div className="amenities-grid">{hotelAmenities.map((item, index) => <motion.div key={item.title} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .4 }} transition={{ delay: index * .08 }}><span className="amenity-icon"><item.icon strokeWidth={1.4} /></span><h3>{item.title}</h3><p>{item.text}</p></motion.div>)}</div>
      </section>

      <section className="about-section" id="about">
        <div className="about-collage">
          <motion.img className="collage-main" src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=88" alt="Гостиная Maison Verde" style={{ y: collageY }} />
          <motion.img className="collage-small" src="https://images.unsplash.com/photo-1549497538-303791108f95?auto=format&fit=crop&w=800&q=88" alt="Детали интерьера отеля" initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} />
          <div className="collage-seal"><span>MV</span><small>EST. 2018</small></div>
        </div>
        <motion.div className="about-copy" initial={{ opacity: 0, x: 45 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: .8 }}>
          <p className="eyebrow">Наша история</p><h2>Дом с характером.<br /><em>Отель с душой.</em></h2>
          <p>Maison Verde родился из любви к путешествиям, архитектуре и красивым повседневным ритуалам. Мы восстановили особняк XIX века, сохранив его историю и наполнив современным комфортом.</p>
          <p>Здесь нет одинаковых комнат и формальных сценариев. Вместо этого — команда, которая помнит ваш любимый кофе, библиотека у камина и сад, где время идёт чуть медленнее.</p>
          <a className="text-link" href="#location">Узнать нашу историю <ArrowRight size={17} /></a>
        </motion.div>
      </section>

      <section className="reviews-section">
        <div className="reviews-photo" />
        <div className="reviews-content">
          <p className="eyebrow light">Отзывы гостей</p><Quote className="quote-icon" size={52} strokeWidth={1} />
          <motion.div key={review} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .45 }}>
            <div className="stars" aria-label="5 из 5 звёзд">{[1,2,3,4,5].map((star) => <Star key={star} size={17} fill="currentColor" />)}</div>
            <blockquote>«{reviews[review].text}»</blockquote><p className="review-name">{reviews[review].name} <span>— {reviews[review].city}</span></p>
          </motion.div>
          <div className="review-nav"><span>{String(review + 1).padStart(2, "0")} / {String(reviews.length).padStart(2, "0")}</span><div><button onClick={() => setReview((review - 1 + reviews.length) % reviews.length)} aria-label="Предыдущий отзыв"><ArrowLeft /></button><button onClick={() => setReview((review + 1) % reviews.length)} aria-label="Следующий отзыв"><ArrowRight /></button></div></div>
        </div>
      </section>

      <section className="section location-section" id="location">
        <div className="location-copy"><p className="eyebrow">В центре событий</p><h2>Город —<br /><em>у ваших дверей</em></h2><p>Тихая улица исторического квартала — в нескольких минутах от главных мест города.</p>
          <ul><li><span>01</span><div><strong>Старый город</strong><small>3 минуты пешком</small></div></li><li><span>02</span><div><strong>Ботанический сад</strong><small>8 минут пешком</small></div></li><li><span>03</span><div><strong>Музей искусств</strong><small>12 минут пешком</small></div></li></ul>
          <a className="text-link" href="https://maps.google.com" target="_blank" rel="noreferrer">Построить маршрут <ArrowRight size={17} /></a>
        </div>
        <div className="map-placeholder" role="img" aria-label="Карта расположения Maison Verde"><div className="map-road road-one" /><div className="map-road road-two" /><div className="map-road road-three" /><div className="map-water" /><span className="map-label label-one">СТАРЫЙ ГОРОД</span><span className="map-label label-two">САД</span><div className="map-pin"><MapPin /><small>Maison Verde</small></div></div>
      </section>

      <section className="newsletter"><div><p className="eyebrow light">Письма из Maison Verde</p><h2>Вдохновение,<br /><em>которое стоит открыть</em></h2></div><form onSubmit={(e) => { e.preventDefault(); if (email) setSubscribed(true); }}>{subscribed ? <p className="subscribed"><Check /> Спасибо — письмо уже в пути.</p> : <><label className="sr-only" htmlFor="email">Ваш email</label><input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Ваш email" /><button aria-label="Подписаться"><Send size={19} /></button><small>Никакого спама. Только красивые истории и особые предложения.</small></>}</form></section>

      <footer>
        <div className="footer-main"><div className="footer-brand"><a className="brand" href="#top"><span>MV</span><strong>Maison Verde</strong></a><p>Искусство неспешной жизни<br />в сердце старого города.</p></div><div><h4>Навигация</h4><a href="#rooms">Номера</a><a href="#about">Об отеле</a><a href="#amenities">Удобства</a><a href="#location">Локация</a></div><div><h4>Контакты</h4><a href="tel:+79991234567"><Phone size={15} />+7 999 123-45-67</a><a href="mailto:hello@maisonverde.ru"><Mail size={15} />hello@maisonverde.ru</a><p><MapPin size={15} />ул. Садовая, 18</p></div><div><h4>Мы в соцсетях</h4><div className="socials"><a href="#" aria-label="Фото отеля"><Camera /></a><a href="#" aria-label="Написать нам"><MessageCircle /></a></div></div></div>
        <div className="footer-bottom"><span>© 2026 Maison Verde</span><span>Политика конфиденциальности</span><span>Сделано с заботой</span></div>
      </footer>
    </main>
  );
}
