import Image from "next/image";

export function Banner({
  href = "/",
  className = "",
}: {
  href?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={className}
      style={{
        textDecoration: "none",
        color: "inherit",
      }}
    >
      <Image
        src="/cloudsync-banner.jpg"
        sizes="(max-width: 768px) 100vw, 1200px"
        alt="CloudSync — Your private home for photos, documents and everything in between"
        width={1600}
        height={1200}
        className="h-auto w-full rounded-3xl shadow-soft"
        priority={false}
      />
    </a>
  );
}