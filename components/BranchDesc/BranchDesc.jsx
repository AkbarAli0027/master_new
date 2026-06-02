// import React from 'react'
// import { Box, Typography } from '@mui/material'
// import CardWrapper from '../CardWrapper/CardWrapper'
// import cls from './BranchDesc.module.scss'
// import { YMaps, Map, ZoomControl, Placemark } from 'react-yandex-maps'
// import { menu } from '../../mock/menu'
// import { useRouter } from 'next/router'
// import { formatWorkingHours } from '../../utils/formatWorkingHours'

// function BranchDesc({ branchItem }) {
//   const getLocation = branchItem[0]?.data?.location?.split(',')

//   const { locale } = useRouter()

//   return (
//     <div>
//       <Typography
//         variant={`h1`}
//         color={`black`}
//         className={cls.title}
//         id='branchDescription'
//       >
//         {
//           branchItem[0]?.data?.details?.find(
//             (item) => item?.language === locale
//           )?.title
//         }
//       </Typography>
//       <Box display='flex' className={cls.verticalMargin}>
//         <Box className={cls.maxWidthBox}>
//           <CardWrapper>
//             <Box display='flex' flexDirection='column' mt={3} mb={2}>
//               <Box mb={3} mt={-3} className={cls.mobileTitle}>
//                 <Typography variant='h1'>
//                   {branchItem[0]?.data?.title}
//                 </Typography>
//               </Box>
//               <div className={cls.branchBox}>
//                 <Box
//                   display='flex'
//                   flexWrap='nowrap'
//                   justifyContent='space-between'
//                   sx={{ '@media (max-width: 576px)': { display: 'block' } }}
//                   alignItems='center'
//                   marginBottom='16px'
//                 >
//                   <Box>
//                     <Typography variant={`h11`} sx={{ marginRight: '32px' }}>
//                       {menu[locale].address}
//                     </Typography>
//                   </Box>
//                   <Typography
//                     variant={`h3`}
//                     sx={{
//                       width: '50%',
//                       textAlign: 'right',
//                       '@media (max-width: 576px)': {
//                         width: '100%',
//                         textAlign: 'left',
//                       },
//                     }}
//                   >
//                     {branchItem[0]?.data?.adress}
//                   </Typography>
//                 </Box>
//                 <Box
//                   display='flex'
//                   flexWrap='nowrap'
//                   justifyContent='space-between'
//                   sx={{ '@media (max-width: 576px)': { display: 'block' } }}
//                   alignItems='center'
//                   marginBottom='16px'
//                 >
//                   <Box>
//                     <Typography
//                       variant={`h11`}
//                       sx={{
//                         marginRight: '32px',
//                         '@media (max-width: 576px)': {
//                           lineHeight: '18px',
//                           fontSize: '16px',
//                         },
//                       }}
//                     >
//                       {menu[locale].workingHours}
//                     </Typography>
//                   </Box>
//                   <Typography
//                     variant={`h3`}
//                     sx={{
//                       width: '50%',
//                       textAlign: 'right',
//                       '@media (max-width: 576px)': {
//                         width: '100%',
//                         textAlign: 'end',
//                         lineHeight: '18px',
//                         fontSize: '16px',
//                         width: 'auto',
//                       },
//                     }}
//                   >
//                     {formatWorkingHours(
//                       branchItem[0]?.data?.details[1]?.work_time_from,
//                       branchItem[0]?.data?.details[1]?.work_time_to
//                     )}
//                   </Typography>
//                 </Box>
//               </div>
//               <Box marginBottom='20px'>
//                 <YMaps>
//                   <Map
//                     width='100%'
//                     style={{ height: '300px' }}
//                     defaultState={{
//                       center: [
//                         parseFloat(getLocation && getLocation[0]),
//                         parseFloat(getLocation && getLocation[1]),
//                       ],
//                       zoom: 15,
//                     }}
//                   >
//                     <Placemark
//                       key={branchItem[0]?.data?.id}
//                       properties={{
//                         iconContent: `${branchItem[0]?.data?.title}`,
//                       }}
//                       options={{
//                         preset: 'islands#blackStretchyIcon',
//                       }}
//                       geometry={[
//                         parseFloat(getLocation && getLocation[0]),
//                         parseFloat(getLocation && getLocation[1]),
//                       ]}
//                     />
//                     <ZoomControl
//                       options={{
//                         size: 'auto',
//                         zoomDuration: 500,
//                       }}
//                     />
//                   </Map>
//                 </YMaps>
//               </Box>
//             </Box>
//           </CardWrapper>
//         </Box>
//       </Box>
//     </div>
//   )
// }

