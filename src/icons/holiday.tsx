import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";
import { bgColors } from "../styles/theme";
const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={33}
    height={32}
    fill="none"
    {...props}
  >
    <path
      fill={bgColors.brotherBlue}
      d="M30.5 15a1 1 0 0 0-1 1v3a1 1 0 0 0 2 0v-3a1 1 0 0 0-1-1Z"
    />
    <path
      fill={bgColors.brotherBlue}
      d="M27.5 4.125V3a1 1 0 0 0-2 0v1h-8V3a1 1 0 0 0-2 0v1h-8V3a1 1 0 0 0-2 0v1.125a5.1 5.1 0 0 0-4 4.969v15.812A5.1 5.1 0 0 0 6.594 30h19.812a5.1 5.1 0 0 0 5.094-5.094V24a1 1 0 0 0-2 0v.906A3.1 3.1 0 0 1 26.406 28H6.594A3.1 3.1 0 0 1 3.5 24.906V9.094a3.091 3.091 0 0 1 2-2.885V7a1 1 0 0 0 2 0V6h8v1a1 1 0 0 0 2 0V6h8v1a1 1 0 0 0 2 0v-.791a3.09 3.09 0 0 1 2 2.884V12a1 1 0 0 0 2 0V9.094a5.1 5.1 0 0 0-4-4.969Z"
    />
    <path
      fill={bgColors.brotherBlue}
      d="M8.5 11h-2a1 1 0 0 0 0 2h2a1 1 0 0 0 0-2Zm6 0h-2a1 1 0 0 0 0 2h2a1 1 0 0 0 0-2Zm4 2h2a1 1 0 0 0 0-2h-2a1 1 0 0 0 0 2Zm8-2h-2a1 1 0 0 0 0 2h2a1 1 0 0 0 0-2Zm-18 4h-2a1 1 0 0 0 0 2h2a1 1 0 0 0 0-2Zm6 0h-2a1 1 0 0 0 0 2h2a1 1 0 0 0 0-2Zm4 2h2a1 1 0 0 0 0-2h-2a1 1 0 0 0 0 2Zm8-2h-2a1 1 0 0 0 0 2h2a1 1 0 0 0 0-2Zm-18 4h-2a1 1 0 0 0 0 2h2a1 1 0 0 0 0-2Zm6 0h-2a1 1 0 0 0 0 2h2a1 1 0 0 0 0-2Zm-6 4h-2a1 1 0 0 0 0 2h2a1 1 0 0 0 0-2Zm6 0h-2a1 1 0 0 0 0 2h2a1 1 0 0 0 0-2Zm3 1a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1h-8a1 1 0 0 0-1 1v4Zm2-3h6v2h-6v-2Z"
    />
  </svg>
);
export default SvgComponent;
