import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 22}
    height={props.height || 22}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 22 22"
    {...props}
  >
    <rect
      x={3.496}
      y={11}
      width={15.006}
      height={7.503}
      rx={2}
      stroke={props?.color ?? "#777E91"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9.332 13.5h3.335M16.836 11.001v-4.3c0-.716-.581-1.296-1.298-1.296h-4.196a.65.65 0 0 1-.536-.285l-.91-1.339a.648.648 0 0 0-.536-.283H6.461a1.296 1.296 0 0 0-1.297 1.297v6.206"
      stroke={props?.color ?? "#777E91"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default SvgComponent;
