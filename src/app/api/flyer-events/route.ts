import { NextResponse } from 'next/server';
import { client } from '../../../../libs/client';
import type { FlyerEvent } from '@/types/events';
import { getOneMonthAgo } from '@/lib/dateUtils';

// microCMS への問い合わせを60秒キャッシュし、API消費をアクセス数から切り離す（news/pickup と同じ間隔）
export const revalidate = 60;

/** フライヤー掲載イベント一覧（1ヶ月前以降・最大30件） */
export async function GET() {
  try {
    const oneMonthAgoISO = getOneMonthAgo().toISOString();
    const res = await client.getList<FlyerEvent>({
      endpoint: 'calendar-fryer',
      queries: {
        limit: 30,
        filters: `date[greater_than]${oneMonthAgoISO}`,
      },
    });
    return NextResponse.json({ contents: res.contents });
  } catch (e) {
    console.error('[flyer-events] microCMS fetch failed:', e);
    return NextResponse.json({ error: 'unavailable' }, { status: 502 });
  }
}
