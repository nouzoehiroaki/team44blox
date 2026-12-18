"use client";
import { Carousel, CarouselSlide } from "@/components/ui/Carousel";
import type { SplideProps } from "@splidejs/react-splide";
import type { FlyerEvent } from "@/types/events";

export type EventsSliderProps = {
  title: string;
  events: FlyerEvent[];
  options?: SplideProps["options"];
  containerClassName?: string;
  titleClassName?: string;
  imageClassName?: string;
  onImageClick?: (url: string) => void;
};

/**
 * フライヤーイベントの汎用スライダー。
 * 期間フィルタは呼び出し側（Weekly / Monthly 等のラッパー）が担当する。
 */
export function EventsSlider({
  title,
  events,
  options,
  containerClassName,
  titleClassName,
  imageClassName,
  onImageClick,
}: EventsSliderProps) {
  if (events.length === 0) return null;

  return (
    <div className={containerClassName}>
      <h3 className={titleClassName}>{title}</h3>
      <Carousel
        ariaLabel={title}
        options={{
          interval: 4000,
          // スマホ等で「視差効果を減らす」が有効だと Splide は自動再生を止めるため、
          // 切り替えアニメーションだけ無効化して自動再生は続ける
          reducedMotion: { speed: 0, rewindSpeed: 0, autoplay: true },
          // タッチ端末ではタップ後に hover 状態が残り自動再生が止まるため、SP幅では hover 停止を無効化
          breakpoints: { 767: { pauseOnHover: false } },
          ...options,
        }}
      >
        {events.map((event) => (
          <CarouselSlide key={event.id}>
            {event.images?.url && (
              <img
                src={event.images.url}
                alt={event.title}
                className={imageClassName}
                onClick={() => onImageClick?.(event.images.url)}
              />
            )}
          </CarouselSlide>
        ))}
      </Carousel>
    </div>
  );
}
