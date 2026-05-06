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





// import React, { useState } from 'react'
// import { Box, Typography } from '@mui/material'
// import Image from 'next/image'
// import cls from './BranchesItems.module.scss'
// import Link from 'next/link'
// import { menu } from '../../mock/menu'
// import { useRouter } from 'next/router'
// import { formatWorkingHours } from '../../utils/formatWorkingHours'

// function isOpenNow(timeFrom, timeTo) {
//   if (!timeFrom || !timeTo) return null
//   const now = new Date()
//   const [fh, fm] = timeFrom.split(':').map(Number)
//   const [th, tm] = timeTo.split(':').map(Number)
//   const cur = now.getHours() * 60 + now.getMinutes()
//   const from = fh * 60 + fm
//   let to = th * 60 + tm
//   if (to < from) to += 24 * 60
//   const curAdj = cur < from ? cur + 24 * 60 : cur
//   return curAdj >= from && curAdj < to
// }

// export default function BranchItems({ active, branches }) {
//   const { locale } = useRouter()
//   const [hoveredId, setHoveredId] = useState(null)

//   return (
//     <div className={`${cls.root} ${active ? cls.active : ''}`}>
//       {branches?.data?.map((el) => {
//         const title =
//           el?.details?.find((item) => item?.language === locale)?.title ||
//           el?.details?.[0]?.title ||
//           ''
//         const timeFrom = el.details?.[1]?.work_time_from
//         const timeTo = el.details?.[1]?.work_time_to
//         const openStatus = isOpenNow(timeFrom, timeTo)
//         const isHovered = hoveredId === el.id

//         return (
//           <Box
//             key={el.id}
//             className={cls.marginVertical}
//             onMouseEnter={() => setHoveredId(el.id)}
//             onMouseLeave={() => setHoveredId(null)}
//           >
//             <Link href={`/branches/${el?.id}`} passHref>
//               <div className={`${cls.card} ${isHovered ? cls.cardHovered : ''}`}>
//                 {/* Left accent bar */}
//                 <div className={cls.accentBar} />

//                 {/* Logo */}
//                 <div className={cls.imageBox}>
//                   <Image
//                     loader={() =>
//                       `https://cp.ectn.uz/files/branches/${el.id}.png`
//                     }
//                     src={`https://cp.ectn.uz/files/branches/${el.id}.png`}
//                     alt={title}
//                     width={450}
//                     height={327}
//                     unoptimized={true}
//                     placeholder='blur'
//                     blurDataURL={`https://cp.ectn.uz/files/branches/${el.id}.png`}
//                   />
//                 </div>

//                 {/* Name + address */}
//                 <Box className={cls.infoBox}>
//                   <Typography variant='h6' className={cls.branchName}>
//                     {title}
//                   </Typography>
//                   <Typography className={cls.branchAddress}>
//                     <span className={cls.pinIcon}>
//                       <svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
//                         <path d='M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z'/>
//                         <circle cx='12' cy='10' r='3'/>
//                       </svg>
//                     </span>
//                     {el.address}
//                   </Typography>

//                   {openStatus !== null && (
//                     <span className={`${cls.statusBadge} ${openStatus ? cls.open : cls.closed}`}>
//                       <span className={cls.dot} />
//                       {openStatus
//                         ? locale === 'ru' ? 'Открыто' : "Ochiq"
//                         : locale === 'ru' ? 'Закрыто' : "Yopiq"}
//                     </span>
//                   )}
//                 </Box>

//                 {/* Working hours */}
//                 <Box className={cls.hoursBox}>
//                   <Typography className={cls.hoursLabel}>
//                     {menu[locale]?.workingHours || 'Ish vaqti'}
//                   </Typography>
//                   <Typography className={cls.hoursValue}>
//                     {formatWorkingHours(timeFrom, timeTo)}
//                   </Typography>
//                 </Box>

//                 {/* Arrow */}
//                 <div className={cls.arrowBox}>
//                   <svg
//                     className={cls.arrow}
//                     width='20'
//                     height='20'
//                     viewBox='0 0 24 24'
//                     fill='none'
//                     stroke='currentColor'
//                     strokeWidth='2'
//                     strokeLinecap='round'
//                     strokeLinejoin='round'
//                   >
//                     <path d='M5 12h14M12 5l7 7-7 7'/>
//                   </svg>
//                 </div>
//               </div>
//             </Link>
//           </Box>
//         )
//       })}
//     </div>
//   )
// }





// import React, { useState } from 'react'
// import { Box, Typography } from '@mui/material'
// import Image from 'next/image'
// import Link from 'next/link'
// import cls from './BranchesItems.module.scss'
// import { menu } from '../../mock/menu'
// import { useRouter } from 'next/router'
// import { formatWorkingHours } from '../../utils/formatWorkingHours'

