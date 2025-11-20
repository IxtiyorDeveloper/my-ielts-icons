import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const WalletSvg: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 24}
    height={props.height || 24}
    fill="none"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M13.499 13.48a.25.25 0 0 0-.249.252.25.25 0 1 0 .249-.251"
      stroke={props.color || "#777E91"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M3 6.283V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-1M21 9h-4"
      stroke={props.color || "#777E91"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      clipRule="evenodd"
      d="M13.325 20.92A3 3 0 0 0 17 17.999V9.386a3 3 0 0 0-2.325-2.923L5.45 4.333A2 2 0 0 0 3 6.283v9.869a3 3 0 0 0 2.325 2.923l8 1.847v0Z"
      stroke={props.color || "#777E91"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default WalletSvg;
