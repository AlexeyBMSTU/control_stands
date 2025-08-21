import React, { FunctionComponent, SVGProps } from 'react';

interface IconProps {
  Component: FunctionComponent<SVGProps<SVGSVGElement>>;
  size?: number;
  className?: string;
}

const Icon: React.FC<IconProps> = ({
  Component,
  size = 24,
  className = '',
}): React.ReactNode => {
  return (
    <Component
      width={size}
      height={size}
      className={`icon icon-${name} ${className}`}
    />
  );
};

export default Icon;
