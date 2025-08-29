import Link from "next/link";

import styles from "./YellowButton.module.scss"
import clsx from "clsx";

const YellowButton = ({
                          text,
                          className,
                          link = '',
                          isBtn = false,
                          type = 'button',
                          onClick = console.log }) => {
  return (
      isBtn
          ?
          <button onClick={onClick} type={type} className={clsx(styles.yellowButton, className)}>
              { text }
          </button>
          :
          <Link href={link} className={clsx(styles.yellowButton, className)}>
            { text }
          </Link>
  );
};

export default YellowButton;
