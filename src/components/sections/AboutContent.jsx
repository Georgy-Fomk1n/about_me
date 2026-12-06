import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, ChartNoAxesCombined, Users, Code, Building2, Handshake } from 'lucide-react';

const competencyIcons = { Layers, ChartNoAxesCombined, Users, Code, Building2, Handshake };
import stats from '@data/stats.json';
import principles from '@data/principles.json';
import competencies from '@data/competencies.json';
import workSteps from '@data/work-steps.json';
import focusAreas from '@data/focus-areas.json';
import timeline from '@data/timeline.json';
import aboutPhotos from '@data/about-photos.json';

const assetUrl = (path) => `${import.meta.env.BASE_URL}${path}`;

const PhotoRow = ({ items }) => (
  <div className={`about-photos about-photos-${items.length} fade-in`}>
    {items.map((photo) => (
      <figure key={photo.src} className="about-photo">
        <img src={assetUrl(photo.src)} alt={photo.caption} loading="lazy" />
        <figcaption>{photo.caption}</figcaption>
      </figure>
    ))}
  </div>
);

const Venn = () => (
  <svg className="about-venn" viewBox="0 0 360 300" role="img" aria-label="Технологии, бизнес и город пересекаются">
    <circle cx="130" cy="120" r="95" fill="rgba(190,30,45,0.10)" stroke="#BE1E2D" strokeWidth="1.5" />
    <circle cx="230" cy="120" r="95" fill="rgba(30,90,168,0.10)" stroke="#1E5AA8" strokeWidth="1.5" />
    <circle cx="180" cy="200" r="95" fill="rgba(26,26,26,0.08)" stroke="#1A1A1A" strokeWidth="1.5" />
    <text x="90" y="95" fontSize="15" fontWeight="700" fill="#0A0A0A">Технологии</text>
    <text x="230" y="95" fontSize="15" fontWeight="700" fill="#0A0A0A">Бизнес</text>
    <text x="150" y="262" fontSize="15" fontWeight="700" fill="#0A0A0A">Город</text>
    <circle cx="180" cy="150" r="6" fill="#BE1E2D" />
  </svg>
);

