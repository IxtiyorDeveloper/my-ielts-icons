import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      width={props.width ?? '20'}
      height={props.height ?? '20'}
      viewBox='0 0 20 20'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M8.88867 17.5031L9.99997 16.3918L8.88867 15.2805'
        stroke={props.color ?? 'white'}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M17.4111 11.6724C17.9355 11.9913 18.2787 12.5387 18.3374 13.1496C18.3374 14.5135 16.1698 15.6782 13.1035 16.1576'
        stroke={props.color ?? 'white'}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M2.58931 11.6724C2.06496 11.9913 1.7217 12.5387 1.66309 13.1496C1.66309 14.9404 5.39547 16.3918 9.99989 16.3918'
        stroke={props.color ?? 'white'}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M12.8511 11.6982H7.15038C6.88325 11.6973 6.66693 11.481 6.66602 11.2138V10.8203C6.66922 9.70177 7.57496 8.79566 8.69353 8.79199H11.3079C12.4265 8.79566 13.3323 9.70177 13.3355 10.8203V11.2138C13.3345 11.481 13.1182 11.6973 12.8511 11.6982V11.6982Z'
        stroke={props.color ?? 'white'}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M9.99982 6.37105C8.93055 6.3715 8.06306 5.50562 8.06153 4.43634C8.06 3.36707 8.92501 2.49871 9.99428 2.4961C11.0636 2.4935 11.9328 3.35763 11.9365 4.4269C11.9382 4.94176 11.735 5.43616 11.3716 5.80092C11.0083 6.16569 10.5147 6.37083 9.99982 6.37105V6.37105Z'
        stroke={props.color ?? 'white'}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}

export default SvgComponent
