import * as React from "react"
import { IIconProps } from "types"

function SvgComponent(props:IIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width??42}
      height={props.height??43}
      viewBox="0 0 42 43"
      fill="none"
      {...props}
    >
      <g filter="url(#filter0_d_13915_270097)">
        <path
          d="M29.948 25.711a2.105 2.105 0 01-2.106 2.105H14.158a2.105 2.105 0 01-2.105-2.105V15.35c0-1.163 3.048-3.323 4.21-3.323h10.855c1.629 0 2.83 1.217 2.83 2.829V25.71z"
          fill={props.color??"#B68D00"}
        />
        <path
          d="M28.895 27.817a2.105 2.105 0 01-2.105 2.105H15.21a2.105 2.105 0 01-2.105-2.105V15.185c0-2.168-.01-2.105 2.632-2.105H26.79a2.105 2.105 0 012.105 2.105v12.632z"
          fill={props.bgColor??"#CCD6DD"}
        />
        <path
          d="M27.842 28.343a1.579 1.579 0 01-1.579 1.579H13.632a1.579 1.579 0 01-1.58-1.58v-12.63a1.579 1.579 0 011.58-1.58h12.631a1.579 1.579 0 011.58 1.58v12.63z"
          fill={props.bgColor??"#E1E8ED"}
        />
        <path
          d="M27.841 28.867a2.105 2.105 0 01-2.105 2.106H14.683a2.105 2.105 0 01-2.105-2.106V17.288a2.105 2.105 0 012.105-2.105h11.053a2.105 2.105 0 012.105 2.105v11.58z"
          fill={props.color??"#DBAD00"}
        />
        <path
          d="M26.789 28.867a2.105 2.105 0 01-2.106 2.106h-10a2.105 2.105 0 01-2.105-2.106V18.341a2.105 2.105 0 012.105-2.105H24.86c1.162 0 1.929.766 1.929 1.929v10.702z"
          fill={props.color??"#FFCF00"}
        />
        <path
          d="M14.684 15.183c-.888 0-.91-1.011-.526-1.447.438-.495 1.118-.658 2.336-.658h.822v-1.053h-1.431c-2.089 0-3.832 1.316-3.832 2.83v14.012a2.105 2.105 0 002.105 2.106h1.053v-15.79h-.527z"
          fill={props.color??"#B68D00"}
        />
      </g>
      <defs>
        <filter
          id="filter0_d_13915_270097"
          x={0.0527344}
          y={0.0234375}
          width={41.8945}
          height={42.9492}
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity={0} result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset />
          <feGaussianBlur stdDeviation={6} />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix values="0 0 0 0 0.564015 0 0 0 0 0.457847 0 0 0 0 0 0 0 0 0.16 0" />
          <feBlend
            in2="BackgroundImageFix"
            result="effect1_dropShadow_13915_270097"
          />
          <feBlend
            in="SourceGraphic"
            in2="effect1_dropShadow_13915_270097"
            result="shape"
          />
        </filter>
      </defs>
    </svg>
  )
}

export default SvgComponent
