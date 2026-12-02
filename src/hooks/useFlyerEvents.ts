"use client";
import { useState, useEffect } from 'react';
import type { FlyerEvent } from '@/types/events';

/** フライヤー掲載イベントを BFF（/api/flyer-events）経由で取得する */
export function useFlyerEvents(): FlyerEvent[] {
  const [events, setEvents] = useState<FlyerEvent[]>([]);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/flyer-events')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<{ contents: FlyerEvent[] }>;
      })
      .then((data) => {
        if (!cancelled) setEvents(data.contents);
      })
      .catch((error) => console.error('イベントの取得に失敗しました:', error));
    return () => {
      cancelled = true;
    };
  }, []);

  return events;
}
