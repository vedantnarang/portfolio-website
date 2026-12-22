import { GRADUATION } from "@/components/home/shared/profile";
import { SectionHeading } from "@/components/home/shared/section-heading";

export function Education(): React.JSX.Element {
  return (
    <div id="education">
      <SectionHeading
        id="education-heading"
        lead="Where"
        muted="I studied"
        className="text-title-small"
      />
      <div data-reveal-group>
        <div className="rounded-card border border-rule-soft bg-raised p-education-inset wrap-anywhere">
          <h3 className="text-institution">{GRADUATION.university}</h3>
          <p className="mt-1 text-balance text-tone">B.Tech in Computer Science and Engineering</p>
          <p className="mt-1 text-tone [&_time]:whitespace-nowrap">
            <time dateTime="2022-10">October 2022</time> to{" "}
            <time dateTime={GRADUATION.month}>{GRADUATION.date}</time>
          </p>
          <p className="mt-3.5 font-bold text-chalk">
            {GRADUATION.label} in {GRADUATION.date}
          </p>
        </div>
      </div>
    </div>
  );
}