const AboutContent = () => {
  return (
    <div className="about-content">
      <div className="about-hero">
        <div className="about-hero-photo fade-in fade-in-delay-2">
          <img src={assetUrl(aboutPhotos.hero.src)} alt={aboutPhotos.hero.caption} />
        </div>
      <div className="about-intro fade-in">
        <h2>Проектирую цифровые решения, которые делают сложные системы понятнее и удобнее</h2>
        <p>Меня зовут Георгий Фомкин. Я предприниматель и архитектор цифровых продуктов.</p>
        <p>Создаю цифровые сервисы для бизнеса, развиваю технологические проекты и исследую городские системы. Мне интересно находить точки улучшения, превращать идеи в работающие решения и объединять людей вокруг сложных задач.</p>
      </div>
      </div>

      {/* Stats */}
      <div className="stats-grid fade-in">
        {stats.stats.map((stat) => (
          <div key={stat.id} className="stat-card">
            <div className="stat-number">{stat.number}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="about-principles fade-in">
        {principles.principles.map((principle) => (
          <div key={principle.id} className="principle">
            <h3>{principle.title}</h3>
            <p>{principle.description}</p>
          </div>
        ))}
      </div>

      <div className="about-section fade-in">
        <h3>Как я к этому пришёл</h3>
        <p>Организовывать людей и события мне нравилось с детского сада, и этот интерес со мной до сих пор. В седьмом классе, после первых уроков программирования, я увлёкся информатикой. В восьмом и девятом у меня был финансовый предпрофиль с основами предпринимательства, так что технологии и экономика встретились у меня довольно рано.</p>
        <p>После девятого класса я выбрал колледж, где учат программированию. Во время поступления я познакомился с активистом студенческого совета: он помог с документами и позвал в команду. В проекте «Профка» мы выезжали в школы, готовили материалы для абитуриентов и собрали базу школ, готовых сотрудничать с колледжем. В информационном секторе я стал сначала заместителем координатора, затем координатором. Организовывал работу команды, проводил внутренние исследования, улучшал распределение задач и развивал медиасреду колледжа.</p>
        <PhotoRow items={aboutPhotos.college} />
        <p>Первой серьёзной городской темой стал транспорт: я добивался, чтобы автобусы до колледжа ходили по расписанию. Помощник депутата нашего округа посоветовал вступить в Молодёжный парламент Москвы, и я вступил. В 2024 году я баллотировался в председатели студенческого совета. Подготовил программу развития самоуправления, предложил изменения в его структуре и регламентах, участвовал в дебатах. На выборах занял третье место с 24% голосов. Когда сформировалась новая команда, я направил силы на то, чему научился на транспортных обращениях: на работу с городскими властями.</p>
        <PhotoRow items={aboutPhotos.transport} />
        <p>В 2024 году я дошёл до финала конкурса дебатов «Мастер слова» в сборной Северного административного округа. В Центре молодёжного парламентаризма я учился на курсах и продолжаю участвовать в дебатах. Прошёл программу повышения квалификации «Управление деятельностью молодёжной общественной организации». Сейчас учусь в Финансовом университете при Правительстве Российской Федерации на очно-заочной программе «Управление бизнесом» и совмещаю учёбу с работой в студии и Молодёжной палате.</p>
        <PhotoRow items={aboutPhotos.today} />
        <p>Вне работы мне нравятся стратегии и градостроительные симуляторы, фотография и видеосъёмка, трейдинг, спортзал и бассейн. Кому-то я кажусь слишком серьёзным, потому что видят меня в основном в деловой обстановке.</p>
        <PhotoRow items={aboutPhotos.hobby} />
      </div>

      <div className="about-section fade-in">
        <h3>Транспортная аналитика и исследования</h3>
        <p>Изучаю, как работают общественный транспорт, маршрутная сеть и организация дорожного движения. Анализирую обратную связь пассажиров и качество городской среды, оцениваю транспортные решения и предлагаю, как их улучшить.</p>
        <p>Подготовил научную работу о развитии систем оплаты проезда с применением FinTech, RegTech, SupTech, искусственного интеллекта и больших данных. На международном фестивале «Наука 0+» выступил с докладом «Зелёные и безопасные городские дороги» и представил своё видение развития городской улично-дорожной сети.</p>
      </div>
      <Venn />
      <PhotoRow items={aboutPhotos.city} />

      {/* Competencies */}
      <div className="about-section fade-in">
        <h3>Компетенции</h3>
        <p>Навыки, которые позволяют решать задачи на стыке разных областей.</p>
        <div className="competencies-grid">
          {competencies.competencies.map((competency) => (
            <div key={competency.id} className="competency">
              <div className="competency-icon" aria-hidden="true">
                {React.createElement(competencyIcons[competency.icon], { size: 24, strokeWidth: 1.8 })}
              </div>
              <h4>{competency.title}</h4>
              <p>{competency.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* How I Work */}
      <div className="about-section fade-in">
        <h3>Как мы работаем</h3>
        <p>Процесс, который позволяет команде доводить идеи до результата.</p>
        <div className="work-steps">
          {workSteps.workSteps.map((step) => (
            <div key={step.id} className="work-step">
              <div className="work-step-number">{step.number}</div>
              <h4>{step.title}</h4>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="about-section fade-in">
        <h3>Студия «Глори.Цифра»</h3>
        <p>Я основал и развиваю <a href="https://xn--c1akimk.digital" className="inline-link" target="_blank" rel="noopener noreferrer">студию цифровых решений «Глори.Цифра»</a>. Определяю стратегию, собираю команду, привлекаю клиентов, веду переговоры, планирую финансы, отвечаю за цены и веду коммерческие проекты.</p>
        <p>Для студии я разработал <Link to="/cases/platforma-dlya-studii-diplom" className="inline-link">платформу управления проектами, задачами, клиентами и внутренними процессами</Link>. Спроектировал архитектуру, базу данных и бизнес-логику, настроил контейнеризацию и CI/CD. Платформа стала основой дипломной работы, которую я защитил на отлично.</p>
        <p>За 11 этапов мы создали <Link to="/cases/sayt-kluba-parus" className="inline-link">новый сайт АНО Клуб «Парус»</Link> с каталогом кружков, архивом мероприятий, полнотекстовым поиском, системой управления контентом и автоматической синхронизацией публикаций из соцсетей. После запуска перешли к долгосрочному сопровождению и развитию сайта.</p>
      </div>
      <PhotoRow items={aboutPhotos.business} />

      <div className="about-section fade-in">
        <h3>Чемпионат «Профессионалы»</h3>
        <p>В 2026 году я занял первое место на региональном этапе «Московских профессионалов» по компетенции «Технологическое предпринимательство». На <Link to="/cases/chempionat-professionaly-2026" className="inline-link">межрегиональном финале «Профессионалы-2026»</Link> представлял Москву и Финансовый университет, занял шестое место и получил медальон «За профессионализм».</p>
        <p>На чемпионате я изучал рынки и аудиторию, проверял бизнес-гипотезы и создавал MVP. Рассчитывал юнит-экономику, строил финансовые модели, разрабатывал стратегии продвижения, проектировал архитектуру IT-решений и готовил проекты к защите перед инвесторами.</p>
      </div>

      <div className="about-section fade-in">
        <h3>Работа в Молодёжной палате</h3>
        <p>С 2024 года работаю в Молодёжной палате района Западное Дегунино в Москве. Возглавляю комиссии по транспорту и мобильности, а также по экономическому развитию и предпринимательству. Работаю с органами исполнительной власти, профильными ведомствами, депутатами Московской городской думы и муниципальными депутатами, местным бизнесом и жителями.</p>
        <p>После моего обращения на маршруте № 65 стало на два автобуса особо большого класса больше. Окружная комиссия утвердила новый пешеходный переход на Базовской улице, а новую остановку включили в программы комплексного благоустройства на 2027–2028 годы. На Весенней улице обустроили пешеходную дорожку, на Базовской восстановили покрытие пандусов жилого дома.</p>
        <p>Вместе с инициативной группой жителей прорабатываю строительство капитального паркинга для жилого комплекса на 2 537 квартир. Изучаю градостроительную документацию, собираю данные и веду работу с профильными ведомствами и депутатами.</p>
        <p>Помогаю местному бизнесу и общественным организациям работать вместе. С местной кондитерской и Молодёжной палатой мы организовали семейный праздник, в котором приняли участие более 25 детей.</p>
        <Link to="/cases" className="story-link">
          Читать кейсы <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
        </Link>
      </div>
      <PhotoRow items={aboutPhotos.civic} />

      <div className="about-section fade-in">
        <h3>Лекции, наставничество и публичные выступления</h3>
        <p>Веду занятия по предпринимательству, технологиям и цифровизации бизнеса. В мае 2026 года прочитал лекцию в Колледже информатики и программирования для 60 слушателей. По итогам опроса её средняя оценка составила 9,6 из 10.</p>
        <p>Помогаю студентам готовиться к чемпионатам профессионального мастерства, консультирую их по технологическим проектам и бизнес-планам.</p>
        <p>С 2024 года веду Telegram-канал. Публикую аналитику, пишу о результатах работы в районе, транспорте, городской среде и предпринимательстве. Давал интервью журналу «Молодой парламентарий».</p>
        <p>В 2026 году работал в избирательной кампании кандидата в Государственную думу. На практике познакомился со стратегическим планированием, организацией коммуникаций и распределением задач в сжатые сроки.</p>
      </div>

      {/* Focus Areas */}
      <div className="about-section fade-in">
        <h3>Фокус 2025–2026</h3>
        <p>Направления, на которых сосредоточены мои усилия сейчас.</p>
        <div className="focus-grid">
          {focusAreas.focusAreas.map((area) => (
            <div key={area.id} className="focus-card">
              <span className="focus-card-tag">{area.tag}</span>
              <h4>{area.title}</h4>
              <p>{area.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="about-quote fade-in">
        <p>В работе соединяю технологический, экономический и управленческий подходы. Сначала разбираюсь в проблеме, затем разрабатываю решение, организую его реализацию и оцениваю результат.</p>
      </div>

      <div className="about-section fade-in">
        <h3>Путь</h3>
        <ol className="path-timeline">
          {timeline.timeline.map((item, index) => (
            <li key={index} className="path-item fade-in">
              <span className="path-dot" aria-hidden="true" />
              <div className="path-card">
                <span className="path-year">{item.year}</span>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};

export default AboutContent;
