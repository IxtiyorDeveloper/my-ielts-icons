import * as React from 'react'
import { FC } from 'react'
import { IIconProps } from 'types'

const UserSearchSvg: FC<IIconProps> = (props) => (
  <svg
    width={props.width ?? '16'}
    height={props.height ?? '16'}
    viewBox='0 0 16 16'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
  >
    <path
      d='M2.66602 13.332C2.66602 11.6654 3.99935 10.332 5.66602 10.332H7.39935'
      stroke={props.color ?? '#777E90'}
      strokeWidth='1.2'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <path
      d='M9.99999 3.46797C11.1333 4.6013 11.1333 6.4013 9.99999 7.46797C8.86666 8.53464 7.06666 8.6013 5.99999 7.46797C4.93333 6.33464 4.86666 4.53464 5.99999 3.46797C7.13333 2.4013 8.86666 2.4013 9.99999 3.46797'
      stroke={props.color ?? '#777E90'}
      strokeWidth='1.2'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <path
      d='M12.2662 10.5332C12.9329 11.1999 12.9329 12.2665 12.2662 12.9332C11.5995 13.5999 10.5329 13.5999 9.86621 12.9332C9.19954 12.2665 9.19954 11.1999 9.86621 10.5332C10.5329 9.86654 11.5995 9.86654 12.2662 10.5332'
      stroke={props.color ?? '#777E90'}
      strokeWidth='1.2'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <path
      d='M13.3333 14.0003L12.2666 12.9336'
      stroke={props.color ?? '#777E90'}
      strokeWidth='1.2'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </svg>
)

export default UserSearchSvg
