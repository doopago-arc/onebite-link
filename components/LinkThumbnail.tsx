"use client";

import { useState } from "react";

export default function LinkThumbnail({ src }: { src: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return null;
  }

  return (
    // 임의의 외부 도메인 이미지라 next/image 대신 img를 사용
    // eslint-disable-next-line @next/next/no-img-element
    <img
      // 하이드레이션 전에 실패한 이미지는 onError가 호출되지 않음
      ref={(image) => {
        if (image?.complete && image.naturalWidth === 0) {
          setFailed(true);
        }
      }}
      src={src}
      alt=""
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="aspect-[1.91/1] w-full rounded-lg bg-[var(--bg-subtle)] object-cover"
    />
  );
}
