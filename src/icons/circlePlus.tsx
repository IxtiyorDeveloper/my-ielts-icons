import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const CirclePlusSvg: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 20}
    height={props.height || 20}
    fill="none"
    viewBox="0 0 20 20"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M9.999 6.667v6.667M13.335 10H6.668"
      stroke={props.color || "#44B26B"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      clipRule="evenodd"
      d="M10 17.5v0A7.5 7.5 0 0 1 2.5 10v0A7.5 7.5 0 0 1 10 2.5v0a7.5 7.5 0 0 1 7.5 7.5v0a7.5 7.5 0 0 1-7.5 7.5Z"
      stroke={props.color || "#44B26B"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default CirclePlusSvg;
