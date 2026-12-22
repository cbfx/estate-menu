import styles from "../menu.module.css";
import { espresso, sections, type Row } from "../menu-data";
import MenuRow from "./MenuRow";
import Featured from "./Featured";
import GridOverlay from "./GridOverlay";
import { resolvePrice } from "../prices";

const ROWS = 8; // squares from top to bottom; each holds one drink or three lines of a list
const squares = (rows: Row[]) => Math.ceil(rows.length / 3);

function List({ rows, start }: { rows: Row[]; start: number }) {
  return (
    <div className={styles.items} style={{ gridRow: `${start} / span ${squares(rows)}` }}>
      {rows.map((row) => (
        <MenuRow key={row.name} {...row} price={resolvePrice(row)} />
      ))}
    </div>
  );
}

/** Each section starts on a square, an empty one before it for as long as there are any to spare. */
function starts(groups: Row[][]) {
  let spare = ROWS - groups.reduce((n, g) => n + squares(g), 0);
  let next = 1;
  return groups.map((group, i) => {
    if (i > 0 && spare > 0) {
      next += 1;
      spare -= 1;
    }
    const start = next;
    next += squares(group);
    return start;
  });
}

export default function Menu() {
  // The drinks, one to a square. The extras after a drink (Latte's) are a list below it.
  const drinks: React.ReactNode[] = [];
  let next = 1;
  for (let i = 0; i < espresso.length; ) {
    if (espresso[i].kind === "espresso") {
      drinks.push(
        <div key={espresso[i].name} style={{ gridRow: next }}>
          <MenuRow {...espresso[i]} price={resolvePrice(espresso[i])} />
        </div>,
      );
      next += 1;
      i += 1;
    } else {
      const extras: Row[] = [];
      while (i < espresso.length && espresso[i].kind !== "espresso") extras.push(espresso[i++]);
      drinks.push(<List key={extras[0].name} rows={extras} start={next} />);
      next += squares(extras);
    }
  }

  const at = starts(sections);

  return (
    <div className={styles.container}>
      <div className={styles.primaryColumn}>{drinks}</div>
      <div className={styles.secondaryColumn}>
        {sections.map((rows, i) => (
          <List key={rows[0].name} rows={rows} start={at[i]} />
        ))}
      </div>
      <Featured />
      <GridOverlay />
    </div>
  );
}
