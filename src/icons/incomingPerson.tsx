import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";
const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={30}
    height={20}
    viewBox="0 0 30 20"
    fill="none"
    {...props}
  >
    <path
      stroke={props.color || "#777E91"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M9.999 14.233V17.5M2.5 17.5v-1.227a2.5 2.5 0 0 1 2.01-2.451l2.371-.474c.196-.04.4 0 .566.112v0a4.602 4.602 0 0 0 5.106 0v0a.754.754 0 0 1 .566-.112l2.371.474a2.5 2.5 0 0 1 2.01 2.451V17.5M13.335 6.165v2.168A3.333 3.333 0 0 1 10 11.666v0a3.333 3.333 0 0 1-3.333-3.333V6.165M11.752 11.17l.603 2.415M8.25 11.17l-.604 2.415"
    />
    <path
      stroke={props.color || "#777E91"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="m5.08 5.38 3.712 1.838c.76.376 1.653.376 2.414 0l3.712-1.838a.887.887 0 0 0 0-1.593l-3.712-1.838a2.724 2.724 0 0 0-2.414 0L5.079 3.787a.887.887 0 0 0 0 1.593Z"
      clipRule="evenodd"
    />
    <path
      stroke={props.color || "#777E91"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M15.417 4.612V6.78"
    />
    <path
      stroke={props.bgColor || "#E92857"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="m21.527 8.475 4.95-4.95M25 8.5l-3.475-.024L21.5 5"
    />
  </svg>
);
export default SvgComponent;
