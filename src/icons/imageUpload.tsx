import * as React from "react"
import {IIconProps} from "types";

const ImageUploadSvg = (props:IIconProps) => (
    <svg
        width={34}
        height={34}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            d="M21.25 21.25 17 17M17 17l-4.25 4.25M16.997 28.333V17M11.336 26.914H8.503a5.667 5.667 0 0 1 0-11.333l-.015-.1a8.6 8.6 0 1 1 17.029 0l-.014.1a5.667 5.667 0 0 1 0 11.333h-2.834"
            stroke="#353945"
            strokeWidth={2.55}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>

)

export default ImageUploadSvg
