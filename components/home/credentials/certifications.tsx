import { SectionHeading } from "@/components/home/shared/section-heading";
import type { Certificate } from "./certificates";

export function Certifications({
  certificates,
}: {
  certificates: readonly Certificate[];
}): React.JSX.Element {
  return (
    <div id="certifications">
      <SectionHeading
        id="certifications-heading"
        lead="Certificates"
        muted="I’ve earned"
        className="text-title-small"
      />
      {!certificates.some((item) => item.status === "verified") && (
        <p className="text-tone">No certificates have been confirmed yet.</p>
      )}
      {certificates.length > 0 && (
        <ul data-reveal-group data-stagger-ms="70">
          {certificates.map((item) => (
            <li
              key={item.key}
              className="flex flex-col items-start gap-1 border-b border-rule py-4 first:border-t opening:flex-row opening:items-baseline opening:justify-between opening:gap-5"
            >
              <div className="min-w-0 wrap-anywhere">
                <b className="block font-bold">
                  {item.status === "verified" ? item.title : item.placeholder}
                </b>
                <small className="mt-0.5 block text-profile text-tone">{item.issuer}</small>
              </div>
              {item.status === "verified" ? (
                <time
                  dateTime={item.month}
                  className="flex-none text-profile whitespace-nowrap text-tone"
                >
                  {item.monthLabel}
                </time>
              ) : (
                <span className="flex-none rounded-full border border-rule px-2 py-1 text-tag leading-none font-medium text-tone">
                  Details to be added
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
