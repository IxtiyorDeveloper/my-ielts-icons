import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 14}
    height={props.height || 14}
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M1.435 3.153c-.077.123-.027.28.097.357l5.162 3.196a.583.583 0 0 0 .614 0l5.163-3.196c.123-.077.174-.234.097-.357a1.749 1.749 0 0 0-1.483-.821H2.918c-.625 0-1.174.328-1.483.82Z"
      fill={props?.color ?? "#23262F"}
    />
    <path
      d="M12.835 5.18a.292.292 0 0 0-.446-.247L7.922 7.698a1.75 1.75 0 0 1-1.842 0L1.613 4.933a.292.292 0 0 0-.445.248v4.734c0 .967.783 1.75 1.75 1.75h8.167a1.75 1.75 0 0 0 1.75-1.75V5.181Z"
      fill={props?.color ?? "#23262F"}
    />
  </svg>
);

export default SvgComponent;
