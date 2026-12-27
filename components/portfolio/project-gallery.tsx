"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/lib/i18n/context";
export function ProjectGallery({
  images,
}: {
  images: { url: string; alt: string }[];
}) {
  const { t } = useLocale();
  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (selected !== null && !dialog.current?.open) dialog.current?.showModal();
  }, [selected]);
  function close() {
    dialog.current?.close();
    setSelected(null);
  }
  return (
    <>
      <div className="case-gallery">
        {images.map((image, index) => (
          <figure key={image.url + index}>
            <button
              className="gallery-open"
              type="button"
              aria-label={t(`Enlarge: ${image.alt}`, `Perbesar: ${image.alt}`)}
              onClick={() => setSelected(index)}
            >
              <Image
                src={image.url}
                alt={image.alt}
                width={1600}
                height={1000}
                sizes="(max-width:800px) 100vw,800px"
                style={{ width: "100%", height: "auto" }}
                unoptimized={image.url.startsWith("/api/")}
              />
            </button>
            <figcaption>{image.alt}</figcaption>
          </figure>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="gallery-dialog"
        onCancel={close}
        onClose={() => setSelected(null)}
        aria-label={t("Project screenshots", "Tangkapan layar proyek")}
      >
        <button type="button" className="gallery-close" onClick={close}>
          {t("Close", "Tutup")} ×
        </button>
        {selected !== null && (
          <>
            <Image
              src={images[selected].url}
              alt={images[selected].alt}
              width={1600}
              height={1000}
              style={{
                width: "100%",
                height: "auto",
                maxHeight: "75vh",
                objectFit: "contain",
              }}
              unoptimized={images[selected].url.startsWith("/api/")}
            />
            <p>{images[selected].alt}</p>
            <nav aria-label={t("Gallery controls", "Kontrol galeri")}>
              <button
                type="button"
                onClick={() =>
                  setSelected((selected + images.length - 1) % images.length)
                }
              >
                {t("Previous", "Sebelumnya")}
              </button>
              <span>
                {selected + 1} / {images.length}
              </span>
              <button
                type="button"
                onClick={() => setSelected((selected + 1) % images.length)}
              >
                {t("Next", "Berikutnya")}
              </button>
            </nav>
          </>
        )}
      </dialog>
    </>
  );
}
