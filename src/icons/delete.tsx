import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 17}
    height={props.height || 17}
    viewBox="0 0 17 17"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      clipRule="evenodd"
      d="M10.716 14.129H6.287a1.407 1.407 0 0 1-1.402-1.3L4.28 4.985h8.441l-.603 7.846a1.407 1.407 0 0 1-1.403 1.299v0Z"
      stroke={props?.color ?? "#E92857"}
      strokeWidth={1.125}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M13.504 4.985H3.5"
      stroke={props?.color ?? "#E92857"}
      strokeWidth={1.125}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      clipRule="evenodd"
      d="M6.742 2.871h3.518c.388 0 .703.315.703.704V4.98H6.039V3.575c0-.389.315-.704.703-.704Z"
      stroke={props?.color ?? "#E92857"}
      strokeWidth={1.125}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9.73 7.797v3.517M7.27 7.797v3.517"
      stroke={props?.color ?? "#E92857"}
      strokeWidth={1.125}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default SvgComponent;
