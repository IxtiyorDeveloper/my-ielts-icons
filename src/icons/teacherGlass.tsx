import * as React from "react";
import { IIconProps } from "types";

const SvgComponent = (props: IIconProps) => (
  <svg
    width={props.width ?? 26}
    height={props.width ?? 25}
    viewBox="0 0 26 25"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M22.004 21.003H5.997a2 2 0 0 1-2-2.001V17a2 2 0 0 1 2-2.001h16.007M21.006 18H7"
      stroke="#777E91"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      clipRule="evenodd"
      d="M8.283 10.995a3.001 3.001 0 1 0 0-6.003 3.001 3.001 0 0 0 0 6.003ZM17.72 10.995a3.001 3.001 0 1 0 0-6.003 3.001 3.001 0 0 0 0 6.003Z"
      stroke="#777E91"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M11.285 7.992a2.144 2.144 0 0 1 3.43 0M3.996 7.992h1.286M20.719 7.992h1.285"
      stroke="#777E91"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default SvgComponent;
