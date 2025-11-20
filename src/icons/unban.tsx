import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 13}
    height={props.height || 17}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 13 17"
    {...props}
  >
    <path
      d="M12.3 0 8.258 2.477 4.765.337.703 2.503v9.688l4.043-2.363 3.518 2.056L12.3 9.411V0ZM5.278 1.897l2.448 1.5v6.942L5.278 8.907v-7.01ZM1.766 3.14l2.45-1.307v7.074l-2.45 1.432v-7.2Zm9.472 5.676-2.449 1.5V3.397l2.449-1.5v6.919Zm-4.752 3.35-2.417 2.417L6.486 17l.751-.75-1.134-1.135h2.832v-1.063H6.103l1.134-1.135-.751-.75Z"
      fill={props.color || "#23262F"}
    />
  </svg>
);

export default SvgComponent;
