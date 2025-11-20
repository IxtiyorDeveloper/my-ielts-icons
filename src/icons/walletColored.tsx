import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const WalletColoredSvg: FC<IIconProps> = (props) => (
  <svg
    width={20}
    height={21}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M11.499 11.48a.25.25 0 0 0-.249.252.25.25 0 1 0 .249-.251Z"
      fill="#87A5FF"
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M1 4.283V4a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-1M19 7h-4Z"
      fill="#87A5FF"
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M11.325 18.922A3 3 0 0 0 15 16V7.388a3 3 0 0 0-2.325-2.923L3.45 2.335A1.999 1.999 0 0 0 1 4.284v9.87a3 3 0 0 0 2.325 2.923l8 1.846Z"
      fill="#87A5FF"
    />
    <path
      d="M1 4.283V4a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-1M1 4.283a1.999 1.999 0 0 1 2.45-1.947l9.225 2.129A3 3 0 0 1 15 7.388V16M1 4.283v9.87a3 3 0 0 0 2.325 2.923l8 1.846A3 3 0 0 0 15 16m4-9h-4m-3.501 4.48a.25.25 0 0 0-.249.252.25.25 0 1 0 .249-.251Z"
      stroke="#3047B7"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default WalletColoredSvg;
