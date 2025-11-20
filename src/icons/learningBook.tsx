import * as React from "react";
import { IIconProps } from "types";

const LearningBookSvg = (props: IIconProps) => (
  <svg
    width={props.width || 16}
    height={props.height || 16}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    {...props}
  >
    <path
      d="M8.001 5.33V3.238"
      stroke={props.color || "#777E91"}
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      clipRule="evenodd"
      d="M13.038 14.003H9.972c-.446 0-.863-.223-1.11-.594l-1.356-2.033a1.037 1.037 0 0 1 .24-1.405 1.089 1.089 0 0 1 1.407.148l.55.55V7a1 1 0 1 1 2 0v1.682l1.846.301c.708.116 1.198.77 1.109 1.482l-.296 2.37a1.334 1.334 0 0 1-1.324 1.168Z"
      stroke={props.color || "#777E91"}
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M5.33 10.115a4.197 4.197 0 0 0-2.328.466.67.67 0 0 1-1.006-.573V3.86a1.322 1.322 0 0 1 .542-1.079 4.245 4.245 0 0 1 5.46.458 4.245 4.245 0 0 1 5.462-.458c.343.252.545.653.541 1.079v2.805"
      stroke={props.color || "#777E91"}
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default LearningBookSvg;
