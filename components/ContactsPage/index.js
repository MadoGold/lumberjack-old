import styles from "./ContactsPage.module.scss"

const ContactsPage = () => {
  return (
    <div className={styles.contacts}>
      <div className={styles.contacts__container}>
        <div className={styles.contacts__info}>
          <h2 className={styles.contacts__title}>Контакты</h2>
          <span className={styles.contacts__subtitle}>ООО «Группа Компания ЮРЛ»</span>
          <ul className={styles.contacts__list}>
            <li className={styles.contacts__tel}>
              <a href="tel:+79952347878">+7 (995) 234 78 78</a>
            </li>
            <li className={styles.contacts__mail}>
              <a href="mailto:lumberjackchain@gmail.com">lumberjackchain@gmail.com</a>
            </li>
            <li className={styles.contacts__address}>
              <a target="_blank"
                 href="https://yandex.ru/maps/2/saint-petersburg/house/frontovaya_ulitsa_3/Z0kYdgRmSkAAQFtjfXR0cXVrbA==/?azimuth=4.664056601341385&ll=30.036212%2C59.850790&tilt=0.8726646259971648&z=16.92" rel="noreferrer">
                г. Санкт-Петербург, п.Стрельна, <br/>
                ул. Фронтовая д.3, лит «Б», офис 27-31 <br/>
                198515
              </a>
            </li>
          </ul>
          <p className={styles.contacts__other}><span>ИНН</span> 7810444222 <span>КПП</span> 781901001</p>
          <p className={styles.contacts__other}><span>ОГРН</span> 1167847250075</p>
        </div>
      </div>
      <div className={styles.contacts__map}>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2003.9029005854418!2d30.031902138088086!3d59.850752723773546!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x469639292d903b5d%3A0x32e99d0d3b618d8!2z0KTRgNC-0L3RgtC-0LLQsNGPINGD0LsuLCAzLCDQodCw0L3QutGCLdCf0LXRgtC10YDQsdGD0YDQsywgMTk4NTE1!5e0!3m2!1sru!2sru!4v1667174875195!5m2!1sru!2sru"
          allowFullScreen="" loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"/>
      </div>
    </div>
  );
};

export default ContactsPage;
