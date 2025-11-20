import * as React from "react";
import { IIconProps } from "types";
const SvgComponent = (props: IIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={20}
    height={20}
    viewBox="0 0 20 20"
    fill="none"
    {...props}
  >
    <path
      stroke={props.color || "#141416"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M13.753 13.335H9.168M6.249 13.23a.104.104 0 1 0 0 .21.104.104 0 0 0 0-.21M13.753 10H9.168M6.249 2.497v2.501M13.753 2.497v2.501"
    />
    <rect
      width={15.006}
      height={13.756}
      x={2.496}
      y={3.748}
      stroke={props.color || "#141416"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      rx={3}
    />
    <path
      stroke={props.color || "#141416"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M6.249 9.896a.104.104 0 1 0 0 .208.104.104 0 0 0 0-.208"
    />
  </svg>
);
export default SvgComponent;
