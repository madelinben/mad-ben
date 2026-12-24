// Drop a photo at src/assets/portrait.(jpg|jpeg|png|webp); nothing renders until one exists.
const found = import.meta.glob<string>("../assets/portrait.{jpg,jpeg,png,webp}", {
  eager: true,
  query: "?url",
  import: "default",
});
const src = Object.values(found)[0];

export function Portrait({ className }: { className?: string }) {
  if (!src) return null;
  return (
    <img
      src={src}
      alt="Ben Madelin"
      width={320}
      height={320}
      decoding="async"
      className={`aspect-square w-40 rounded-2xl object-cover sm:w-48 ${className ?? ""}`}
    />
  );
}