// function isOpenNow(timeFrom, timeTo) {
//   if (!timeFrom || !timeTo) return null
//   const now = new Date()
//   const [fh, fm] = timeFrom.split(':').map(Number)
//   const [th, tm] = timeTo.split(':').map(Number)
//   const cur = now.getHours() * 60 + now.getMinutes()
//   const from = fh * 60 + fm
//   let to = th * 60 + tm
//   if (to < from) to += 24 * 60
//   const curAdj = cur < from ? cur + 24 * 60 : cur
//   return curAdj >= from && curAdj < to
// }

// const PIN_ICON = (
//   <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
//     <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
//     <circle cx="12" cy="10" r="3" />
//   </svg>
// )

// const ARROW_ICON = (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
//     <path d="M5 12h14M12 5l7 7-7 7" />
//   </svg>
// )

// const CAR_ICON = (
//   <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
//     <path d="M5 17H3a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1l2-4h10l2 4h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2" />
//     <circle cx="7" cy="17" r="2" /><circle cx="17" cy="17" r="2" />
//   </svg>
// )

// const STAR_ICON = (
//   <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
//     <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
//   </svg>
// )

// export default function BranchItems({ active, branches }) {
//   const { locale } = useRouter()
//   const [hoveredId, setHoveredId] = useState(null)

//   const openLabel = locale === 'ru' ? 'Открыто' : 'Ochiq'
//   const closedLabel = locale === 'ru' ? 'Закрыто' : 'Yopiq'
//   const workingHoursLabel = menu[locale]?.workingHours || 'Ish vaqti'

//   return (
//     <div className={`${cls.root} ${active ? cls.active : ''}`}>
//       {branches?.data?.map((el) => {
//         const title =
//           el?.details?.find((item) => item?.language === locale)?.title ||
//           el?.details?.[0]?.title ||
//           ''
//         const timeFrom = el.details?.[1]?.work_time_from
//         const timeTo = el.details?.[1]?.work_time_to
//         const openStatus = isOpenNow(timeFrom, timeTo)
//         const isHovered = hoveredId === el.id

//         return (
//           <div
//             key={el.id}
//             className={cls.marginVertical}
//             onMouseEnter={() => setHoveredId(el.id)}
//             onMouseLeave={() => setHoveredId(null)}
//           >
//             <Link href={`/branches/${el?.id}`} passHref>
//               <a className={`${cls.card} ${isHovered ? cls.cardHovered : ''}`}>
//                 {/* Left accent bar */}
//                 <div className={cls.accentBar} />

//                 {/* Logo */}
//                 <div className={cls.logoBox}>
//                   <Image
//                     loader={() => `https://cp.ectn.uz/files/branches/${el.id}.png`}
//                     src={`https://cp.ectn.uz/files/branches/${el.id}.png`}
//                     alt={title}
//                     width={72}
//                     height={72}
//                     layout="fixed"
//                     unoptimized={true}
//                     placeholder="blur"
//                     blurDataURL={`https://cp.ectn.uz/files/branches/${el.id}.png`}
//                     style={{ objectFit: 'cover', objectPosition: 'center', borderRadius: '14px' }}
//                   />
//                 </div>

//                 {/* Info */}
//                 <div className={cls.infoBox}>
//                   <p className={cls.branchName}>{title}</p>

//                   <p className={cls.branchAddr}>
//                     <span className={cls.pinIcon}>{PIN_ICON}</span>
//                     {el.address}
//                   </p>

//                   <div className={cls.badges}>
//                     {openStatus !== null && (
//                       <span className={`${cls.badge} ${openStatus ? cls.badgeOpen : cls.badgeClosed}`}>
//                         <span className={cls.dot} />
//                         {openStatus ? openLabel : closedLabel}
//                       </span>
//                     )}
//                     {el.is_drive_in && (
//                       <span className={`${cls.badge} ${cls.badgeDrive}`}>
//                         {CAR_ICON} Drive-in
//                       </span>
//                     )}
//                     {el.is_kids && (
//                       <span className={`${cls.badge} ${cls.badgeKids}`}>
//                         {STAR_ICON} Kids
//                       </span>
//                     )}
//                   </div>
//                 </div>

//                 {/* Working hours */}
//                 <div className={cls.hoursBox}>
//                   <p className={cls.hoursLabel}>{workingHoursLabel}</p>
//                   <p className={cls.hoursValue}>
//                     {formatWorkingHours(timeFrom, timeTo)}
//                   </p>
//                 </div>

//                 {/* Arrow */}
//                 <div className={cls.arrowBtn}>
//                   <span className={cls.arrow}>{ARROW_ICON}</span>
//                 </div>
//               </a>
//             </Link>
//           </div>
//         )
//       })}
//     </div>
//   )
// }


import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import cls from './BranchesItems.module.scss'
import { menu } from '../../mock/menu'
import { useRouter } from 'next/router'
import { formatWorkingHours } from '../../utils/formatWorkingHours'


