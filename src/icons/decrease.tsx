import * as React from "react";
import { FC } from "react";
import { IIconProps } from "../types";

const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 15}
    height={props.height || 9}
    fill="none"
    {...props}
  >
    <path
      fill={props.color || "#E92857"}
      fillRule="evenodd"
      stroke={props.color || "#E92857"}
      strokeWidth={0.4}
      d="M13.841 7.841a.542.542 0 0 0 0-.766L8.693 1.927a.542.542 0 0 0-.767 0L5.6 4.253 1.918.572a.542.542 0 0 0-.766.766l4.065 4.065a.542.542 0 0 0 .766 0L8.31 3.076l4.765 4.765a.542.542 0 0 0 .766 0Z"
      clipRule="evenodd"
    />
    <path
      fill={props.color || "#E92857"}
      fillRule="evenodd"
      stroke={props.color || "#E92857"}
      strokeWidth={0.4}
      d="M9.664 7.458a.542.542 0 0 0 .542.542h3.252A.542.542 0 0 0 14 7.458V4.206a.542.542 0 0 0-1.084 0v2.71h-2.71a.542.542 0 0 0-.542.542Z"
      clipRule="evenodd"
    />
  </svg>
);
export default SvgComponent;
