import styles from "../menu.module.css";
import { hang } from "../hang";
import type { Row } from "../menu-data";

export default function MenuRow({ price, name, kind }: Row) {
  if (kind === "header") {
    return (
      <div className={styles.header} style={hang(name)}>
        {name}
      </div>
    );
  }

  if (kind === "espresso") {
    return (
      <div className={styles.espressoItem} style={hang(name)}>
        <span>{name}</span>
        <span className={styles.price}>{price}</span>
      </div>
    );
  }

  return (
    <div className={styles.item}>
      <span style={hang(name)}>{name}</span>
      <span className={styles.price} style={hang(price)}>
        {price}
      </span>
    </div>
  );
}
