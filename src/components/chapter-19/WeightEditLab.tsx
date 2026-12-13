import { useEffect, useState } from 'react';
import './weight-edit.css';

export default function WeightEditLab({ lang }: { lang: 'en' | 'ko' }) {
  const ko = lang === 'ko';
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [rho, setRho] = useState(1.5);
  const [strength, setStrength] = useState(1);
  const [protect, setProtect] = useState(false);
  const b = protect ? rho * strength : 0;
  const examples: [string, number, number][] = [
    [ko ? '목표' : 'Target', 1, 0],
    [ko ? '이웃' : 'Neighbor', rho, -1],
    [ko ? '대조군' : 'Control', 0, 1],
  ];
  const format = (v: number) => (Math.abs(v) < 1e-8 ? 0 : v).toFixed(2);
  const winner = (v: number) => Math.abs(v) < 1e-8 ? (ko ? '동점' : 'Tie') : v > 0 ? 'A' : 'B';
  return (
    <section className="weight-edit" aria-label={ko ? '랭크 1 가중치 편집 실습' : 'Rank-one weight edit lab'}>
      <noscript>{ko ? '값을 변경하려면 자바스크립트를 켜세요.' : 'Enable JavaScript to change the values.'}</noscript>
      <div className="edit-inputs">
        <label>{ko ? '이웃의 첫 좌표' : 'Neighbor coordinate'} ρ = {format(rho)}
          <input disabled={!ready} type="range" min="0" max="2" step="0.1" value={rho}
            onChange={e => setRho(e.currentTarget.valueAsNumber)} />
        </label>
        <label>{ko ? '편집 강도' : 'Edit strength'} α = {format(strength)}
          <input disabled={!ready} type="range" min="0" max="1" step="0.05" value={strength}
            onChange={e => setStrength(e.currentTarget.valueAsNumber)} />
        </label>
      </div>
      <label><input disabled={!ready} type="checkbox" checked={protect} onChange={e => setProtect(e.currentTarget.checked)} />
        {ko ? ' 이웃의 두 점수 유지' : ' Preserve both neighbor scores'}</label>
      <div aria-live="polite" aria-atomic="true">
        <p>v = (1, {format(protect ? rho : 0)}) · ‖ΔW‖<sub>F</sub> = {Math.hypot(strength, b, strength, b).toFixed(3)}</p>
        {examples.map(([name, x, y]) => {
          const before = x - y;
          const after = before - 2 * (strength * x + b * y);
          return <div key={name} className="edit-case">
            <strong>{name} ({x}, {y})</strong>
            <span>{format(before)} {winner(before)} → {format(after)} {winner(after)}</span>
            <div className="edit-axis" aria-hidden="true">
              <i style={{ left: Math.min(50, 50 + after * 10) + '%', width: Math.abs(after) * 10 + '%' }} />
            </div>
          </div>;
        })}
      </div>
      <div className="edit-scale"><span>−5 (B)</span><span>0</span><span>+5 (A)</span></div>
      <p>{ko ? '막대는 편집 후 A와 B의 점수 차이입니다. 합성 예제입니다.' : 'Bars show A minus B after the edit. All inputs are synthetic.'}</p>
      <button disabled={!ready} type="button" onClick={() => { setRho(1.5); setStrength(1); setProtect(false); }}>
        {ko ? '초기값으로' : 'Reset example'}
      </button>
    </section>
  );
}