// ─── Hozirgi vaqtga qarab filial ochiq yoki yopiqligini aniqlaydi ───
// timeFrom: "08:00", timeTo: "03:00" (tungi o'tish ham ishlaydi)
function isOpenNow(timeFrom, timeTo) {
  if (!timeFrom || !timeTo) return null

  const clean = (t) => t.slice(0, 5) // "08:00:00" → "08:00" ni ham qo'llab-quvvatlaydi

  const [fh, fm] = clean(timeFrom).split(':').map(Number)
  const [th, tm] = clean(timeTo).split(':').map(Number)

  if (isNaN(fh) || isNaN(th)) return null

  const now = new Date()
  const cur = now.getHours() * 60 + now.getMinutes()

  const from = fh * 60 + fm
  let to = th * 60 + tm

  // Agar yopilish vaqti ochilishdan kichik bo'lsa — kechasi o'tadi (masalan 08:00–03:00)
  if (to <= from) to += 24 * 60

  // Agar hozirgi vaqt ochilishdan oldin bo'lsa, 24 soat qo'shamiz (tungi shift uchun)
  const curAdj = cur < from ? cur + 24 * 60 : cur

  return curAdj >= from && curAdj < to
}

// ─── detail lardan work_time_from / work_time_to ni topadi ───
function getWorkTime(details) {
  if (!details || !Array.isArray(details)) return { timeFrom: null, timeTo: null }

  // Birinchi mavjud vaqtni oladi
  for (const d of details) {
    if (d?.work_time_from && d?.work_time_to) {
      return { timeFrom: d.work_time_from, timeTo: d.work_time_to }
    }
  }
  return { timeFrom: null, timeTo: null }
}

// ─── Icons ───
const PIN_ICON = (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
)

const ARROW_ICON = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
)

const CAR_ICON = (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 17H3a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1l2-4h10l2 4h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2" />
    <circle cx="7" cy="17" r="2" /><circle cx="17" cy="17" r="2" />
  </svg>
)

const STAR_ICON = (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
)

// ─── Har bir kartochka — alohida komponent (vaqt har daqiqa yangilanadi) ───
function BranchCard({ el, locale }) {
  const [now, setNow] = useState(() => new Date())

  // Har 60 soniyada vaqtni yangilaydi
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60 * 1000)
    return () => clearInterval(timer)
  }, [])

  const title =
    el?.details?.find((item) => item?.language === locale)?.title ||
    el?.details?.[0]?.title ||
    ''

  const { timeFrom, timeTo } = getWorkTime(el.details)
  const openStatus = isOpenNow(timeFrom, timeTo)

  const openLabel   = locale === 'ru' ? 'Открыто'  : locale === 'en' ? 'Open'   : 'Ochiq'
  const closedLabel = locale === 'ru' ? 'Закрыто'  : locale === 'en' ? 'Closed' : 'Yopiq'
  const hoursLabel  = menu[locale]?.workingHours || 'Ish vaqti'

  return (
    <Link href={`/branches/${el?.id}`} passHref>
      <a className={cls.card}>
        {/* Left accent bar */}
        <div className={cls.accentBar} />

        {/* Logo */}
        <div className={cls.logoBox}>
          <Image
            loader={() => `https://cp.ectn.uz/files/branches/${el.id}.png`}
            src={`https://cp.ectn.uz/files/branches/${el.id}.png`}
            alt={title}
            width={72}
            height={72}
            layout="fixed"
            unoptimized={true}
            placeholder="blur"
            blurDataURL={`https://cp.ectn.uz/files/branches/${el.id}.png`}
            style={{ objectFit: 'cover', objectPosition: 'center', borderRadius: '14px' }}
          />
        </div>

        {/* Info */}
        <div className={cls.infoBox}>
          <p className={cls.branchName}>{title}</p>

          <p className={cls.branchAddr}>
            <span className={cls.pinIcon}>{PIN_ICON}</span>
            {el.address}
          </p>

          <div className={cls.badges}>
            {/* Ochiq / Yopiq badge */}
            {openStatus !== null && (
              <span className={`${cls.badge} ${openStatus ? cls.badgeOpen : cls.badgeClosed}`}>
                <span className={cls.dot} />
                {openStatus ? openLabel : closedLabel}
              </span>
            )}

            {el.is_drive_in && (
              <span className={`${cls.badge} ${cls.badgeDrive}`}>
                {CAR_ICON} Drive-in
              </span>
            )}

            {el.is_kids && (
              <span className={`${cls.badge} ${cls.badgeKids}`}>
                {STAR_ICON} Kids
              </span>
            )}
          </div>
        </div>

        {/* Working hours */}
        <div className={cls.hoursBox}>
          <p className={cls.hoursLabel}>{hoursLabel}</p>
          <p className={cls.hoursValue}>
            {formatWorkingHours(timeFrom, timeTo)}
          </p>
        </div>

        {/* Arrow */}
        <div className={cls.arrowBtn}>
          <span className={cls.arrow}>{ARROW_ICON}</span>
        </div>
      </a>
    </Link>
  )
}

// ─── Asosiy komponent ───
export default function BranchItems({ active, branches }) {
  const { locale } = useRouter()

  return (
    <div className={`${cls.root} ${active ? cls.active : ''}`}>
      {branches?.data?.map((el) => (
        <div
          key={el.id}
          className={cls.marginVertical}
        >
          <BranchCard el={el} locale={locale} />
        </div>
      ))}
    </div>
  )
}