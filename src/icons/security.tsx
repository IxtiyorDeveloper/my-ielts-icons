import * as React from "react";
import { IIconProps } from "types";

function SecuritySvg(props: IIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || 34}
      height={props.height || 33}
      fill="none"
      viewBox="0 0 34 33"
      {...props}
    >
      <g filter="url(#a)">
        <path
          stroke={props.color || "#777E91"}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2.667}
          d="M12.002 14.337v-4.001a5.336 5.336 0 0 1 10.67 0v4.001m-.753 9.344V19.68m2.04 9.493H10.622a2.667 2.667 0 0 1-2.668-2.668v-9.337a2.667 2.667 0 0 1 2.668-2.668H23.96a2.667 2.667 0 0 1 2.668 2.668v9.337a2.667 2.667 0 0 1-2.668 2.668Zm-6.573-7.54.015.076-.064.043-.064-.043.015-.075h.098Zm-4.582 0 .015.076-.064.043-.064-.043.015-.075h.098Z"
        />
      </g>
      <defs>
        <filter
          id="a"
          width={21.34}
          height={26.844}
          x={6.621}
          y={3.664}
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
          <feOffset />
          <feGaussianBlur stdDeviation={1.333} />
          <feComposite in2="hardAlpha" k2={-1} k3={1} operator="arithmetic" />
          <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
          <feBlend in2="shape" result="effect1_innerShadow_6565_435607" />
        </filter>
      </defs>
    </svg>
  );
}

export default SecuritySvg;
