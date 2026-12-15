import { useEffect, useRef, useState } from 'react';

const WAITING_SEC = 180;

const calcWaitSec = (lastMs: number, now: number) => Math.max(WAITING_SEC - Math.floor(Math.max(now - lastMs, 0) / 1000), 0);

export function CallButton({ last, onCall }: { last?: Date; onCall: () => void }) {
  const lastMs = last?.getTime() ?? 0;
  // 残り秒数の表示を更新するため、現在時刻を1秒ごとに更新する
  const [now, setNow] = useState(() => Date.now());
  const waitSec = calcWaitSec(lastMs, now);

  // keydown のリスナーは一度だけ登録し、最新の値はrefから参照する
  const latest = useRef({ lastMs, onCall });
  useEffect(() => {
    latest.current = { lastMs, onCall };
  });

  useEffect(() => {
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.code !== 'Enter' || ev.repeat) {
        return;
      }
      // ボタンにフォーカスがある場合の click と二重に呼び出さないようにする
      ev.preventDefault();
      // 待機中は呼び出さない
      if (calcWaitSec(latest.current.lastMs, Date.now()) > 0) {
        return;
      }
      latest.current.onCall();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const current = Date.now();
      setNow(current);
      // 待機が終わったら止める
      if (calcWaitSec(lastMs, current) === 0) {
        clearInterval(interval);
      }
    }, 1000);
    return () => {
      clearInterval(interval);
    };
  }, [lastMs]);

  const disabled = waitSec > 0;

  return (
    <button className={`bg-gray-200 font-semibold border border-gray-500 rounded shadow p-8 ${disabled ? 'opacity-50' : ''}`} disabled={disabled} onClick={onCall}>
      {disabled ? `呼び出し中です... ${waitSec}s` : '呼び出し [Enter]'}
    </button>
  );
}