// export default BranchDesc








// // import React from 'react'
// // import { Box, Typography } from '@mui/material'
// // import CardWrapper from '../CardWrapper/CardWrapper'
// // import cls from './BranchDesc.module.scss'
// // import { YMaps, Map, ZoomControl, Placemark } from 'react-yandex-maps'
// // import { menu } from '../../mock/menu'
// // import { useRouter } from 'next/router'
// // import { formatWorkingHours } from '../../utils/formatWorkingHours'

// // function BranchDesc({ branchItem }) {
// //   const getLocation = branchItem[0]?.data?.location?.split(',')
// //   const { locale } = useRouter()

// //   const title = branchItem[0]?.data?.details?.find(
// //     (item) => item?.language === locale
// //   )?.title
// //   const address = branchItem[0]?.data?.adress
// //   const branchTitle = branchItem[0]?.data?.title
// //   const workFrom = branchItem[0]?.data?.details[1]?.work_time_from
// //   const workTo = branchItem[0]?.data?.details[1]?.work_time_to

// //   return (
// //     <div>
// //       {/* Desktop title */}
// //       <Typography
// //         variant='h1'
// //         color='black'
// //         className={cls.title}
// //         id='branchDescription'
// //       >
// //         {title}
// //       </Typography>

// //       <Box display='flex' className={cls.verticalMargin}>
// //         <Box className={cls.maxWidthBox}>
// //           <CardWrapper className={cls.cardOverride}>
// //             <Box display='flex' flexDirection='column'>

// //               {/* Mobile title */}
// //               <Box className={cls.mobileTitle}>
// //                 <Typography variant='h1'>{branchTitle}</Typography>
// //               </Box>

// //               {/* Header */}
// //               <div className={cls.cardHeader}>
// //                 <div className={cls.logoBox}>
// //                   <span className={cls.logoText}>EVOS</span>
// //                 </div>
// //                 <div className={cls.headerTexts}>
// //                   <div className={cls.headerBranchName}>{branchTitle}</div>
// //                   <div className={cls.headerBranchSub}>{title}</div>
// //                 </div>
// //               </div>

// //               {/* Info rows */}
// //               <div className={cls.branchBox}>
// //                 {/* Address */}
// //                 <Box
// //                   display='flex'
// //                   flexWrap='nowrap'
// //                   justifyContent='space-between'
// //                   alignItems='center'
// //                   className={cls.infoRow}
// //                 >
// //                   <div className={cls.infoLeft}>
// //                     <span className={cls.icon}>
// //                       <svg width='16' height='16' viewBox='0 0 24 24' fill='none'
// //                         stroke='currentColor' strokeWidth='2'
// //                         strokeLinecap='round' strokeLinejoin='round'>
// //                         <path d='M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z' />
// //                         <circle cx='12' cy='10' r='3' />
// //                       </svg>
// //                     </span>
// //                     <Typography variant='h11' className={cls.infoLabel}>
// //                       {menu[locale].address}
// //                     </Typography>
// //                   </div>
// //                   <Typography variant='h3' className={cls.infoValue}>
// //                     {address}
// //                   </Typography>
// //                 </Box>

// //                 <div className={cls.divider} />

// //                 {/* Working hours */}
// //                 <Box
// //                   display='flex'
// //                   flexWrap='nowrap'
// //                   justifyContent='space-between'
// //                   alignItems='center'
// //                   className={cls.infoRow}
// //                 >
// //                   <div className={cls.infoLeft}>
// //                     <span className={cls.icon}>
// //                       <svg width='16' height='16' viewBox='0 0 24 24' fill='none'
// //                         stroke='currentColor' strokeWidth='2'
// //                         strokeLinecap='round' strokeLinejoin='round'>
// //                         <circle cx='12' cy='12' r='10' />
// //                         <polyline points='12 6 12 12 16 14' />
// //                       </svg>
// //                     </span>
// //                     <Typography variant='h11' className={cls.infoLabel}>
// //                       {menu[locale].workingHours}
// //                     </Typography>
// //                   </div>
// //                   <Typography variant='h3' className={cls.infoValue}>
// //                     {formatWorkingHours(workFrom, workTo)}
// //                   </Typography>
// //                 </Box>
// //               </div>

