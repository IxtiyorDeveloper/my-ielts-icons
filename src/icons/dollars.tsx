import * as React from "react";
import { IIconProps } from "types";

const DollarsSvg = (props: IIconProps) => (
  <svg
    width={props.width || 20}
    height={props.height || 15}
    viewBox="0 0 20 15"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <g clipPath="url(#a)">
      <g filter="url(#b)">
        <path
          d="M12.668 6.207H5.024a1.657 1.657 0 0 1-1.403 1.395v2.58a1.657 1.657 0 0 1 1.403 1.395h7.644c.104-.72.679-1.291 1.403-1.395v-2.58a1.657 1.657 0 0 1-1.403-1.395Zm-7.589 3.01h-.52a.236.236 0 1 1 0-.473h.52a.236.236 0 1 1 0 .472Zm3.768 2.053c-1.268 0-2.298-1.067-2.298-2.377 0-1.312 1.03-2.377 2.298-2.377 1.266 0 2.296 1.065 2.296 2.377 0 1.31-1.03 2.377-2.296 2.377Zm4.524-2.29a.236.236 0 0 1-.238.236h-.52a.236.236 0 1 1 0-.472h.52c.13 0 .238.107.238.236Z"
          fill={props.color || "#329961"}
        />
      </g>
      <g filter="url(#c)">
        <path
          d="M8.85 7.911c.188 0 .342.163.342.36 0 .131.107.235.238.235.13 0 .237-.104.237-.236a.833.833 0 0 0-.58-.795v-.071a.237.237 0 0 0-.474 0v.07a.832.832 0 0 0-.582.796c0 .46.368.833.82.833.187 0 .341.16.341.36a.351.351 0 0 1-.342.358.352.352 0 0 1-.344-.359.237.237 0 0 0-.475 0c0 .373.245.692.582.796v.07a.238.238 0 0 0 .475 0v-.07a.833.833 0 0 0 .58-.796.825.825 0 0 0-.818-.83.354.354 0 0 1-.344-.362c0-.196.154-.359.344-.359Z"
          fill={props.color || "#329961"}
        />
      </g>
      <g filter="url(#d)">
        <path
          d="M16.942 3.406H3.882a.237.237 0 0 0-.237.236v.237h12.23c.393 0 .713.318.713.708v7.025h.354a.237.237 0 0 0 .237-.236V3.642a.237.237 0 0 0-.237-.236Z"
          fill={props.color || "#329961"}
        />
      </g>
      <g filter="url(#e)">
        <path
          d="M18.508 1.89H5.448a.237.237 0 0 0-.237.237v.24h12.228c.393 0 .712.318.712.709v7.023h.357a.237.237 0 0 0 .238-.236V2.127a.237.237 0 0 0-.238-.236Z"
          fill={props.color || "#329961"}
        />
      </g>
      <g filter="url(#f)">
        <path
          d="M15.38 4.793H2.32a.236.236 0 0 0-.238.236v7.735c0 .13.105.236.237.236h13.06c.13 0 .238-.107.238-.236V5.029a.237.237 0 0 0-.238-.236Zm-.832 5.613c0 .13-.107.236-.237.236a1.18 1.18 0 0 0-1.183 1.175c0 .13-.107.236-.237.236H4.806a.237.237 0 0 1-.238-.236 1.18 1.18 0 0 0-1.182-1.175.237.237 0 0 1-.238-.236v-3.02c0-.129.107-.235.238-.235a1.18 1.18 0 0 0 1.182-1.176c0-.13.107-.236.238-.236h8.085c.13 0 .237.107.237.236 0 .65.53 1.176 1.183 1.176.13 0 .237.106.237.236v3.019Z"
          fill={props.color || "#329961"}
        />
      </g>
    </g>
    <defs>
      <filter
        id="b"
        x={-0.545}
        y={-2.82}
        width={24.337}
        height={19.259}
        filterUnits="userSpaceOnUse"
        colorInterpolationFilters="sRGB"
      >
        <feFlood floodOpacity={0} result="BackgroundImageFix" />
        <feColorMatrix
          in="SourceAlpha"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
          result="hardAlpha"
        />
        <feOffset dx={2.778} dy={-2.083} />
        <feGaussianBlur stdDeviation={3.472} />
        <feComposite in2="hardAlpha" operator="out" />
        <feColorMatrix values="0 0 0 0 0.196078 0 0 0 0 0.6 0 0 0 0 0.380392 0 0 0 0.2 0" />
        <feBlend
          in2="BackgroundImageFix"
          result="effect1_dropShadow_1945_383552"
        />
        <feBlend
          in="SourceGraphic"
          in2="effect1_dropShadow_1945_383552"
          result="shape"
        />
      </filter>
      <filter
        id="c"
        x={3.865}
        y={-1.859}
        width={15.524}
        height={17.282}
        filterUnits="userSpaceOnUse"
        colorInterpolationFilters="sRGB"
      >
        <feFlood floodOpacity={0} result="BackgroundImageFix" />
        <feColorMatrix
          in="SourceAlpha"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
          result="hardAlpha"
        />
        <feOffset dx={2.778} dy={-2.083} />
        <feGaussianBlur stdDeviation={3.472} />
        <feComposite in2="hardAlpha" operator="out" />
        <feColorMatrix values="0 0 0 0 0.196078 0 0 0 0 0.6 0 0 0 0 0.380392 0 0 0 0.2 0" />
        <feBlend
          in2="BackgroundImageFix"
          result="effect1_dropShadow_1945_383552"
        />
        <feBlend
          in="SourceGraphic"
          in2="effect1_dropShadow_1945_383552"
          result="shape"
        />
      </filter>
      <filter
        id="d"
        x={-0.522}
        y={-5.621}
        width={27.423}
        height={22.095}
        filterUnits="userSpaceOnUse"
        colorInterpolationFilters="sRGB"
      >
        <feFlood floodOpacity={0} result="BackgroundImageFix" />
        <feColorMatrix
          in="SourceAlpha"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
          result="hardAlpha"
        />
        <feOffset dx={2.778} dy={-2.083} />
        <feGaussianBlur stdDeviation={3.472} />
        <feComposite in2="hardAlpha" operator="out" />
        <feColorMatrix values="0 0 0 0 0.196078 0 0 0 0 0.6 0 0 0 0 0.380392 0 0 0 0.2 0" />
        <feBlend
          in2="BackgroundImageFix"
          result="effect1_dropShadow_1945_383552"
        />
        <feBlend
          in="SourceGraphic"
          in2="effect1_dropShadow_1945_383552"
          result="shape"
        />
      </filter>
      <filter
        id="e"
        x={1.045}
        y={-7.136}
        width={27.423}
        height={22.095}
        filterUnits="userSpaceOnUse"
        colorInterpolationFilters="sRGB"
      >
        <feFlood floodOpacity={0} result="BackgroundImageFix" />
        <feColorMatrix
          in="SourceAlpha"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
          result="hardAlpha"
        />
        <feOffset dx={2.778} dy={-2.083} />
        <feGaussianBlur stdDeviation={3.472} />
        <feComposite in2="hardAlpha" operator="out" />
        <feColorMatrix values="0 0 0 0 0.196078 0 0 0 0 0.6 0 0 0 0 0.380392 0 0 0 0.2 0" />
        <feBlend
          in2="BackgroundImageFix"
          result="effect1_dropShadow_1945_383552"
        />
        <feBlend
          in="SourceGraphic"
          in2="effect1_dropShadow_1945_383552"
          result="shape"
        />
      </filter>
      <filter
        id="f"
        x={-2.084}
        y={-4.234}
        width={27.423}
        height={22.095}
        filterUnits="userSpaceOnUse"
        colorInterpolationFilters="sRGB"
      >
        <feFlood floodOpacity={0} result="BackgroundImageFix" />
        <feColorMatrix
          in="SourceAlpha"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
          result="hardAlpha"
        />
        <feOffset dx={2.778} dy={-2.083} />
        <feGaussianBlur stdDeviation={3.472} />
        <feComposite in2="hardAlpha" operator="out" />
        <feColorMatrix values="0 0 0 0 0.196078 0 0 0 0 0.6 0 0 0 0 0.380392 0 0 0 0.2 0" />
        <feBlend
          in2="BackgroundImageFix"
          result="effect1_dropShadow_1945_383552"
        />
        <feBlend
          in="SourceGraphic"
          in2="effect1_dropShadow_1945_383552"
          result="shape"
        />
      </filter>
      <clipPath id="a">
        <path fill="#fff" d="M0 0h20v15H0z" />
      </clipPath>
    </defs>
  </svg>
);

export default DollarsSvg;
