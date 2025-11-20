import * as React from "react";
import {IIconProps} from "types";

const BankGradientSvg = (props: IIconProps) => (
    <svg
        width={props.width || 58}
        height={props.height || 58}
        fill="none"
        viewBox='0 0 58 58'
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            d="M45.74.004H12.253C5.483.004-.004 5.49-.004 12.26V45.75c0 6.768 5.487 12.256 12.256 12.256h33.489c6.769 0 12.256-5.488 12.256-12.257V12.26C57.997 5.491 52.51.004 45.741.004Z"
            fill="url(#a)"
        />
        <path
            d="M28.918 11.162a1.116 1.116 0 0 0-.56.204l-15.62 11.157a1.117 1.117 0 0 0 .65 2.023h1.116v15.612h-2.232a1.116 1.116 0 0 0-1.116 1.118v4.461c0 .06.003.12.012.179a1.116 1.116 0 0 0 1.104.934h33.462a1.115 1.115 0 0 0 1.113-1.113v-4.463a1.115 1.115 0 0 0-1.113-1.113h-2.293V24.546h1.177a1.117 1.117 0 0 0 .65-2.023L29.653 11.366a1.11 1.11 0 0 0-.735-.204Zm.085 2.488 12.13 8.667H16.868l12.133-8.667h.002Zm0 3.312a1.113 1.113 0 0 0-1.118 1.115 1.116 1.116 0 0 0 1.908.788A1.115 1.115 0 0 0 29 16.962h.002Zm-12.27 7.584h2.164v15.612h-2.164V24.546Zm4.396 0h4.589v15.612h-4.59V24.546Zm6.818 0h2.172v15.612h-2.172V24.546Zm4.4 0h4.464v15.612h-4.463V24.546Zm6.693 0h2.165v15.612H39.04V24.546ZM13.388 42.39h31.23v2.231h-31.23V42.39Z"
            fill="#fff"
        />
        <defs>
            <linearGradient
                id="a"
                x1={9.994}
                y1={10.569}
                x2={138.962}
                y2={135.78}
                gradientUnits="userSpaceOnUse"
            >
                <stop stopColor="#24F3D2"/>
                <stop offset={0.394} stopColor="#0674F0"/>
                <stop offset={0.507} stopColor="#6961B5"/>
                <stop offset={0.813} stopColor="#F34660"/>
                <stop offset={1} stopColor="#EE078D"/>
            </linearGradient>
        </defs>
    </svg>
);

export default BankGradientSvg;
