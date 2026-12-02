export default function Hero({ image, children, className = "" }) {
  return (
    <section
      className={`flex min-h-[300px] flex-col items-center justify-center bg-cover bg-center px-5 text-center md:aspect-[3/1] ${className}`}
      style={{ backgroundImage: `url("${image}")` }}
    >
      {children}
    </section>
  );
}
