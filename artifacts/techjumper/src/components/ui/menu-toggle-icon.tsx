import * as React from 'react';
import { cn } from '@/lib/utils';

type Props = React.ComponentProps<'svg'> & { open: boolean; duration?: number };

/** Animated hamburger <-> X icon. (Helper dependency of 21st.dev "Header 1" by efferd.) */
export function MenuToggleIcon({ open, className, duration = 300, ...props }: Props) {
	const t = { transitionDuration: `${duration}ms` };
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={2}
			strokeLinecap="round"
			strokeLinejoin="round"
			className={cn(className)}
			{...props}
		>
			<line x1="4" y1="6" x2="20" y2="6" style={{ ...t, transformOrigin: '12px 6px', transform: open ? 'translateY(6px) rotate(45deg)' : 'none' }} className="transition-transform" />
			<line x1="4" y1="12" x2="20" y2="12" style={t} className={cn('transition-opacity', open ? 'opacity-0' : 'opacity-100')} />
			<line x1="4" y1="18" x2="20" y2="18" style={{ ...t, transformOrigin: '12px 18px', transform: open ? 'translateY(-6px) rotate(-45deg)' : 'none' }} className="transition-transform" />
		</svg>
	);
}
