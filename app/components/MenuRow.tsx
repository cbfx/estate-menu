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

  return (
    <div className={kind === "espresso" ? styles.espressoItem : styles.item} style={hang(name)}>
      <span>{name}</span>
      <span className={styles.price}>{price}</span>
    </div>
  );
}
