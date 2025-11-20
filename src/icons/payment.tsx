import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";
import { textColors } from "../styles/theme";

const PaymentSvg: FC<IIconProps> = (props) => (
  <svg
    viewBox="0 0 20 20"
    width={props.width || 20}
    height={props.height || 20}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M5.184 4.258A7.448 7.448 0 0 1 10 2.5a7.5 7.5 0 0 1 7.5 7.5 7.455 7.455 0 0 1-.798 3.35l-2.234-1.116M14.817 15.742A7.449 7.449 0 0 1 10 17.5 7.5 7.5 0 0 1 2.5 10c0-1.206.292-2.342.797-3.35l2.235 1.116M10 5.833v1.042M10 14.167v-1.042"
      stroke={props?.color ?? textColors.yourShadow}
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12.073 8.333a1.558 1.558 0 0 0-1.552-1.458H9.379a1.462 1.462 0 0 0-.356 2.882l1.953.49a1.463 1.463 0 0 1-.356 2.881H9.478c-.828 0-1.499-.646-1.552-1.461"
      stroke={props?.color ?? textColors.yourShadow}
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default PaymentSvg;
