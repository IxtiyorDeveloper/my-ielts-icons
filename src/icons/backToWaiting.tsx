import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const BackToWaiting: FC<IIconProps> = ({ width = 20, height = 20 }) => (
  <svg
    width={width ?? 19}
    height={height ?? 18}
    viewBox="0 0 19 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle
      cx={13.303}
      cy={5.073}
      r={3.62}
      stroke="#323232"
      strokeWidth={1.184}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M13.063 3.469v1.837h1.524"
      stroke="#323232"
      strokeWidth={1.184}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      clipRule="evenodd"
      d="M7.202 12.962h3.203a.724.724 0 0 0 .509-1.24l-5.79-5.716a.724.724 0 0 0-1.233.515v7.96A.724.724 0 0 0 5.12 15l2.081-2.037Z"
      stroke="#323232"
      strokeWidth={1.184}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default BackToWaiting;
