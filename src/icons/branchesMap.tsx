import * as React from "react";
import { FC } from "react";
import { IIconProps } from "../types";
const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <path
      stroke="#777E91"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9.116 14.188C5.562 14.655 3 15.96 3 17.5c0 1.933 4.029 3.5 9 3.5s9-1.567 9-3.5c0-1.54-2.562-2.845-6.116-3.313"
    />
    <path
      stroke="#777E91"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M18 7.833C18 4.612 15.314 2 12 2S6 4.612 6 7.833C6 12.208 12 17 12 17s6-4.792 6-9.167Z"
      clipRule="evenodd"
    />
    <path
      stroke="#777E91"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M13.414 6.586a2 2 0 1 1-2.828 2.828 2 2 0 0 1 2.828-2.828"
    />
  </svg>
);
export default SvgComponent;
