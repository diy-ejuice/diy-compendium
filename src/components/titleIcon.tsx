import { Fragment } from 'react';
import type { IconProp } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

interface TitleIconProps {
  icon: IconProp;
  title: string;
}

export default function TitleIcon({ icon, title }: TitleIconProps) {
  return (
    <Fragment>
      <FontAwesomeIcon icon={icon} fixedWidth size="lg" />
      <span> {title}</span>
    </Fragment>
  );
}
