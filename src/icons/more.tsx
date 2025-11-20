import * as React from "react";
import {IIconProps} from "types";

const MoreInfoSvg = (props: IIconProps) => (
  <svg
    width={props.width || 14}
    height={props.height || 14}
    fill='none'
    viewBox='0 0 14 14'
    xmlns='http://www.w3.org/2000/svg'
    {...props}
  >
    <path
      clipRule='evenodd'
      d='M10.713 10.713v0a5.25 5.25 0 0 1-7.425 0v0a5.25 5.25 0 0 1 0-7.425v0a5.25 5.25 0 0 1 7.425 0v0a5.25 5.25 0 0 1 0 7.425Z'
      stroke={props.color || '#4663DB'}
      strokeWidth={1.125}
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <path
      d='m8.75 5.25-3.5 3.5M6.125 5.25H8.75v2.625'
      stroke={props.color || '#4663DB'}
      strokeWidth={1.125}
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </svg>
);

export default MoreInfoSvg;
