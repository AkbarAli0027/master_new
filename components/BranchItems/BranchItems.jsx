// import React from 'react'
// import { Box, Typography } from '@mui/material'
// import CardWrapper from '../CardWrapper/CardWrapper'
// import Image from 'next/image'
// import cls from './BranchesItems.module.scss'
// import { ArrowIcon } from '../Icons'
// import Link from 'next/link'
// import { menu } from '../../mock/menu'
// import { useRouter } from 'next/router'
// import { formatWorkingHours } from '../../utils/formatWorkingHours'

// export default function BranchItems({ active, branches }) {
//   const { locale } = useRouter()

//   return (
//     <div className={` ${cls.root} ${active && cls.active}`}>
//       {branches?.data?.map((el, ind) => (
//         <Box
//           display='flex'
//           key={el.id}
//           justifyContent='space-between'
//           className={cls.marginVertical}
//         >
//           <Box style={{ cursor: 'pointer' }} className={cls.boxWidth}>
//             <Link href={`/branches/${el?.id}`} passHref>
//               <div className={cls.box}>
//                 <CardWrapper>
//                   <Box display='flex'>
//                     <Box display='flex' className={cls.branchBox}>
//                       <div className={cls.imageBox}>
//                         <Image
//                           loader={() =>
//                             `https://cp.ectn.uz/files/branches/${el.id}.png`
//                           }
//                           src={`https://cp.ectn.uz/files/branches/${el.id}.png`}
//                           alt={el.title}
//                           width={450}
//                           height={327}
//                           unoptimized={true}
//                           placeholder='blur'
//                           blurDataURL={`https://cp.ectn.uz/files/branches/${el.id}.png`}
//                         />
//                       </div>
//                       <Box
//                         display='flex'
//                         flexDirection='column'
//                         flexWrap='nowrap'
//                         sx={{
//                           marginLeft: 3,
//                           '@media (max-width: 576px)': { marginLeft: 0 },
//                         }}
//                       >
//                         <Typography
//                           variant={`h6`}
//                           color={`black`}
//                           sx={{ marginBottom: '8px' }}
//                           className={cls.title}
//                         >
//                           {
//                             el?.details?.find(
//                               (item) => item?.language === locale
//                             )?.title
//                           }
//                         </Typography>
//                         <Typography
//                           variant={`h14`}
//                           sx={{ maxWidth: '250px' }}
//                           className={cls.text}
//                         >
//                           {el.address}
//                         </Typography>
//                       </Box>
//                     </Box>
//                     <Box className={cls.workingHoursBox} flexBasis='30%'>
//                       <Box
//                         display='flex'
//                         mt={2}
//                         flexDirection='column'
//                         alignItems='flex-start'
//                         justifyContent='flex-start'
//                         marginLeft='16px'
//                       >
//                         <Typography
//                           variant={`h15`}
//                           sx={{ marginBottom: '8px' }}
//                         >
//                           {menu[locale].workingHours}
//                         </Typography>
//                         <Typography>
//                           {formatWorkingHours(
//                             el.details[1]?.work_time_from,
//                             el.details[1]?.work_time_to
//                           )}
//                         </Typography>
//                         {/* BETA KOD TEST */}
                        
//                       </Box>
//                     </Box>
//                     <div className={cls.icon}>
//                       <ArrowIcon />
//                     </div>
//                   </Box>
//                 </CardWrapper>
//               </div>
//             </Link>
//           </Box>
//         </Box>
//       ))}
//     </div>
//   )
// }





import React, { useState } from 'react'
import { Box, Typography } from '@mui/material'
import Image from 'next/image'
import cls from './BranchesItems.module.scss'
import Link from 'next/link'
import { menu } from '../../mock/menu'
import { useRouter } from 'next/router'
import { formatWorkingHours } from '../../utils/formatWorkingHours'

function isOpenNow(timeFrom, timeTo) {
  if (!timeFrom || !timeTo) return null
  const now = new Date()
  const [fh, fm] = timeFrom.split(':').map(Number)
  const [th, tm] = timeTo.split(':').map(Number)
  const cur = now.getHours() * 60 + now.getMinutes()
  const from = fh * 60 + fm
  let to = th * 60 + tm
  if (to < from) to += 24 * 60
  const curAdj = cur < from ? cur + 24 * 60 : cur
  return curAdj >= from && curAdj < to
}

export default function BranchItems({ active, branches }) {
  const { locale } = useRouter()
  const [hoveredId, setHoveredId] = useState(null)

  return (
    <div className={`${cls.root} ${active ? cls.active : ''}`}>
      {branches?.data?.map((el) => {
        const title =
          el?.details?.find((item) => item?.language === locale)?.title ||
          el?.details?.[0]?.title ||
          ''
        const timeFrom = el.details?.[1]?.work_time_from
        const timeTo = el.details?.[1]?.work_time_to
        const openStatus = isOpenNow(timeFrom, timeTo)
        const isHovered = hoveredId === el.id

        return (
          <Box
            key={el.id}
            className={cls.marginVertical}
            onMouseEnter={() => setHoveredId(el.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            <Link href={`/branches/${el?.id}`} passHref>
              <div className={`${cls.card} ${isHovered ? cls.cardHovered : ''}`}>
                {/* Left accent bar */}
                <div className={cls.accentBar} />

                {/* Logo */}
                <div className={cls.imageBox}>
                  <Image
                    loader={() =>
                      `https://cp.ectn.uz/files/branches/${el.id}.png`
                    }
                    src={`https://cp.ectn.uz/files/branches/${el.id}.png`}
                    alt={title}
                    width={450}
                    height={327}
                    unoptimized={true}
                    placeholder='blur'
                    blurDataURL={`https://cp.ectn.uz/files/branches/${el.id}.png`}
                  />
                </div>

                {/* Name + address */}
                <Box className={cls.infoBox}>
                  <Typography variant='h6' className={cls.branchName}>
                    {title}
                  </Typography>
                  <Typography className={cls.branchAddress}>
                    <span className={cls.pinIcon}>
                      <svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
                        <path d='M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z'/>
                        <circle cx='12' cy='10' r='3'/>
                      </svg>
                    </span>
                    {el.address}
                  </Typography>

                  {openStatus !== null && (
                    <span className={`${cls.statusBadge} ${openStatus ? cls.open : cls.closed}`}>
                      <span className={cls.dot} />
                      {openStatus
                        ? locale === 'ru' ? 'Открыто' : "Ochiq"
                        : locale === 'ru' ? 'Закрыто' : "Yopiq"}
                    </span>
                  )}
                </Box>

                {/* Working hours */}
                <Box className={cls.hoursBox}>
                  <Typography className={cls.hoursLabel}>
                    {menu[locale]?.workingHours || 'Ish vaqti'}
                  </Typography>
                  <Typography className={cls.hoursValue}>
                    {formatWorkingHours(timeFrom, timeTo)}
                  </Typography>
                </Box>

                {/* Arrow */}
                <div className={cls.arrowBox}>
                  <svg
                    className={cls.arrow}
                    width='20'
                    height='20'
                    viewBox='0 0 24 24'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth='2'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  >
                    <path d='M5 12h14M12 5l7 7-7 7'/>
                  </svg>
                </div>
              </div>
            </Link>
          </Box>
        )
      })}
    </div>
  )
}