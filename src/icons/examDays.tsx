import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";
const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={18}
    height={18}
    fill="none"
    {...props}
  >
    <g filter="url(#a)">
      <path
        fill="#777E91"
        d="M6.004 2a.75.75 0 0 0-.75.75 3 3 0 0 0-3 3v7.5a3 3 0 0 0 3 3h7.5a3 3 0 0 0 3-3v-7.5a3 3 0 0 0-3-3 .75.75 0 1 0-1.5 0h-4.5a.75.75 0 0 0-.75-.75Zm4.383 5.25c.253 0 .48.032.68.117.199.085.375.205.515.352s.23.32.305.515c.074.196.117.412.117.633 0 .248-.044.508-.14.797a3.185 3.185 0 0 1-.446.844l-.89 1.242h-1.15l1.08-1.43h-.024a.724.724 0 0 1-.235.117c-.06.014-.093.024-.14.024a1.11 1.11 0 0 1-.516-.117 1.297 1.297 0 0 1-.421-.328 1.716 1.716 0 0 1-.258-.516 1.877 1.877 0 0 1 .023-1.242c.074-.2.165-.39.304-.54.14-.149.317-.266.516-.351.2-.085.43-.117.68-.117Zm-4.383.117H7.55v4.383h-.985V8.328h-.562v-.961Zm4.383.774a.503.503 0 0 0-.234.07.734.734 0 0 0-.212.164.695.695 0 0 0-.14.21.77.77 0 0 0-.047.282.77.77 0 0 0 .187.516.732.732 0 0 0 .212.164.475.475 0 0 0 .234.047.574.574 0 0 0 .258-.047.648.648 0 0 0 .187-.164.769.769 0 0 0 .188-.516c0-.1-.014-.194-.047-.281a.681.681 0 0 0-.14-.211.651.651 0 0 0-.188-.164.592.592 0 0 0-.258-.07Z"
      />
    </g>
    <defs>
      <filter
        id="a"
        width={19}
        height={19}
        x={0}
        y={0}
        colorInterpolationFilters="sRGB"
        filterUnits="userSpaceOnUse"
      >
        <feFlood floodOpacity={0} result="BackgroundImageFix" />
        <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feColorMatrix
          in="SourceAlpha"
          result="hardAlpha"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
        />
        <feOffset dx={1} dy={1} />
        <feGaussianBlur stdDeviation={2} />
        <feComposite in2="hardAlpha" k2={-1} k3={1} operator="arithmetic" />
        <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.85 0" />
        <feBlend in2="shape" result="effect1_innerShadow_7747_528934" />
      </filter>
    </defs>
  </svg>
);
export default SvgComponent;
