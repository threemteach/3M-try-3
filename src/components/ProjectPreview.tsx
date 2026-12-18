import Image from "next/image";
import type { Project } from "@/lib/projects";

function DeviceScreen({
  mobile,
  src,
  title,
  eager,
}: {
  mobile?: boolean;
  src: string;
  title: string;
  eager?: boolean;
}) {
  return (
    <div className={mobile ? "device-screen phone-screen" : "device-screen desktop-screen"}>
      {src ? (
        <Image
          src={src}
          alt=""
          fill
          unoptimized={src.startsWith("https://")}
          sizes={mobile ? "(max-width: 639px) 160px, 210px" : "(max-width: 639px) 85vw, 900px"}
          priority={eager}
          draggable={false}
          className={mobile ? "preview-poster preview-phone-mockup" : "preview-poster"}
        />
      ) : mobile ? (
        <span className="preview-placeholder preview-phone-placeholder" />
      ) : (
        <span className="preview-placeholder">{title}</span>
      )}
    </div>
  );
}

export default function ProjectPreview({
  project,
  eager = false,
}: {
  project: Project;
  eager?: boolean;
}) {
  const desktopSrc = project.desktopPreviewImage || project.image;
  const mobileSrc = project.mobilePreviewImage;

  return (
    <div className="project-devices" dir="ltr" aria-hidden="true">
      <div className="desktop-shell">
        <div className="browser-chrome">
          <i />
          <i />
          <i />
        </div>
        <DeviceScreen src={desktopSrc} title={project.title} eager={eager} />
      </div>
      <div className="iphone-shell">
        <DeviceScreen mobile src={mobileSrc} title={project.title} eager={eager} />
      </div>
    </div>
  );
}
