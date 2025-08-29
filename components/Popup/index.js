import YellowButton from "../UI/YellowButton";

import styles from "./Popup.module.scss"
import axios from "axios";
import {useState} from "react";

const Popup = ({ setOpen, link, additionalData = {}, title = 'Заказать' }) => {
  const [data, setData] = useState({});

  const onSubmit = (e) => {
    e.preventDefault();
    console.log(Object.assign({}, additionalData, data))
    axios.post(link, Object.assign({}, additionalData, data))
    setOpen(false);
  }

  return (
    <div className={styles.popup}>
      <div className={styles.popup__wrapper}>
        <form className={styles.popup__body} onSubmit={(e) => onSubmit(e)}>
          <h3 className={styles.popup__title} >{title}</h3>
          <div className={styles.popup__close} onClick={() => setOpen(false)}/>
          <label className={styles.popup__label}>
            Имя
            <input onChange={(e) => setData({...data, 'name': e.target.value})} type="text" required/>
          </label>
          <label className={styles.popup__label}>
            Телефон
            <input onChange={(e) => setData({...data, 'phone': e.target.value})} type="tel" required/>
          </label>
          <label className={styles.popup__label}>
            Почта
            <input onChange={(e) => setData({...data, 'mail': e.target.value})} type="email" required/>
          </label>
          <label className={styles.popup__label}>
            Сообщение
            <textarea onChange={(e) => setData({...data, 'message': e.target.value})}
                      cols="40" rows="5" />
          </label>
          <YellowButton className={styles.popup__btn} text={"Заказать"} isBtn={true} type={'submit'} />
        </form>
      </div>
    </div>
  );
};

export default Popup;
