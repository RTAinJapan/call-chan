import { type ReactNode, useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/**
 * クライアントでのみ children を描画する (サーバー側と hydration 中は fallback を描画する)
 */
export function ClientOnly({ children, fallback = null }: { children: () => ReactNode; fallback?: ReactNode }) {
  const isClient = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  return isClient ? children() : fallback;
}
