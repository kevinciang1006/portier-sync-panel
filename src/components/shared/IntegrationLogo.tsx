import type { ReactElement } from 'react';
import type { Integration } from '@/types';

interface IntegrationLogoProps {
  integration: Integration;
  size?: number;
}

export function IntegrationLogo({ integration, size = 36 }: IntegrationLogoProps): ReactElement {
  const radius = Math.round(size * 0.28);
  const fontSize = Math.round(size * 0.33);

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        background: integration.logoColor + '18',
        border: `1.5px solid ${integration.logoColor}30`,
        fontSize,
        color: integration.logoColor,
      }}
      className="flex items-center justify-center font-bold flex-shrink-0 tracking-tight"
    >
      {integration.logoInitials}
    </div>
  );
}
