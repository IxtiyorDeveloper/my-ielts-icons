import * as React from "react";
import {IIconProps} from "types";

const ArrowSvg = (props: IIconProps) => (
  <svg
    width={props.width || 8}
    height={props.height || 6}
    fill='none'
    viewBox='0 0 8 6'
    xmlns='http://www.w3.org/2000/svg'
    {...props}
  >
    <path
      d='M3.27 5.485a.5.5 0 0 0 .793 0l3.025-3.93A.5.5 0 0 0 6.692.75H.642a.5.5 0 0 0-.397.805l3.025 3.93Z'
      fill={props.color || '#FFCF00'}
    />
  </svg>
);

export default ArrowSvg;
