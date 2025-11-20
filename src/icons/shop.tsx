import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";
import { textColors } from "../styles/theme";

const ShopSvg: FC<IIconProps> = (props) => (
  <svg
    width={20}
    height={20}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M8.333 17.5H5a1.667 1.667 0 0 1-1.667-1.667v-8.75c0-.69.56-1.25 1.25-1.25h10.834c.69 0 1.25.56 1.25 1.25v2.084M12.917 5.833V5A2.917 2.917 0 0 0 10 2.083v0A2.917 2.917 0 0 0 7.083 5v.833"
      stroke={props?.color ?? textColors.yourShadow}
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      clipRule="evenodd"
      d="M13.394 11.23a.711.711 0 0 1 1.276 0l.52 1.055c.104.21.304.355.536.39l1.164.168a.711.711 0 0 1 .394 1.214l-.842.821a.711.711 0 0 0-.205.63l.199 1.159a.711.711 0 0 1-1.032.75l-1.041-.548a.711.711 0 0 0-.662 0l-1.042.548a.711.711 0 0 1-1.032-.75l.2-1.16a.711.711 0 0 0-.205-.629l-.843-.821a.711.711 0 0 1 .395-1.214l1.164-.169a.711.711 0 0 0 .535-.39l.52-1.054Z"
      stroke={props?.color ?? textColors.yourShadow}
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default ShopSvg;
