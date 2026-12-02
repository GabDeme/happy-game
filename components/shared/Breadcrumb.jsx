import Link from "next/link";

export default function Breadcrumb({ items, className = "" }) {
  return (
    <nav
      aria-label="Você está em"
      className={`py-3 text-sm ${className}`.trim()}
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <span key={`${item.label}-${index}`}>
            {index > 0 && <span className="mx-2 text-muted">›</span>}
            {item.href && !isLast ? (
              <Link href={item.href}>{item.label}</Link>
            ) : (
              <span aria-current={isLast ? "page" : undefined}>
                {item.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
