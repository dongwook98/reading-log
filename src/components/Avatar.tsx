export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface AvatarProps {
  src?: string | null; // 아바타 이미지 URL
  alt?: string; // 이미지 설명
  size?: AvatarSize; // 크기
  rounded?: boolean; // 동그랗게 만들지 여부
  border?: boolean; // 테두리 표시 여부
  className?: string; // 추가 Tailwind 클래스
}

const sizeMap: Record<AvatarSize, string> = {
  xs: 'w-6 h-6 text-xs',
  sm: 'w-8 h-8 text-sm',
  md: 'w-12 h-12 text-base',
  lg: 'w-16 h-16 text-lg',
  xl: 'w-24 h-24 text-xl',
};

export default function Avatar({
  src,
  alt = 'avatar',
  size = 'md',
  rounded = true,
  border = false,
  className = '',
}: AvatarProps) {
  const baseClasses = `${sizeMap[size]} ${
    rounded ? 'rounded-full' : 'rounded-md'
  } ${
    border ? 'border border-border' : ''
  } bg-gray-200 flex items-center justify-center overflow-hidden`;

  // fallback 이니셜
  const initials = alt
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase();

  return src ? (
    <img src={src} alt={alt} className={`${baseClasses} ${className}`} />
  ) : (
    <div className={`${baseClasses} ${className} text-gray-600 font-semibold`}>
      {initials || '👤'}
    </div>
  );
}
