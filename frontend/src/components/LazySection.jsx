import React, { useEffect, useRef, useState } from 'react';

export default function LazySection({
  children,
  id,
  minHeight = '320px',
  rootMargin = '350px 0px',
  className = '',
  style
}) {
  const ref = useRef(null);
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setShouldRender(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  return (
    <div
      ref={ref}
      id={id}
      className={className}
      style={shouldRender ? style : { minHeight, ...style }}
    >
      {shouldRender ? children : null}
    </div>
  );
}