// //               {/* Map */}
// //               <Box className={cls.mapWrapper}>
// //                 <YMaps>
// //                   <Map
// //                     width='100%'
// //                     style={{ height: '300px' }}
// //                     defaultState={{
// //                       center: [
// //                         parseFloat(getLocation && getLocation[0]),
// //                         parseFloat(getLocation && getLocation[1]),
// //                       ],
// //                       zoom: 15,
// //                     }}
// //                   >
// //                     <Placemark
// //                       key={branchItem[0]?.data?.id}
// //                       properties={{ iconContent: `${branchTitle}` }}
// //                       options={{ preset: 'islands#blackStretchyIcon' }}
// //                       geometry={[
// //                         parseFloat(getLocation && getLocation[0]),
// //                         parseFloat(getLocation && getLocation[1]),
// //                       ]}
// //                     />
// //                     <ZoomControl options={{ size: 'auto', zoomDuration: 500 }} />
// //                   </Map>
// //                 </YMaps>
// //               </Box>

// //             </Box>
// //           </CardWrapper>
// //         </Box>
// //       </Box>
// //     </div>
// //   )
// // }

// // export default BranchDesc







// import React from 'react'
// import { Typography } from '@mui/material'
// import { YMaps, Map, ZoomControl, Placemark } from 'react-yandex-maps'
// import { menu } from '../../mock/menu'
// import { useRouter } from 'next/router'
// import { formatWorkingHours } from '../../utils/formatWorkingHours'
// import cls from './BranchDesc.module.scss'

// function BranchDesc({ branchItem }) {
//   const getLocation = branchItem[0]?.data?.location?.split(',')
//   const { locale } = useRouter()

//   const title = branchItem[0]?.data?.details?.find(
//     (item) => item?.language === locale
//   )?.title

//   const address = branchItem[0]?.data?.adress
//   const workFrom = branchItem[0]?.data?.details[1]?.work_time_from
//   const workTo = branchItem[0]?.data?.details[1]?.work_time_to
//   const branchName = branchItem[0]?.data?.title
//   const lat = parseFloat(getLocation?.[0])
//   const lng = parseFloat(getLocation?.[1])

//   return (
//     <div className={cls.page}>
//       <Typography variant="h1" className={cls.pageTitle} id="branchDescription">
//         <span className={cls.titleAccent}>{branchName?.split('-')[0]}</span>
//         {branchName ? '-' + branchName.split('-').slice(1).join('-') : ''}
//       </Typography>

//       <div className={cls.card}>
//         {/* Header */}
//         <div className={cls.cardHeader}>
//           <div className={cls.headerIcon}>
//             <svg viewBox="0 0 24 24" fill="white" width={26} height={26}>
//               <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
//             </svg>
//           </div>
//           <div className={cls.headerInfo}>
//             <h2>Filial ma'lumotlari</h2>
//             <p>Branch information</p>
//           </div>
//           <div className={cls.badge}>Faol • Active</div>
//         </div>

//         {/* Info Rows */}
//         <div className={cls.infoRows}>
//           <div className={cls.infoRow}>
//             <div className={cls.infoLabel}>
//               <span className={cls.dot} />
//               {menu[locale].address}
//             </div>
//             <div className={cls.infoValue}>{address}</div>
//           </div>
//           <div className={cls.infoRow}>
//             <div className={cls.infoLabel}>
//               <span className={cls.dot} />
//               {menu[locale].workingHours}
//             </div>
//             <div className={cls.infoValue}>
//               <span className={cls.timeBadge}>
//                 <span className={cls.timeDot} />
//                 {formatWorkingHours(workFrom, workTo)}
//               </span>
//             </div>
//           </div>
//         </div>

