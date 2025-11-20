import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    width={props.width ?? 24}
    height={props.height ?? 24}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M18.5 14h-13A1.5 1.5 0 0 1 4 12.5V5a2 2 0 0 1 2-2h7"
      stroke="#777E91"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      clipRule="evenodd"
      d="M18.998 21H5a2 2 0 0 1-1.923-2.549l1.064-3.726A1 1 0 0 1 5.103 14h13.792a1 1 0 0 1 .961.725l1.065 3.726A2 2 0 0 1 18.998 21Z"
      stroke="#777E91"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M10 18h4M18 3.002v.808M16 5.42a1.839 1.839 0 0 1 2-1.615M18 10.998v-.808M20 8.578a1.839 1.839 0 0 1-2 1.616M19.95 5.072A1.95 1.95 0 0 0 18 3.809M16.05 8.93A1.95 1.95 0 0 0 18 10.193M16 5.422v0c0 .684.483 1.273 1.154 1.407l1.692.339C19.517 7.302 20 7.89 20 8.575v0M11 6h2M12 9h1"
      stroke="#777E91"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default SvgComponent;
