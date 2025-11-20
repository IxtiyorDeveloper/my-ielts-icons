import * as React from "react";
import { IIconProps } from "types";
const SvgComponent = (props: IIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 16}
    height={props.height || 16}
    viewBox="0 0 16 16"
    fill="none"
    {...props}
  >
    <path
      fill={props.color || "#777E91"}
      d="M4.541 1.953C3.125 1.953 2 3.156 2 4.62v6.667c0 1.463 1.125 2.666 2.541 2.666h.126v-12H4.54Zm1.459 0v12h5.458c1.417 0 2.542-1.202 2.542-2.666V4.62c0-1.464-1.125-2.667-2.542-2.667H6ZM8.667 4.62h2.666a.667.667 0 0 1 0 1.333H8.667a.667.667 0 0 1 0-1.333Zm0 2.666h2.666a.667.667 0 0 1 0 1.334H8.667a.667.667 0 0 1 0-1.334Zm0 2.667h2.666a.667.667 0 0 1 0 1.334H8.667a.667.667 0 0 1 0-1.334Z"
    />
  </svg>
);
export default SvgComponent;
