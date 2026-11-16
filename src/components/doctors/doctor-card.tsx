import Link from "next/link";
import { ViewTransition } from "react";
import { Photo } from "@/components/ui/photo";
import { PhotoPlaceholder } from "@/components/ui/photo-placeholder";
import type { Doctor } from "@/content/site";

/**
 * Короткая карточка врача: портрет, имя, специальность, стаж, направления.
 * Полные сведения, которые требует закон, — на странице врача.
 *
 * Портрет при переходе перетекает в портрет на странице врача — имя
 * перехода у них общее.
 */
export function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <Link href={`/doctors/${doctor.slug}`} className="group flex flex-col gap-5">
      <ViewTransition name={`doctor-photo-${doctor.slug}`} share="morph" default="none">
        {doctor.photo ? (
          <Photo
            src={doctor.photo}
            alt=""
            ratio="portrait"
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          />
        ) : (
          <PhotoPlaceholder label="Портрет врача" decorative />
        )}
      </ViewTransition>

      <span className="flex flex-col gap-2">
        <span className="font-display text-subheading text-ink">{doctor.name}</span>
        <span className="label-mono text-sky">{doctor.role}</span>
        {doctor.experience ? <span className="label-mono text-graphite">{doctor.experience}</span> : null}
      </span>

      {doctor.focus ? <span className="text-graphite">{doctor.focus}</span> : null}
    </Link>
  );
}