//         {/* Map */}
//         <div className={cls.mapContainer}>
//           <YMaps>
//             <Map
//               width="100%"
//               style={{ height: '230px' }}
//               defaultState={{ center: [lat, lng], zoom: 15 }}
//             >
//               <Placemark
//                 key={branchItem[0]?.data?.id}
//                 properties={{ iconContent: branchName }}
//                 options={{ preset: 'islands#greenStretchyIcon' }}
//                 geometry={[lat, lng]}
//               />
//               <ZoomControl options={{ size: 'auto', zoomDuration: 500 }} />
//             </Map>
//           </YMaps>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default BranchDesc


import React from 'react'
import { Typography } from '@mui/material'
import { YMaps, Map, ZoomControl, Placemark } from 'react-yandex-maps'
import { menu } from '../../mock/menu'
import { useRouter } from 'next/router'
import { formatWorkingHours } from '../../utils/formatWorkingHours'
import cls from './BranchDesc.module.scss'

function BranchDesc({ branchItem }) {
  const { locale = 'ru' } = useRouter()

  // MASSIV VA OBYEKTLARNI BUILD VAQTIDA XAVFSIZ QILISH
  const currentBranch = branchItem?.[0]?.data
  
  const getLocation = currentBranch?.location ? currentBranch.location.split(',') : []
  
  const title = currentBranch?.details?.find(
    (item) => item?.language === locale
  )?.title

  const address = currentBranch?.adress || ''
  
  // details[1] mavjudligini xavfsiz tekshirish
  const workFrom = currentBranch?.details?.[1]?.work_time_from || '09:00'
  const workTo = currentBranch?.details?.[1]?.work_time_to || '22:00'
  
  const branchName = currentBranch?.title || ''
  
  // Koordinatalarni tekshirish (agar topilmasa Toshkent markazi koordinatasi olinadi)
  const lat = getLocation?.[0] ? parseFloat(getLocation[0]) : 41.311081
  const lng = getLocation?.[1] ? parseFloat(getLocation[1]) : 69.240562

  const currentMenu = menu[locale] || menu['ru'] || {}

  return (
    <div className={cls.page}>
      <Typography variant="h1" className={cls.pageTitle} id="branchDescription">
        <span className={cls.titleAccent}>{branchName ? branchName.split('-')[0] : ''}</span>
        {branchName && branchName.includes('-') ? '-' + branchName.split('-').slice(1).join('-') : ''}
      </Typography>

      <div className={cls.card}>
        {/* Header */}
        <div className={cls.cardHeader}>
          <div className={cls.headerIcon}>
            <svg viewBox="0 0 24 24" fill="white" width={26} height={26}>
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
          </div>
          <div className={cls.headerInfo}>
            <h2>Filial ma'lumotlari</h2>
            <p>Branch information</p>
          </div>
          <div className={cls.badge}>Faol • Active</div>
        </div>

        {/* Info Rows */}
        <div className={cls.infoRows}>
          <div className={cls.infoRow}>
            <div className={cls.infoLabel}>
              <span className={cls.dot} />
              {currentMenu?.address}
            </div>
            <div className={cls.infoValue}>{address}</div>
          </div>
          <div className={cls.infoRow}>
            <div className={cls.infoLabel}>
              <span className={cls.dot} />
              {currentMenu?.workingHours}
            </div>
            <div className={cls.infoValue}>
              <span className={cls.timeBadge}>
                <span className={cls.timeDot} />
                {formatWorkingHours(workFrom, workTo)}
              </span>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className={cls.mapContainer}>
          <YMaps>
            <Map
              width="100%"
              style={{ height: '230px' }}
              state={{ center: [lat, lng], zoom: 15 }} // defaultState o'rniga state ishlatildi (dinamik o'zgarishi uchun)
            >
              <Placemark
                key={currentBranch?.id || 'default-key'}
                properties={{ iconContent: branchName }}
                options={{ preset: 'islands#greenStretchyIcon' }}
                geometry={[lat, lng]}
              />
              <ZoomControl options={{ size: 'auto', zoomDuration: 500 }} />
            </Map>
          </YMaps>
        </div>
      </div>
    </div>
  )
}

export default BranchDesc