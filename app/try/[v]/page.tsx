// Prototypes for bigger type. Not for the shop: delete before merging.
import type { CSSProperties, ReactNode } from "react";
import s from "./try.module.css";
import { espresso, sections, type Row } from "../../menu-data";
import { resolvePrice } from "../../prices";
import { hang } from "../../hang";
import featured from "../../featured.json";
import NowPlaying from "../../components/NowPlaying";

/** Columns count from 1, lines from 1; both can be part of one only in whole units. */
function At({ col, line, span, children }: { col: number; line: number; span: number; children: ReactNode }) {
  return <div className={s.at} style={{ "--col": col - 1, "--row": line - 1, "--span": span } as CSSProperties}>{children}</div>;
}
function Item({ row, quiet }: { row: Row; quiet?: boolean }) {
  if (row.kind === "header") return <div className={s.header} style={hang(row.name)}>{row.name}</div>;
  return (
    <div className={s.item}>
      <span className={s.price}>{resolvePrice(row)}</span>
      <span className={quiet ? s.quiet : undefined} style={hang(row.name)}>{row.name}</span>
    </div>
  );
}
const Drink = ({ row }: { row: Row }) => (
  <div className={s.drink} style={hang(row.name)}>
    <span>{row.name}</span>
    <span className={s.drinkPrice}>{resolvePrice(row)}</span>
  </div>
);
const Section = ({ rows }: { rows: Row[] }) => <div className={s.list}>{rows.map((r) => <Item key={r.name} row={r} />)}</div>;

export default async function Try({ params }: { params: Promise<{ v: string }> }) {
  const { v } = await params;
  const one = v === "3";
  const right = { "1": 7, "2": 6, "3": 5 }[v] ?? 7;
  const foot = { "1": 21, "2": 19, "3": 17 }[v] ?? 21;
  const [more, ...rest] = sections;
  return (
    <div className={`${s.page} ${s[`v${v}`]}`} data-try={v}>
      <At col={1} line={1} span={right - 1}>
        {espresso.map((r) =>
          r.kind === "espresso" && !one ? <Drink key={r.name} row={r} /> : <div className={`${s.list} ${one ? "" : s.extra}`} key={r.name}><Item row={r} quiet={one && r.kind !== "espresso"} /></div>,
        )}
        {one && <div className={s.gap}><Section rows={more} /></div>}
      </At>
      <At col={right} line={1} span={4}>
        {(one ? rest : sections).map((rows, i) => <div className={i ? s.gap : undefined} key={rows[0].name}><Section rows={rows} /></div>)}
      </At>
      {!one && <At col={right - 2} line={1} span={2}><img className={s.photo} src={featured.imageUrl ?? ""} alt="" /></At>}
      <At col={1} line={foot} span={2}>
        <div className={s.list}><div className={s.header} style={hang("W")}>Wi-Fi</div><div style={hang("c")}>coffeetime1234</div></div>
      </At>
      <At col={3} line={foot} span={4}>
        <div className={`${s.list} ${s.nowrap}`}><div className={s.header} style={hang("O")}>On espresso bar:</div><div style={hang(featured.name)}>{featured.name}</div></div>
      </At>
      {v === "2"
        ? <At col={4} line={9} span={2}><div className={s.ticker}><NowPlaying /></div></At>
        : <At col={one ? 7 : 8} line={foot + 1} span={one ? 2 : 3}><div className={s.ticker}><NowPlaying /></div></At>}
    </div>
  );
}
