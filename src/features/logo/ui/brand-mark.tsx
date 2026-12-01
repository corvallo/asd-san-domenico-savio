type BrandMarkProps = { size?: number };

/** Club badge (public/logo.png), used in header and footer. Decorative: the brand name sits next to it. */
export const BrandMark = ({ size = 64 }: BrandMarkProps) => (
  <img src='/logo.png' alt='' width={size} height={size} className='shrink-0 rounded-full' />
);
