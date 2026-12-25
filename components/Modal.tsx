"use client";

import { useId, useLayoutEffect } from "react";

type Props = {
  ref: React.RefObject<HTMLDialogElement | null>;
  title: string;
  onClose?: React.ReactEventHandler<HTMLDialogElement>;
  children: React.ReactNode;
};

export default function Modal({ ref, title, onClose, children }: Props) {
  const titleId = useId();

  // 다른 페이지로 이동하면 화면이 보존되므로 모달은 닫아둠
  useLayoutEffect(() => {
    const dialog = ref.current;
    return () => dialog?.close();
  }, [ref]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      className="m-auto w-[calc(100%-48px)] max-w-[400px] rounded-xl bg-[var(--bg)] p-6 text-[var(--text)] backdrop:bg-black/40"
    >
      <div className="flex flex-col gap-5">
        <h2
          id={titleId}
          className="text-[24px] leading-[1.2] font-semibold tracking-[-0.3px]"
        >
          {title}
        </h2>
        {children}
      </div>
    </dialog>
  );
}
